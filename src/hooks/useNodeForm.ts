import { useState, useEffect, useCallback } from 'react';
import type { WorkflowNodeData } from '../types/workflow';
import { validateNodeData } from '../utils/validation';

export function useNodeForm(initialData: WorkflowNodeData | null) {
  const [formData, setFormData] = useState<WorkflowNodeData | null>(initialData);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    setFormData(initialData);
    if (initialData) {
      setErrors(validateNodeData(initialData));
    } else {
      setErrors([]);
    }
  }, [initialData]);

  const updateField = useCallback((field: string, value: any) => {
    if (!formData) return;

    setFormData((prev) => {
      if (!prev) return null;
      const updated = { ...prev, [field]: value };
      setErrors(validateNodeData(updated));
      return updated;
    });
  }, [formData]);

  const updateNestedField = useCallback((field: string, nestedField: string, value: any) => {
    if (!formData) return;

    setFormData((prev) => {
      if (!prev) return null;
      const nested = (prev as any)[field] || {};
      const updated = {
        ...prev,
        [field]: { ...nested, [nestedField]: value },
      };
      setErrors(validateNodeData(updated));
      return updated;
    });
  }, [formData]);

  return {
    formData,
    errors,
    updateField,
    updateNestedField,
    isValid: errors.length === 0,
  };
}

