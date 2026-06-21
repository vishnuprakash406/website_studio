import React, { useState } from 'react';

interface FeaturesSectionProps {
  formId: number;
  features: any[];
  onChange: (features: any[]) => void;
}

const FeaturesSection: React.FC<FeaturesSectionProps> = ({ formId, features, onChange }) => {
  const [newFeature, setNewFeature] = useState({
    featureName: '',
    description: '',
    priority: 'medium' as string,
    category: '',
  });

  const handleAddFeature = () => {
    if (newFeature.featureName.trim()) {
      const feature: any = {
        id: Math.random(),
        formId,
        ...newFeature,
        createdAt: new Date(),
      };
      onChange([...features, feature]);
      setNewFeature({
        featureName: '',
        description: '',
        priority: 'medium' as string,
        category: '',
      });
    }
  };

  const handleDeleteFeature = (id: number) => {
    onChange(features.filter(f => f.id !== id));
  };

  return (
    <div className="section-content">
      <h2>Website Features</h2>
      
      <div className="add-feature-form">
        <h3>Add New Feature</h3>
        <div className="form-fields">
          <div className="form-group">
            <label htmlFor="featureName">Feature Name *</label>
            <input
              type="text"
              id="featureName"
              value={newFeature.featureName}
              onChange={(e) => setNewFeature({ ...newFeature, featureName: e.target.value })}
              placeholder="e.g., User Authentication"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={newFeature.description}
              onChange={(e) => setNewFeature({ ...newFeature, description: e.target.value })}
              placeholder="Describe this feature"
              rows={2}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <input
                type="text"
                id="category"
                value={newFeature.category}
                onChange={(e) => setNewFeature({ ...newFeature, category: e.target.value })}
                placeholder="e.g., Security"
              />
            </div>

            <div className="form-group">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                value={newFeature.priority}
                onChange={(e) => setNewFeature({ ...newFeature, priority: e.target.value as string })}
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          <button type="button" onClick={handleAddFeature} className="btn-add-feature">
            + Add Feature
          </button>
        </div>
      </div>

      <div className="features-list">
        <h3>Added Features ({features.length})</h3>
        {features.length === 0 ? (
          <p className="no-features">No features added yet</p>
        ) : (
          <div className="features-grid">
            {features.map((feature) => (
              <div key={feature.id} className={`feature-card priority-${feature.priority}`}>
                <div className="feature-header">
                  <h4>{feature.featureName}</h4>
                  <span className={`priority-badge ${feature.priority}`}>{feature.priority}</span>
                </div>
                {feature.category && <p className="category">📁 {feature.category}</p>}
                {feature.description && <p className="description">{feature.description}</p>}
                <button
                  type="button"
                  onClick={() => handleDeleteFeature(feature.id)}
                  className="btn-delete"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FeaturesSection;
