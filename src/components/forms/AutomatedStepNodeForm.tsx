import { useState, useEffect } from 'react';
import type { AutomatedStepNodeData, AutomationAction } from '../../types/workflow';
import { getAutomations } from '../../services/mockApi';

interface AutomatedStepNodeFormProps {
  data: AutomatedStepNodeData;
  onUpdate: (data: Partial<AutomatedStepNodeData>) => void;
}

export function AutomatedStepNodeForm({ data, onUpdate }: AutomatedStepNodeFormProps) {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAutomations()
      .then((actions) => {
        setAutomations(actions);
        if (actions.length > 0 && !data.actionId) {
          onUpdate({ actionId: actions[0].id });
        }
      })
      .catch((error) => {
        console.error('Failed to load automations:', error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ title: e.target.value });
  };

  const handleActionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const actionId = e.target.value;
    const action = automations.find((a) => a.id === actionId);
    onUpdate({
      actionId,
      actionParams: action ? {} : data.actionParams,
    });
  };

  const handleParamChange = (paramName: string, value: string) => {
    onUpdate({
      actionParams: {
        ...data.actionParams,
        [paramName]: value,
      },
    });
  };

  const selectedAction = automations.find((a) => a.id === data.actionId);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.title}
          onChange={handleTitleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="Enter automated step title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Action <span className="text-red-500">*</span>
        </label>
        {loading ? (
          <div className="px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500">
            Loading actions...
          </div>
        ) : (
          <select
            value={data.actionId}
            onChange={handleActionChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            {automations.map((action) => (
              <option key={action.id} value={action.id}>
                {action.label}
              </option>
            ))}
          </select>
        )}
      </div>

      {selectedAction && selectedAction.params.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Action Parameters
          </label>
          <div className="space-y-2">
            {selectedAction.params.map((param) => (
              <div key={param}>
                <label className="block text-xs text-gray-600 mb-1">{param}</label>
                <input
                  type="text"
                  value={data.actionParams[param] || ''}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder={`Enter ${param}`}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

