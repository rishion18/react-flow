import { Handle, Position } from 'reactflow';
import type { TaskNodeData } from '../../types/workflow';
import { ClipboardList, User } from 'lucide-react';

interface TaskNodeProps {
  data: TaskNodeData;
  selected?: boolean;
}

export function TaskNode({ data, selected }: TaskNodeProps) {
  return (
    <div
      className={`bg-white rounded-lg shadow-md border-2 min-w-[220px] ${
        selected ? 'border-blue-500' : 'border-blue-300'
      }`}
    >
      <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-t-lg">
        <ClipboardList className="w-5 h-5 text-blue-600" />
        <h3 className="font-semibold text-sm text-gray-800">{data.title}</h3>
      </div>
      <div className="p-3 space-y-2">
        {data.description && (
          <p className="text-xs text-gray-600 line-clamp-2">{data.description}</p>
        )}
        <div className="flex items-center gap-2 text-xs">
          <User className="w-4 h-4 text-gray-400" />
          <span className="text-gray-700 font-medium">{data.assignee}</span>
        </div>
        {data.dueDate && (
          <p className="text-xs text-gray-500">Due: {data.dueDate}</p>
        )}
      </div>
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
}

