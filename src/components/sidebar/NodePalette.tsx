import {
  Play,
  ClipboardList,
  CheckCircle2,
  Zap,
  Square,
} from 'lucide-react';

export interface NodeTypeInfo {
  type: 'start' | 'task' | 'approval' | 'automated' | 'end';
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
}

export const nodeTypesList: NodeTypeInfo[] = [
  { 
    type: 'start', 
    label: 'Start', 
    icon: Play, 
    color: 'text-green-700',
    bgColor: 'bg-green-100'
  },
  { 
    type: 'task', 
    label: 'Task', 
    icon: ClipboardList, 
    color: 'text-blue-700',
    bgColor: 'bg-blue-100'
  },
  { 
    type: 'approval', 
    label: 'Approval', 
    icon: CheckCircle2, 
    color: 'text-orange-700',
    bgColor: 'bg-orange-100'
  },
  { 
    type: 'automated', 
    label: 'Automated Step', 
    icon: Zap, 
    color: 'text-purple-700',
    bgColor: 'bg-purple-100'
  },
  { 
    type: 'end', 
    label: 'End', 
    icon: Square, 
    color: 'text-red-700',
    bgColor: 'bg-red-100'
  },
];

interface NodePaletteProps {
  onAddNode?: (type: NodeTypeInfo['type']) => void;
}

export function NodePalette({ onAddNode }: NodePaletteProps) {
  return (
    <div className="w-64 bg-white border-r border-gray-200 h-full overflow-y-auto">
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Node Palette</h2>
        <p className="text-xs text-gray-500 mb-4">
          Click to add nodes to canvas
        </p>
        <div className="space-y-2">
          {nodeTypesList.map((nodeType) => {
            const Icon = nodeType.icon;
            return (
              <button
                key={nodeType.type}
                onClick={() => onAddNode?.(nodeType.type)}
                className="w-full flex items-center gap-3 p-3 rounded-lg border-2 border-gray-200 hover:border-gray-300 hover:shadow-md transition-all text-left"
              >
                <div className={`p-2 rounded ${nodeType.bgColor} ${nodeType.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-medium text-sm text-gray-700">{nodeType.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
