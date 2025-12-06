import { Handle, Position } from 'reactflow';
import type { EndNodeData } from '../../types/workflow';
import { Square } from 'lucide-react';

interface EndNodeProps {
  data: EndNodeData;
  selected?: boolean;
}

export function EndNode({ data, selected }: EndNodeProps) {
  return (
    <div
      className={`bg-white rounded-lg shadow-md border-2 min-w-[200px] ${
        selected ? 'border-red-500' : 'border-red-300'
      }`}
    >
      <div className="flex items-center gap-2 p-3 bg-red-50 rounded-t-lg">
        <Square className="w-5 h-5 text-red-600" />
        <h3 className="font-semibold text-sm text-gray-800">{data.title}</h3>
      </div>
      <div className="p-3 space-y-2">
        {data.endMessage && (
          <p className="text-xs text-gray-600">{data.endMessage}</p>
        )}
        {data.summaryFlag && (
          <span className="inline-block px-2 py-1 text-xs bg-red-100 text-red-700 rounded">
            Summary Required
          </span>
        )}
      </div>
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
    </div>
  );
}

