import type { Node } from 'reactflow';
import type { WorkflowNodeData } from '../../types/workflow';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedStepNodeForm } from './AutomatedStepNodeForm';
import { EndNodeForm } from './EndNodeForm';
import { X } from 'lucide-react';

interface NodeFormPanelProps {
  node: Node<WorkflowNodeData> | null;
  onUpdate: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  onClose: () => void;
}

export function NodeFormPanel({ node, onUpdate, onClose }: NodeFormPanelProps) {
  if (!node) {
    return (
      <div className="w-80 bg-white border-l border-gray-200 h-full flex items-center justify-center">
        <p className="text-gray-500 text-sm">Select a node to edit</p>
      </div>
    );
  }

  const handleUpdate = (data: Partial<WorkflowNodeData>) => {
    onUpdate(node.id, data);
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 h-full overflow-y-auto">
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <h3 className="font-semibold text-gray-800">Edit Node</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>
      <div className="p-4">
        {node.data.type === 'start' && (
          <StartNodeForm
            data={node.data}
            onUpdate={handleUpdate}
          />
        )}
        {node.data.type === 'task' && (
          <TaskNodeForm
            data={node.data}
            onUpdate={handleUpdate}
          />
        )}
        {node.data.type === 'approval' && (
          <ApprovalNodeForm
            data={node.data}
            onUpdate={handleUpdate}
          />
        )}
        {node.data.type === 'automated' && (
          <AutomatedStepNodeForm
            data={node.data}
            onUpdate={handleUpdate}
          />
        )}
        {node.data.type === 'end' && (
          <EndNodeForm
            data={node.data}
            onUpdate={handleUpdate}
          />
        )}
      </div>
    </div>
  );
}

