import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRequirementsForm } from '../hooks/useRequirementsForm';
import ProjectInfoSection from '../components/RequirementsForm/sections/ProjectInfoSection';
import FeaturesSection from '../components/RequirementsForm/sections/FeaturesSection';
import TechPreferencesSection from '../components/RequirementsForm/sections/TechPreferencesSection';
import DesignSection from '../components/RequirementsForm/sections/DesignSection';
import BudgetSection from '../components/RequirementsForm/sections/BudgetSection';
import BusinessInfoSection from '../components/RequirementsForm/sections/BusinessInfoSection';
import MarketAnalysisSection from '../components/RequirementsForm/sections/MarketAnalysisSection';
import ContentAndSEOSection from '../components/RequirementsForm/sections/ContentAndSEOSection';
import ComplianceAndSecuritySection from '../components/RequirementsForm/sections/ComplianceAndSecuritySection';
import './FormBuilder.css';

const FormBuilder: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('business');
  const [showSaveNotification, setShowSaveNotification] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const {
    formData,
    loading,
    saving,
    error,
    loadForm,
    createForm,
    saveForm,
  } = useRequirementsForm();

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    if (id) {
      loadForm(id);
    } else {
      // Create new form
      createForm('New Requirements Form', '');
    }
  }, [id, navigate, loadForm, createForm]);

  const handleSave = async () => {
    try {
      await saveForm();
      setShowSaveNotification(true);
      setHasChanges(false);
      setTimeout(() => setShowSaveNotification(false), 3000);
    } catch (err) {
      console.error('Save failed:', err);
    }
  };

  if (loading) {
    return (
      <div className="form-builder loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading form...</p>
        </div>
      </div>
    );
  }

  if (!formData) {
    return (
      <div className="form-builder error">
        <div className="error-message">
          <p>Failed to load form</p>
          <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
        </div>
      </div>
    );
  }

  const getCompletionPercentage = () => {
    let completed = 0;
    let total = 0;

    // Business Info
    if (formData.businessInfo?.businessName) completed++;
    total++;

    // Market Analysis
    if (formData.marketAnalysis?.targetAudience) completed++;
    total++;

    // Content & SEO
    if (formData.contentAndSEO?.contentNeeds) completed++;
    total++;

    if (formData.projectInfo?.projectName) completed++;
    total++;

    if (formData.features && formData.features.length > 0) completed++;
    total++;

    if (formData.techPreferences?.frontendFramework) completed++;
    total++;

    if (formData.designRequirements?.designStyle) completed++;
    total++;

    if (formData.budget?.totalBudget) completed++;
    total++;

    if (formData.complianceAndSecurity?.sslCertificate) completed++;
    total++;

    return Math.round((completed / total) * 100);
  };

  return (
    <div className="form-builder">
      {/* Header */}
      <div className="builder-header">
        <div className="header-left">
          <button 
            className="btn-back"
            onClick={() => navigate('/dashboard')}
          >
            ← Back
          </button>
          <div className="form-title-section">
            <h1>{formData.form.title}</h1>
            <p className="form-id">Form ID: {formData.form.id}</p>
          </div>
        </div>
        <div className="header-right">
          <div className="form-stats">
            <span className="stat">Status: <strong>{formData.form.status}</strong></span>
            <span className="stat">Progress: <strong>{getCompletionPercentage()}%</strong></span>
          </div>
          <button 
            className={`btn-save ${hasChanges ? 'unsaved' : ''}`}
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? '💾 Saving...' : '💾 Save Form'}
          </button>
        </div>
      </div>

      {/* Notification */}
      {showSaveNotification && (
        <div className="save-notification">
          ✓ Form saved successfully!
        </div>
      )}

      {/* Progress Bar */}
      <div className="progress-section">
        <div className="progress-bar-full">
          <div 
            className="progress-fill"
            style={{ width: `${getCompletionPercentage()}%` }}
          ></div>
        </div>
        <p className="progress-text">{getCompletionPercentage()}% Complete</p>
      </div>

      {/* Main Content */}
      <div className="builder-content">
        {/* Sidebar Tabs */}
        <aside className="builder-sidebar">
          <nav className="tabs-menu">
            <button 
              className={`tab-btn ${activeTab === 'business' ? 'active' : ''}`}
              onClick={() => setActiveTab('business')}
            >
              <span className="tab-icon">🏢</span>
              <span className="tab-label">Business Info</span>
              <span className={`tab-status ${formData.businessInfo?.businessName ? 'complete' : 'incomplete'}`}>
                {formData.businessInfo?.businessName ? '✓' : '○'}
              </span>
            </button>

            <button 
              className={`tab-btn ${activeTab === 'market' ? 'active' : ''}`}
              onClick={() => setActiveTab('market')}
            >
              <span className="tab-icon">🎯</span>
              <span className="tab-label">Market Analysis</span>
              <span className={`tab-status ${formData.marketAnalysis?.targetAudience ? 'complete' : 'incomplete'}`}>
                {formData.marketAnalysis?.targetAudience ? '✓' : '○'}
              </span>
            </button>

            <button 
              className={`tab-btn ${activeTab === 'project' ? 'active' : ''}`}
              onClick={() => setActiveTab('project')}
            >
              <span className="tab-icon">📋</span>
              <span className="tab-label">Project</span>
              <span className={`tab-status ${formData.projectInfo?.projectName ? 'complete' : 'incomplete'}`}>
                {formData.projectInfo?.projectName ? '✓' : '○'}
              </span>
            </button>

            <button 
              className={`tab-btn ${activeTab === 'features' ? 'active' : ''}`}
              onClick={() => setActiveTab('features')}
            >
              <span className="tab-icon">⭐</span>
              <span className="tab-label">Features</span>
              <span className={`tab-status ${formData.features && formData.features.length > 0 ? 'complete' : 'incomplete'}`}>
                {formData.features?.length || '○'}
              </span>
            </button>

            <button 
              className={`tab-btn ${activeTab === 'tech' ? 'active' : ''}`}
              onClick={() => setActiveTab('tech')}
            >
              <span className="tab-icon">⚙️</span>
              <span className="tab-label">Technology</span>
              <span className={`tab-status ${formData.techPreferences?.frontendFramework ? 'complete' : 'incomplete'}`}>
                {formData.techPreferences?.frontendFramework ? '✓' : '○'}
              </span>
            </button>

            <button 
              className={`tab-btn ${activeTab === 'design' ? 'active' : ''}`}
              onClick={() => setActiveTab('design')}
            >
              <span className="tab-icon">🎨</span>
              <span className="tab-label">Design</span>
              <span className={`tab-status ${formData.designRequirements?.designStyle ? 'complete' : 'incomplete'}`}>
                {formData.designRequirements?.designStyle ? '✓' : '○'}
              </span>
            </button>

            <button 
              className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
              onClick={() => setActiveTab('content')}
            >
              <span className="tab-icon">📝</span>
              <span className="tab-label">Content & SEO</span>
              <span className={`tab-status ${formData.contentAndSEO?.contentNeeds ? 'complete' : 'incomplete'}`}>
                {formData.contentAndSEO?.contentNeeds ? '✓' : '○'}
              </span>
            </button>

            <button 
              className={`tab-btn ${activeTab === 'budget' ? 'active' : ''}`}
              onClick={() => setActiveTab('budget')}
            >
              <span className="tab-icon">💰</span>
              <span className="tab-label">Budget</span>
              <span className={`tab-status ${formData.budget?.totalBudget ? 'complete' : 'incomplete'}`}>
                {formData.budget?.totalBudget ? '✓' : '○'}
              </span>
            </button>

            <button 
              className={`tab-btn ${activeTab === 'compliance' ? 'active' : ''}`}
              onClick={() => setActiveTab('compliance')}
            >
              <span className="tab-icon">🔒</span>
              <span className="tab-label">Security & Compliance</span>
              <span className={`tab-status ${formData.complianceAndSecurity?.sslCertificate ? 'complete' : 'incomplete'}`}>
                {formData.complianceAndSecurity?.sslCertificate ? '✓' : '○'}
              </span>
            </button>
          </nav>

          <div className="sidebar-footer">
            <div className="help-box">
              <p className="help-title">💡 Quick Tip</p>
              <p className="help-text">Fill out each section to improve your form completion score</p>
            </div>
          </div>
        </aside>

        {/* Main Form Area */}
        <main className="form-area">
          <div className="form-section-wrapper">
            {activeTab === 'business' && (
              <BusinessInfoSection
                data={formData.businessInfo}
                onChange={(field, value) => {
                  setHasChanges(true);
                }}
              />
            )}
            {activeTab === 'market' && (
              <MarketAnalysisSection
                data={formData.marketAnalysis}
                onChange={(field, value) => {
                  setHasChanges(true);
                }}
              />
            )}
            {activeTab === 'project' && (
              <ProjectInfoSection
                data={formData.projectInfo}
                onChange={(data) => {
                  setHasChanges(true);
                }}
              />
            )}
            {activeTab === 'features' && (
              <FeaturesSection
                formId={formData.form.id}
                features={formData.features || []}
                onChange={(features) => {
                  setHasChanges(true);
                }}
              />
            )}
            {activeTab === 'tech' && (
              <TechPreferencesSection
                data={formData.techPreferences}
                onChange={(data) => {
                  setHasChanges(true);
                }}
              />
            )}
            {activeTab === 'design' && (
              <DesignSection
                data={formData.designRequirements}
                onChange={(data) => {
                  setHasChanges(true);
                }}
              />
            )}
            {activeTab === 'content' && (
              <ContentAndSEOSection
                data={formData.contentAndSEO}
                onChange={(field, value) => {
                  setHasChanges(true);
                }}
              />
            )}
            {activeTab === 'budget' && (
              <BudgetSection
                data={formData.budget}
                onChange={(data) => {
                  setHasChanges(true);
                }}
              />
            )}
            {activeTab === 'compliance' && (
              <ComplianceAndSecuritySection
                data={formData.complianceAndSecurity}
                onChange={(field, value) => {
                  setHasChanges(true);
                }}
              />
            )}
          </div>
        </main>
      </div>

      {/* Bottom Action Bar */}
      <div className="builder-footer">
        <button 
          className="btn-secondary"
          onClick={() => navigate('/dashboard')}
        >
          Return to Dashboard
        </button>
        <div className="footer-actions">
          <button 
            className="btn-outline"
            onClick={() => {/* Export functionality */}}
          >
            📥 Export
          </button>
          <button 
            className="btn-primary-large"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save & Continue'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormBuilder;
