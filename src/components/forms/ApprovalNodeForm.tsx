import type { ApprovalNodeData } from '../../types/workflow';

interface ApprovalNodeFormProps {
  data: ApprovalNodeData;
  onUpdate: (data: Partial<ApprovalNodeData>) => void;
}

const approverRoles = ['Manager', 'HRBP', 'Director', 'VP', 'CEO'];

export function ApprovalNodeForm({ data, onUpdate }: ApprovalNodeFormProps) {
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ title: e.target.value });
  };

  const handleApproverRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onUpdate({ approverRole: e.target.value });
  };

  const handleThresholdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value)) {
      onUpdate({ autoApproveThreshold: value });
    }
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
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          placeholder="Enter approval title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Approver Role <span className="text-red-500">*</span>
        </label>
        <select
          value={data.approverRole}
          onChange={handleApproverRoleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          {approverRoles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Auto-approve Threshold
        </label>
        <input
          type="number"
          value={data.autoApproveThreshold}
          onChange={handleThresholdChange}
          min="0"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          placeholder="0"
        />
        <p className="text-xs text-gray-500 mt-1">
          Threshold value for auto-approval (non-negative number)
        </p>
      </div>
    </div>
  );
}

