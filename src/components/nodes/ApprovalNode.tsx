import { Handle, Position } from 'reactflow';
import type { ApprovalNodeData } from '../../types/workflow';
import { CheckCircle2, Shield } from 'lucide-react';

interface ApprovalNodeProps {
  data: ApprovalNodeData;
  selected?: boolean;
}

export function ApprovalNode({ data, selected }: ApprovalNodeProps) {
  return (
    <div
      className={`bg-white rounded-lg shadow-md border-2 min-w-[220px] ${
        selected ? 'border-orange-500' : 'border-orange-300'
      }`}
    >
      <div className="flex items-center gap-2 p-3 bg-orange-50 rounded-t-lg">
        <CheckCircle2 className="w-5 h-5 text-orange-600" />
        <h3 className="font-semibold text-sm text-gray-800">{data.title}</h3>
      </div>
      <div className="p-3 space-y-2">
        <div className="flex items-center gap-2 text-xs">
          <Shield className="w-4 h-4 text-gray-400" />
          <span className="text-gray-700 font-medium">{data.approverRole}</span>
        </div>
        <p className="text-xs text-gray-500">
          Threshold: {data.autoApproveThreshold}
        </p>
      </div>
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
}

