import React, { useState } from 'react';

interface TechPreferencesSectionProps {
  data?: any;
  onChange: (data: any) => void;
}

const TechPreferencesSection: React.FC<TechPreferencesSectionProps> = ({ data, onChange }) => {
  const [formData, setFormData] = useState<any>(
    data || {
      id: 0,
      formId: 0,
      frontendFramework: '',
      backendFramework: '',
      databaseType: '',
      hostingPlatform: '',
      sslRequired: true,
      performanceRequirements: '',
      scalabilityNeeds: '',
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const updated = {
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    };
    setFormData(updated);
    onChange(updated);
  };

  return (
    <div className="section-content">
      <h2>Technology Preferences</h2>
      <form className="form-fields">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="frontendFramework">Frontend Framework</label>
            <select
              id="frontendFramework"
              name="frontendFramework"
              value={formData.frontendFramework || ''}
              onChange={handleChange}
            >
              <option value="">-- Select --</option>
              <option value="react">React</option>
              <option value="vue">Vue</option>
              <option value="angular">Angular</option>
              <option value="svelte">Svelte</option>
              <option value="next.js">Next.js</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="backendFramework">Backend Framework</label>
            <select
              id="backendFramework"
              name="backendFramework"
              value={formData.backendFramework || ''}
              onChange={handleChange}
            >
              <option value="">-- Select --</option>
              <option value="node.js">Node.js (Express)</option>
              <option value="python">Python (Django/FastAPI)</option>
              <option value="java">Java (Spring)</option>
              <option value="php">PHP (Laravel)</option>
              <option value="c#">.NET (C#)</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="databaseType">Database Type</label>
            <select
              id="databaseType"
              name="databaseType"
              value={formData.databaseType || ''}
              onChange={handleChange}
            >
              <option value="">-- Select --</option>
              <option value="mysql">MySQL</option>
              <option value="postgresql">PostgreSQL</option>
              <option value="mongodb">MongoDB</option>
              <option value="dynamodb">DynamoDB</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="hostingPlatform">Hosting Platform</label>
            <select
              id="hostingPlatform"
              name="hostingPlatform"
              value={formData.hostingPlatform || ''}
              onChange={handleChange}
            >
              <option value="">-- Select --</option>
              <option value="aws">AWS</option>
              <option value="gcp">Google Cloud</option>
              <option value="azure">Azure</option>
              <option value="heroku">Heroku</option>
              <option value="vercel">Vercel</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-group checkbox">
          <input
            type="checkbox"
            id="sslRequired"
            name="sslRequired"
            checked={formData.sslRequired}
            onChange={handleChange}
          />
          <label htmlFor="sslRequired">SSL Certificate Required</label>
        </div>

        <div className="form-group">
          <label htmlFor="performanceRequirements">Performance Requirements</label>
          <textarea
            id="performanceRequirements"
            name="performanceRequirements"
            value={formData.performanceRequirements || ''}
            onChange={handleChange}
            placeholder="e.g., Page load time < 2 seconds"
            rows={3}
          />
        </div>

        <div className="form-group">
          <label htmlFor="scalabilityNeeds">Scalability Needs</label>
          <textarea
            id="scalabilityNeeds"
            name="scalabilityNeeds"
            value={formData.scalabilityNeeds || ''}
            onChange={handleChange}
            placeholder="e.g., Expected to handle 1M+ users"
            rows={3}
          />
        </div>
      </form>
    </div>
  );
};

export default TechPreferencesSection;
