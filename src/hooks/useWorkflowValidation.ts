import { useMemo } from 'react';
import type { Node, Edge } from 'reactflow';
import { validateWorkflow } from '../utils/graphUtils';
import type { WorkflowNodeData } from '../types/workflow';

export function useWorkflowValidation(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[]
) {
  const errors = useMemo(() => {
    return validateWorkflow(nodes, edges);
  }, [nodes, edges]);

  const isValid = useMemo(() => {
    return errors.length === 0;
  }, [errors]);

  return {
    errors,
    isValid,
  };
}

