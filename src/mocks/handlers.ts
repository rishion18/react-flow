import { http, HttpResponse } from 'msw';
import type { AutomationAction, SimulationResult, SimulationStep } from '../types/workflow';

// Mock automation actions
const mockAutomations: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'create_notification', label: 'Create Notification', params: ['user', 'message'] },
  { id: 'update_status', label: 'Update Status', params: ['status', 'reason'] },
  { id: 'assign_task', label: 'Assign Task', params: ['assignee', 'task'] },
];

export const handlers = [
  // GET /automations
  http.get('/api/automations', () => {
    return HttpResponse.json(mockAutomations);
  }),

  // POST /simulate
  http.post('/api/simulate', async ({ request }) => {
    const workflow = await request.json() as any;
    
    // Simulate workflow execution
    const steps: SimulationStep[] = [];
    const errors: string[] = [];

    try {
      // Find start nodes
      const startNodes = workflow.nodes.filter((n: any) => n.data?.type === 'start');
      
      if (startNodes.length === 0) {
        errors.push('No start node found');
        return HttpResponse.json({
          success: false,
          steps: [],
          errors,
        } as SimulationResult);
      }

      // Simple BFS traversal simulation
      const visited = new Set<string>();
      const queue: Array<{ nodeId: string }> = [];
      
      startNodes.forEach((node: any) => {
        queue.push({ nodeId: node.id });
      });

      let stepCounter = 0;

      while (queue.length > 0 && stepCounter < 50) {
        const { nodeId } = queue.shift()!;
        
        if (visited.has(nodeId)) continue;
        visited.add(nodeId);

        const node = workflow.nodes.find((n: any) => n.id === nodeId);
        if (!node) continue;

        stepCounter++;
        const timestamp = new Date().toISOString();

        // Simulate node execution
        steps.push({
          step: stepCounter,
          nodeId: node.id,
          nodeTitle: node.data?.title || 'Unknown',
          nodeType: node.data?.type || 'unknown',
          status: 'completed',
          message: `Executed ${node.data?.type} node: ${node.data?.title}`,
          timestamp,
        });

        // Find connected nodes
        const outgoingEdges = workflow.edges.filter((e: any) => e.source === nodeId);
        outgoingEdges.forEach((edge: any) => {
          if (!visited.has(edge.target)) {
            queue.push({ nodeId: edge.target });
          }
        });
      }

      // Check for disconnected nodes
      const allNodeIds = new Set(workflow.nodes.map((n: any) => String(n.id)));
      const connectedNodeIds = new Set(visited);
      const disconnected = Array.from(allNodeIds).filter((id) => !connectedNodeIds.has(String(id)));
      
      if (disconnected.length > 0) {
        errors.push(`Disconnected nodes found: ${disconnected.join(', ')}`);
      }

      return HttpResponse.json({
        success: errors.length === 0,
        steps,
        errors: errors.length > 0 ? errors : undefined,
      } as SimulationResult);
    } catch (error) {
      return HttpResponse.json({
        success: false,
        steps: [],
        errors: [`Simulation error: ${error instanceof Error ? error.message : String(error)}`],
      } as SimulationResult);
    }
  }),
];

