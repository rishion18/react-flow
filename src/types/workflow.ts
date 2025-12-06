import type { Node, Edge } from 'reactflow';

// Base node data interface
export interface BaseNodeData {
  title: string;
  type: 'start' | 'task' | 'approval' | 'automated' | 'end';
}

// Start Node Data
export interface StartNodeData extends BaseNodeData {
  type: 'start';
  metadata?: Record<string, string>;
}

// Task Node Data
export interface TaskNodeData extends BaseNodeData {
  type: 'task';
  description?: string;
  assignee: string;
  dueDate?: string;
  customFields?: Record<string, string>;
}

// Approval Node Data
export interface ApprovalNodeData extends BaseNodeData {
  type: 'approval';
  approverRole: string;
  autoApproveThreshold: number;
}

// Automated Step Node Data
export interface AutomatedStepNodeData extends BaseNodeData {
  type: 'automated';
  actionId: string;
  actionParams: Record<string, string>;
}

// End Node Data
export interface EndNodeData extends BaseNodeData {
  type: 'end';
  endMessage?: string;
  summaryFlag: boolean;
}

// Union type for all node data
export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

// Workflow node type
export type WorkflowNode = Node<WorkflowNodeData>;
export type WorkflowEdge = Edge;

// Workflow graph
export interface WorkflowGraph {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

// Automation Action (from API)
export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

// Simulation Step
export interface SimulationStep {
  step: number;
  nodeId: string;
  nodeTitle: string;
  nodeType: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  message?: string;
  timestamp: string;
}

// Simulation Result
export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors?: string[];
}

// Workflow Validation Error
export interface ValidationError {
  nodeId?: string;
  message: string;
  type: 'missing_start' | 'cycle' | 'disconnected' | 'invalid_connection';
}

