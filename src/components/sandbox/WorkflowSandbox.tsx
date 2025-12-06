import { useState } from 'react';
import type { Node, Edge } from 'reactflow';
import type { WorkflowNodeData, SimulationResult, SimulationStep } from '../../types/workflow';
import { prepareWorkflowForAPI } from '../../services/workflowSerializer';
import { simulateWorkflow } from '../../services/mockApi';
import { validateWorkflow } from '../../utils/graphUtils';
import { Play, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';

interface WorkflowSandboxProps {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
}

export function WorkflowSandbox({ nodes, edges }: WorkflowSandboxProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  const handleTestWorkflow = async () => {
    setIsRunning(true);
    setResult(null);
    setValidationErrors([]);

    // Validate workflow first
    const errors = validateWorkflow(nodes, edges);
    if (errors.length > 0) {
      setValidationErrors(errors.map((e) => e.message));
      setIsRunning(false);
      return;
    }

    try {
      const workflow = prepareWorkflowForAPI(nodes, edges);
      const simulationResult = await simulateWorkflow(workflow);
      setResult(simulationResult);
    } catch (error) {
      setResult({
        success: false,
        steps: [],
        errors: [`Failed to simulate workflow: ${error}`],
      });
    } finally {
      setIsRunning(false);
    }
  };

  const getStatusIcon = (status: SimulationStep['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'running':
        return <Clock className="w-4 h-4 text-blue-600 animate-spin" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: SimulationStep['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 border-green-200';
      case 'failed':
        return 'bg-red-50 border-red-200';
      case 'running':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-white border-t border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">Workflow Sandbox</h3>
          <button
            onClick={handleTestWorkflow}
            disabled={isRunning || nodes.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <Play className="w-4 h-4" />
            {isRunning ? 'Running...' : 'Test Workflow'}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {validationErrors.length > 0 && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <h4 className="font-semibold text-red-800">Validation Errors</h4>
            </div>
            <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
              {validationErrors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        {result && (
          <div className="space-y-4">
            <div
              className={`p-3 rounded-md border ${
                result.success
                  ? 'bg-green-50 border-green-200'
                  : 'bg-red-50 border-red-200'
              }`}
            >
              <div className="flex items-center gap-2">
                {result.success ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600" />
                )}
                <h4 className="font-semibold">
                  {result.success ? 'Simulation Completed' : 'Simulation Failed'}
                </h4>
              </div>
              {result.errors && result.errors.length > 0 && (
                <div className="mt-2 text-sm text-red-700">
                  <p className="font-medium">Errors:</p>
                  <ul className="list-disc list-inside mt-1">
                    {result.errors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {result.steps.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Execution Log</h4>
                <div className="space-y-2">
                  {result.steps.map((step) => (
                    <div
                      key={step.step}
                      className={`p-3 rounded-md border ${getStatusColor(step.status)}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5">{getStatusIcon(step.status)}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-sm text-gray-800">
                              Step {step.step}: {step.nodeTitle}
                            </span>
                            <span className="text-xs text-gray-500 bg-white px-2 py-0.5 rounded">
                              {step.nodeType}
                            </span>
                          </div>
                          {step.message && (
                            <p className="text-xs text-gray-600 mb-1">{step.message}</p>
                          )}
                          <p className="text-xs text-gray-400">
                            {new Date(step.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.steps.length === 0 && !result.errors && (
              <p className="text-gray-500 text-sm">No execution steps recorded.</p>
            )}
          </div>
        )}

        {!result && !isRunning && validationErrors.length === 0 && (
          <div className="flex items-center justify-center h-full text-gray-500 text-sm">
            Click "Test Workflow" to simulate workflow execution
          </div>
        )}

        {isRunning && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Clock className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-2" />
              <p className="text-gray-600">Running simulation...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

