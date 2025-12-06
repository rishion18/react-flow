import { Handle, Position } from 'reactflow';
import type { AutomatedStepNodeData } from '../../types/workflow';
import { Zap, Settings } from 'lucide-react';

interface AutomatedStepNodeProps {
  data: AutomatedStepNodeData;
  selected?: boolean;
}

export function AutomatedStepNode({ data, selected }: AutomatedStepNodeProps) {
  return (
    <div
      className={`bg-white rounded-lg shadow-md border-2 min-w-[220px] ${
        selected ? 'border-purple-500' : 'border-purple-300'
      }`}
    >
      <div className="flex items-center gap-2 p-3 bg-purple-50 rounded-t-lg">
        <Zap className="w-5 h-5 text-purple-600" />
        <h3 className="font-semibold text-sm text-gray-800">{data.title}</h3>
      </div>
      <div className="p-3 space-y-2">
        <div className="flex items-center gap-2 text-xs">
          <Settings className="w-4 h-4 text-gray-400" />
          <span className="text-gray-700 font-medium">{data.actionId}</span>
        </div>
        {data.actionParams && Object.keys(data.actionParams).length > 0 && (
          <div className="text-xs text-gray-500">
            <p className="font-medium">Params:</p>
            {Object.entries(data.actionParams)
              .slice(0, 2)
              .map(([key, value]) => (
                <p key={key}>
                  {key}: {value}
                </p>
              ))}
          </div>
        )}
      </div>
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
}

