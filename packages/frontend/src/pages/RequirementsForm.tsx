import React, { useState, useEffect } from 'react';
import ProjectInfoSection from './sections/ProjectInfoSection';
import FeaturesSection from './sections/FeaturesSection';
import TechPreferencesSection from './sections/TechPreferencesSection';
import DesignSection from './sections/DesignSection';
import BudgetSection from './sections/BudgetSection';
import './RequirementsForm.css';

interface RequirementsFormProps {
  formId?: number;
  onSave?: (data: RequirementsFormData) => void;
}

const RequirementsForm: React.FC<RequirementsFormProps> = ({ formId, onSave }) => {
  const [formData, setFormData] = useState<RequirementsFormData | null>(null);
  const [activeSection, setActiveSection] = useState('project');
  const [loading, setLoading] = useState(formId ? true : false);
  const [isSaving, setIsSaving] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (formId) {
      loadForm(formId);
    }
  }, [formId]);

  const loadForm = async (id: number) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/requirements/forms/${id}`, {
        headers: {
          'x-user-id': localStorage.getItem('userId') || '',
        },
      });
      if (response.ok) {
        const { data } = await response.json();
        setFormData(data);
      }
    } catch (error) {
      console.error('Failed to load form:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveForm = async () => {
    if (!formData) return;

    try {
      setIsSaving(true);
      const response = await fetch(`/api/requirements/forms/${formData.form.id || ''}`, {
        method: formData.form.id ? 'PATCH' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': localStorage.getItem('userId') || '',
        },
        body: JSON.stringify(formData.form),
      });

      if (response.ok) {
        const { data } = await response.json();
        setFormData(data);
        onSave?.(data);
        alert('Form saved successfully!');
      }
    } catch (error) {
      console.error('Failed to save form:', error);
      alert('Failed to save form');
    } finally {
      setIsSaving(false);
    }
  };

  const updateFormField = (updates: Partial<RequirementsFormData['form']>) => {
    if (formData) {
      setFormData({
        ...formData,
        form: { ...formData.form, ...updates },
      });
    }
  };

  const updateSection = (section: string, data: any) => {
    if (formData) {
      const updated = { ...formData };
      (updated as any)[section] = data;
      setFormData(updated);
    }
  };

  if (loading) {
    return <div className="form-loading">Loading form...</div>;
  }

  if (!formData) {
    return <div className="form-empty">No form data</div>;
  }

  return (
    <div className="requirements-form">
      <div className="form-header">
        <div className="header-content">
          <h1>Website Requirements Analysis Form</h1>
          <p className="form-status">Status: <span className={`status-${formData.form.status}`}>{formData.form.status}</span></p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${formData.form.progress}%` }}></div>
            <span className="progress-text">{formData.form.progress}%</span>
          </div>
        </div>
        <button
          className="btn-save"
          onClick={saveForm}
          disabled={isSaving}
        >
          {isSaving ? 'Saving...' : 'Save Form'}
        </button>
      </div>

      <div className="form-container">
        <nav className="form-sections">
          <button
            className={`section-btn ${activeSection === 'project' ? 'active' : ''}`}
            onClick={() => setActiveSection('project')}
          >
            📋 Project Info
          </button>
          <button
            className={`section-btn ${activeSection === 'features' ? 'active' : ''}`}
            onClick={() => setActiveSection('features')}
          >
            ⭐ Features
          </button>
          <button
            className={`section-btn ${activeSection === 'tech' ? 'active' : ''}`}
            onClick={() => setActiveSection('tech')}
          >
            ⚙️ Technology
          </button>
          <button
            className={`section-btn ${activeSection === 'design' ? 'active' : ''}`}
            onClick={() => setActiveSection('design')}
          >
            🎨 Design
          </button>
          <button
            className={`section-btn ${activeSection === 'budget' ? 'active' : ''}`}
            onClick={() => setActiveSection('budget')}
          >
            💰 Budget
          </button>
        </nav>

        <div className="form-content">
          {activeSection === 'project' && (
            <ProjectInfoSection
              data={formData.projectInfo}
              onChange={(data) => updateSection('projectInfo', data)}
            />
          )}
          {activeSection === 'features' && (
            <FeaturesSection
              formId={formData.form.id}
              features={formData.features || []}
              onChange={(features) => setFormData({ ...formData, features })}
            />
          )}
          {activeSection === 'tech' && (
            <TechPreferencesSection
              data={formData.techPreferences}
              onChange={(data) => updateSection('techPreferences', data)}
            />
          )}
          {activeSection === 'design' && (
            <DesignSection
              data={formData.designRequirements}
              onChange={(data) => updateSection('designRequirements', data)}
            />
          )}
          {activeSection === 'budget' && (
            <BudgetSection
              data={formData.budget}
              onChange={(data) => updateSection('budget', data)}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default RequirementsForm;
