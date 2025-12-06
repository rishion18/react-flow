import type { Node, Edge } from 'reactflow';
import type { WorkflowGraph, WorkflowNodeData } from '../types/workflow';

/**
 * Serialize React Flow graph to workflow JSON format
 */
export function serializeWorkflow(nodes: Node<WorkflowNodeData>[], edges: Edge[]): WorkflowGraph {
  return {
    nodes: nodes.map((node) => ({
      id: node.id,
      type: node.type || 'default',
      position: node.position,
      data: node.data,
    })),
    edges: edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      type: edge.type,
      animated: edge.animated,
      style: edge.style,
    })),
  };
}

/**
 * Prepare workflow for API submission
 */
export function prepareWorkflowForAPI(nodes: Node<WorkflowNodeData>[], edges: Edge[]): any {
  return {
    nodes: nodes.map((node) => ({
      id: node.id,
      type: node.type,
      position: node.position,
      data: node.data,
    })),
    edges: edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
    })),
  };
}

