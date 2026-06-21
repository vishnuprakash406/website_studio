import { useState, useCallback } from 'react';
import { RequirementsFormData, FormStatus } from '../shared/src/requirementTypes';
import { requirementsAPI } from '../utils/requirementsAPI';

interface UseRequirementsFormReturn {
  formData: RequirementsFormData | null;
  loading: boolean;
  saving: boolean;
  error: string | null;
  loadForm: (formId: string) => Promise<void>;
  createForm: (title: string, description?: string) => Promise<RequirementsFormData>;
  saveForm: () => Promise<void>;
  updateFormStatus: (status: FormStatus) => Promise<void>;
  updateProgress: (progress: number) => Promise<void>;
  updateProjectInfo: (data: any) => Promise<void>;
  addFeature: (feature: any) => Promise<void>;
  updateFeature: (featureId: number, updates: any) => Promise<void>;
  deleteFeature: (featureId: number) => Promise<void>;
  deleteForm: () => Promise<void>;
}

// Helper to initialize form data with empty sections
const initializeFormData = (data: RequirementsFormData): RequirementsFormData => {
  return {
    ...data,
    businessInfo: data.businessInfo || {},
    marketAnalysis: data.marketAnalysis || {},
    projectInfo: data.projectInfo || {},
    techPreferences: data.techPreferences || {},
    designRequirements: data.designRequirements || {},
    contentAndSEO: data.contentAndSEO || {},
    budget: data.budget || {},
    complianceAndSecurity: data.complianceAndSecurity || {},
    features: data.features || [],
  };
};

export const useRequirementsForm = (): UseRequirementsFormReturn => {
  const [formData, setFormData] = useState<RequirementsFormData | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadForm = useCallback(async (formId: number) => {
    try {
      setLoading(true);
      setError(null);
      const data = await requirementsAPI.getForm(formId);
      setFormData(initializeFormData(data));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load form');
    } finally {
      setLoading(false);
    }
  }, []);

  const createForm = useCallback(async (title: string, description?: string) => {
    try {
      setSaving(true);
      setError(null);
      const data = await requirementsAPI.createForm(title, description);
      const initializedData = initializeFormData(data);
      setFormData(initializedData);
      return initializedData;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create form');
      throw err;
    } finally {
      setSaving(false);
    }
  }, []);

  const saveForm = useCallback(async () => {
    if (!formData) throw new Error('No form data to save');

    try {
      setSaving(true);
      setError(null);
      const updated = await requirementsAPI.updateForm(formData.id, formData);
      setFormData(initializeFormData(updated));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save form');
      throw err;
    } finally {
      setSaving(false);
    }
  }, [formData]);

  const updateFormStatus = useCallback(
    async (status: FormStatus) => {
      if (!formData) throw new Error('No form data');

      try {
        setSaving(true);
        const updated = await requirementsAPI.updateFormStatus(formData.id, status);
        setFormData(updated);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to update status');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [formData]
  );

  const updateProgress = useCallback(
    async (progress: number) => {
      if (!formData) throw new Error('No form data');

      try {
        setSaving(true);
        const updated = await requirementsAPI.updateForm(formData.id, { completionpercentage: progress });
        setFormData(updated);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to update progress');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [formData]
  );

  const updateProjectInfo = useCallback(
    async (data: any) => {
      if (!formData) throw new Error('No form data');

      try {
        setSaving(true);
        const updated = await requirementsAPI.updateForm(formData.id, { projectInfo: data });
        setFormData({ ...formData, projectInfo: data });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to update project info');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [formData]
  );

  const addFeature = useCallback(
    async (feature: any) => {
      if (!formData) throw new Error('No form data');

      try {
        setSaving(true);
        const newFeature = await requirementsAPI.addFeature(formData.id, feature);
        setFormData({
          ...formData,
          features: [...(formData.features || []), newFeature],
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to add feature');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [formData]
  );

  const updateFeature = useCallback(
    async (featureId: number, updates: any) => {
      if (!formData) throw new Error('No form data');

      try {
        setSaving(true);
        await requirementsAPI.updateFeature(formData.id, featureId, updates);
        const updatedFeatures = (formData.features || []).map((f) =>
          f.id === featureId ? { ...f, ...updates } : f
        );
        setFormData({ ...formData, features: updatedFeatures });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to update feature');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [formData]
  );

  const deleteFeature = useCallback(
    async (featureId: number) => {
      if (!formData) throw new Error('No form data');

      try {
        setSaving(true);
        await requirementsAPI.deleteFeature(formData.id, featureId);
        const filtered = (formData.features || []).filter((f) => f.id !== featureId);
        setFormData({ ...formData, features: filtered });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to delete feature');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [formData]
  );

  const deleteForm = useCallback(async () => {
    if (!formData) throw new Error('No form data');

    try {
      setSaving(true);
      setError(null);
      await requirementsAPI.deleteForm(formData.id);
      setFormData(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete form');
      throw err;
    } finally {
      setSaving(false);
    }
  }, [formData]);

  return {
    formData,
    loading,
    saving,
    error,
    loadForm,
    createForm,
    saveForm,
    updateFormStatus,
    updateProgress,
    updateProjectInfo,
    addFeature,
    updateFeature,
    deleteFeature,
    deleteForm,
  };
};
