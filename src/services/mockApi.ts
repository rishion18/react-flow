import type { AutomationAction, SimulationResult, WorkflowGraph } from '../types/workflow';

const API_BASE = '/api';

export async function getAutomations(): Promise<AutomationAction[]> {
  const response = await fetch(`${API_BASE}/automations`);
  if (!response.ok) {
    throw new Error('Failed to fetch automations');
  }
  return response.json();
}

export async function simulateWorkflow(workflow: WorkflowGraph): Promise<SimulationResult> {
  const response = await fetch(`${API_BASE}/simulate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(workflow),
  });

  if (!response.ok) {
    throw new Error('Failed to simulate workflow');
  }

  return response.json();
}

