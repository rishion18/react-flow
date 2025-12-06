import { useState } from 'react';
import type { StartNodeData } from '../../types/workflow';

interface StartNodeFormProps {
  data: StartNodeData;
  onUpdate: (data: Partial<StartNodeData>) => void;
}

export function StartNodeForm({ data, onUpdate }: StartNodeFormProps) {
  const [metadata, setMetadata] = useState<Array<{ key: string; value: string }>>(() => {
    if (!data.metadata) return [{ key: '', value: '' }];
    return Object.entries(data.metadata).map(([key, value]) => ({ key, value }));
  });

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ title: e.target.value });
  };

  const handleMetadataChange = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...metadata];
    updated[index] = { ...updated[index], [field]: value };
    setMetadata(updated);

    const metadataObj: Record<string, string> = {};
    updated.forEach((item) => {
      if (item.key.trim()) {
        metadataObj[item.key] = item.value;
      }
    });
    onUpdate({ metadata: metadataObj });
  };

  const addMetadataField = () => {
    setMetadata([...metadata, { key: '', value: '' }]);
  };

  const removeMetadataField = (index: number) => {
    const updated = metadata.filter((_, i) => i !== index);
    setMetadata(updated);

    const metadataObj: Record<string, string> = {};
    updated.forEach((item) => {
      if (item.key.trim()) {
        metadataObj[item.key] = item.value;
      }
    });
    onUpdate({ metadata: metadataObj });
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
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Enter start title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Metadata (Key-Value Pairs)
        </label>
        <div className="space-y-2">
          {metadata.map((item, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={item.key}
                onChange={(e) => handleMetadataChange(index, 'key', e.target.value)}
                placeholder="Key"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type="text"
                value={item.value}
                onChange={(e) => handleMetadataChange(index, 'value', e.target.value)}
                placeholder="Value"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                onClick={() => removeMetadataField(index)}
                className="px-3 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
              >
                Remove
              </button>
            </div>
          ))}
          <button
            onClick={addMetadataField}
            className="w-full px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            + Add Metadata Field
          </button>
        </div>
      </div>
    </div>
  );
}

