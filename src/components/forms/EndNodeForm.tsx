import type { EndNodeData } from '../../types/workflow';

interface EndNodeFormProps {
  data: EndNodeData;
  onUpdate: (data: Partial<EndNodeData>) => void;
}

export function EndNodeForm({ data, onUpdate }: EndNodeFormProps) {
  const handleEndMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdate({ endMessage: e.target.value });
  };

  const handleSummaryFlagChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ summaryFlag: e.target.checked });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          End Message
        </label>
        <textarea
          value={data.endMessage || ''}
          onChange={handleEndMessageChange}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          placeholder="Enter end message"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="summaryFlag"
          checked={data.summaryFlag}
          onChange={handleSummaryFlagChange}
          className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
        />
        <label htmlFor="summaryFlag" className="text-sm font-medium text-gray-700">
          Summary Flag
        </label>
      </div>
      <p className="text-xs text-gray-500">
        When enabled, a summary will be required when the workflow completes.
      </p>
    </div>
  );
}

