import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { requirementsAPI } from '../utils/requirementsAPI';
import './Dashboard.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [forms, setForms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNewFormModal, setShowNewFormModal] = useState(false);
  const [newFormTitle, setNewFormTitle] = useState('');
  const [newFormDescription, setNewFormDescription] = useState('');
  const [filter, setFilter] = useState<'all' | 'draft' | 'submitted' | 'approved'>('all');

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    loadForms();
  }, [navigate]);

  const loadForms = async () => {
    try {
      setLoading(true);
      const data = await requirementsAPI.getUserForms();
      setForms(data || []);
    } catch (error) {
      console.error('Failed to load forms:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateForm = async () => {
    if (!newFormTitle.trim()) {
      alert('Please enter a form title');
      return;
    }

    try {
      const form = await requirementsAPI.createForm(newFormTitle, newFormDescription);
      setNewFormTitle('');
      setNewFormDescription('');
      setShowNewFormModal(false);
      navigate(`/form/${form.id}`);
    } catch (error) {
      console.error('Failed to create form:', error);
      alert('Failed to create form');
    }
  };

  const handleDeleteForm = async (formId: string) => {
    if (window.confirm('Are you sure you want to delete this form?')) {
      try {
        await requirementsAPI.deleteForm(formId);
        setForms(forms.filter(f => f.id !== formId));
      } catch (error) {
        console.error('Failed to delete form:', error);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('email');
    navigate('/login');
  };

  const filteredForms = forms.filter(form => {
    if (filter === 'all') return true;
    return form.status === filter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return '#fbbf24';
      case 'submitted': return '#60a5fa';
      case 'in-review': return '#a78bfa';
      case 'approved': return '#34d399';
      case 'rejected': return '#f87171';
      default: return '#6b7280';
    }
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div>
            <h1>Requirements Dashboard</h1>
            <p>Manage your project requirements analysis forms</p>
          </div>
          <div className="header-actions">
            <button 
              className="btn-new-form"
              onClick={() => setShowNewFormModal(true)}
            >
              + New Form
            </button>
            <button 
              className="btn-logout"
              onClick={handleLogout}
              title="Logout"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </header>

      {/* Stats */}
      <section className="stats">
        <div className="stat-card">
          <span className="stat-number">{forms.length}</span>
          <span className="stat-label">Total Forms</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{forms.filter(f => f.status === 'draft').length}</span>
          <span className="stat-label">Drafts</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{forms.filter(f => f.status === 'approved').length}</span>
          <span className="stat-label">Approved</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{Math.round(forms.reduce((a, b) => a + b.progress, 0) / forms.length) || 0}%</span>
          <span className="stat-label">Avg Progress</span>
        </div>
      </section>

      {/* Filters */}
      <div className="filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Forms
        </button>
        <button 
          className={`filter-btn ${filter === 'draft' ? 'active' : ''}`}
          onClick={() => setFilter('draft')}
        >
          Draft
        </button>
        <button 
          className={`filter-btn ${filter === 'submitted' ? 'active' : ''}`}
          onClick={() => setFilter('submitted')}
        >
          Submitted
        </button>
        <button 
          className={`filter-btn ${filter === 'approved' ? 'active' : ''}`}
          onClick={() => setFilter('approved')}
        >
          Approved
        </button>
      </div>

      {/* Forms List */}
      <section className="forms-section">
        {loading ? (
          <div className="loading">Loading forms...</div>
        ) : filteredForms.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h2>No forms yet</h2>
            <p>Create your first requirements analysis form to get started</p>
            <button 
              className="btn-empty"
              onClick={() => setShowNewFormModal(true)}
            >
              Create First Form
            </button>
          </div>
        ) : (
          <div className="forms-grid">
            {filteredForms.map(form => (
              <div key={form.id} className="form-card">
                <div className="form-card-header">
                  <h3>{form.title}</h3>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(form.status) }}
                  >
                    {form.status}
                  </span>
                </div>

                {form.description && (
                  <p className="form-description">{form.description}</p>
                )}

                <div className="form-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${form.progress}%` }}
                    ></div>
                  </div>
                  <span className="progress-text">{form.progress}% Complete</span>
                </div>

                <div className="form-meta">
                  <span className="meta-item">
                    📅 {new Date(form.createdAt).toLocaleDateString()}
                  </span>
                  <span className="meta-item">
                    👤 Updated {new Date(form.updatedAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="form-actions">
                  <button 
                    className="btn-edit"
                    onClick={() => navigate(`/form/${form.id}`)}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn-delete"
                    onClick={() => handleDeleteForm(form.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* New Form Modal */}
      {showNewFormModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Create New Form</h2>
              <button 
                className="modal-close"
                onClick={() => setShowNewFormModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label htmlFor="title">Form Title *</label>
                <input
                  type="text"
                  id="title"
                  value={newFormTitle}
                  onChange={(e) => setNewFormTitle(e.target.value)}
                  placeholder="e.g., E-Commerce Website Redesign"
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  value={newFormDescription}
                  onChange={(e) => setNewFormDescription(e.target.value)}
                  placeholder="Brief description of the project"
                  rows={3}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button 
                className="btn-cancel"
                onClick={() => setShowNewFormModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn-create"
                onClick={handleCreateForm}
              >
                Create Form
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
