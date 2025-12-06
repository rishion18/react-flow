import { Handle, Position } from 'reactflow';
import type { StartNodeData } from '../../types/workflow';
import { Play } from 'lucide-react';

interface StartNodeProps {
  data: StartNodeData;
  selected?: boolean;
}

export function StartNode({ data, selected }: StartNodeProps) {
  return (
    <div
      className={`bg-white rounded-lg shadow-md border-2 min-w-[200px] ${
        selected ? 'border-green-500' : 'border-green-300'
      }`}
    >
      <div className="flex items-center gap-2 p-3 bg-green-50 rounded-t-lg">
        <Play className="w-5 h-5 text-green-600" />
        <h3 className="font-semibold text-sm text-gray-800">{data.title}</h3>
      </div>
      <div className="p-2">
        <p className="text-xs text-gray-500">Start Node</p>
        {data.metadata && Object.keys(data.metadata).length > 0 && (
          <div className="mt-2 text-xs text-gray-600">
            <p className="font-medium">Metadata:</p>
            {Object.entries(data.metadata).slice(0, 2).map(([key, value]) => (
              <p key={key} className="text-gray-500">
                {key}: {value}
              </p>
            ))}
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
}

