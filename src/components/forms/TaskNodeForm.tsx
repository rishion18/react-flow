import { useState } from 'react';
import type { TaskNodeData } from '../../types/workflow';

interface TaskNodeFormProps {
  data: TaskNodeData;
  onUpdate: (data: Partial<TaskNodeData>) => void;
}

export function TaskNodeForm({ data, onUpdate }: TaskNodeFormProps) {
  const [customFields, setCustomFields] = useState<Array<{ key: string; value: string }>>(() => {
    if (!data.customFields) return [{ key: '', value: '' }];
    return Object.entries(data.customFields).map(([key, value]) => ({ key, value }));
  });

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ title: e.target.value });
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdate({ description: e.target.value });
  };

  const handleAssigneeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ assignee: e.target.value });
  };

  const handleDueDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ dueDate: e.target.value });
  };

  const handleCustomFieldChange = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...customFields];
    updated[index] = { ...updated[index], [field]: value };
    setCustomFields(updated);

    const customFieldsObj: Record<string, string> = {};
    updated.forEach((item) => {
      if (item.key.trim()) {
        customFieldsObj[item.key] = item.value;
      }
    });
    onUpdate({ customFields: customFieldsObj });
  };

  const addCustomField = () => {
    setCustomFields([...customFields, { key: '', value: '' }]);
  };

  const removeCustomField = (index: number) => {
    const updated = customFields.filter((_, i) => i !== index);
    setCustomFields(updated);

    const customFieldsObj: Record<string, string> = {};
    updated.forEach((item) => {
      if (item.key.trim()) {
        customFieldsObj[item.key] = item.value;
      }
    });
    onUpdate({ customFields: customFieldsObj });
  };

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
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter task title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          value={data.description || ''}
          onChange={handleDescriptionChange}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter task description"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Assignee <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.assignee}
          onChange={handleAssigneeChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter assignee name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Due Date
        </label>
        <input
          type="date"
          value={data.dueDate || ''}
          onChange={handleDueDateChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Custom Fields (Key-Value Pairs)
        </label>
        <div className="space-y-2">
          {customFields.map((item, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={item.key}
                onChange={(e) => handleCustomFieldChange(index, 'key', e.target.value)}
                placeholder="Key"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                value={item.value}
                onChange={(e) => handleCustomFieldChange(index, 'value', e.target.value)}
                placeholder="Value"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => removeCustomField(index)}
                className="px-3 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
              >
                Remove
              </button>
            </div>
          ))}
          <button
            onClick={addCustomField}
            className="w-full px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            + Add Custom Field
          </button>
        </div>
      </div>
    </div>
  );
}

