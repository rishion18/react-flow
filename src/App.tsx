import { useState } from 'react';
import { useWorkflow } from './hooks/useWorkflow';
import { NodePalette } from './components/sidebar/NodePalette';
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas';
import { NodeFormPanel } from './components/forms/NodeFormPanel';
import { WorkflowSandbox } from './components/sandbox/WorkflowSandbox';
import type { WorkflowNodeData } from './types/workflow';
import { Workflow } from 'lucide-react';

function App() {
  const {
    nodes,
    edges,
    selectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    handleNodeClick,
    handlePaneClick,
    handleNodesDelete,
    handleEdgesDelete,
  } = useWorkflow();

  const [showSandbox, setShowSandbox] = useState(false);

  const handleAddNode = (type: WorkflowNodeData['type']) => {
    const centerX = window.innerWidth / 2 - 100;
    const centerY = window.innerHeight / 2 - 50;
    addNode(type, { x: centerX, y: centerY });
  };

  const handleUpdateNode = (nodeId: string, data: Partial<WorkflowNodeData>) => {
    updateNodeData(nodeId, data);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <Workflow className="w-6 h-6 text-blue-600" />
          <div>
            <h1 className="text-xl font-semibold text-gray-800">HR Workflow Designer</h1>
            <p className="text-xs text-gray-500">Design and test internal workflows</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSandbox(!showSandbox)}
            className={`px-4 py-2 rounded-md transition-colors ${
              showSandbox
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {showSandbox ? 'Hide' : 'Show'} Sandbox
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Node Palette */}
        <NodePalette onAddNode={handleAddNode} />

        {/* Center - Canvas */}
        <div className="flex-1 relative">
          <WorkflowCanvas
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={handleNodeClick}
            onPaneClick={handlePaneClick}
            onNodesDelete={handleNodesDelete}
            onEdgesDelete={handleEdgesDelete}
          />
        </div>

        {/* Right Sidebar - Form Panel or Sandbox */}
        <div className="w-80 flex flex-col border-l border-gray-200">
          {showSandbox ? (
            <WorkflowSandbox nodes={nodes} edges={edges} />
          ) : (
            <NodeFormPanel
              node={selectedNode}
              onUpdate={handleUpdateNode}
              onClose={handlePaneClick}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
