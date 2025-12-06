import type { WorkflowNodeData } from '../types/workflow';

/**
 * Validate node data based on type
 */
export function validateNodeData(data: WorkflowNodeData): string[] {
  const errors: string[] = [];

  if (!data.title || data.title.trim() === '') {
    errors.push('Title is required');
  }

  switch (data.type) {
    case 'task':
      if (!data.assignee || data.assignee.trim() === '') {
        errors.push('Assignee is required for Task nodes');
      }
      break;
    case 'approval':
      if (!data.approverRole || data.approverRole.trim() === '') {
        errors.push('Approver role is required for Approval nodes');
      }
      if (data.autoApproveThreshold < 0) {
        errors.push('Auto-approve threshold must be non-negative');
      }
      break;
    case 'automated':
      if (!data.actionId || data.actionId.trim() === '') {
        errors.push('Action is required for Automated Step nodes');
      }
      break;
  }

  return errors;
}

