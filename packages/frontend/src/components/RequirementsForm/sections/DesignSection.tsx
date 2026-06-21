import React, { useState } from 'react';

interface DesignSectionProps {
  data?: any;
  onChange: (data: any) => void;
}

const DesignSection: React.FC<DesignSectionProps> = ({ data, onChange }) => {
  const [formData, setFormData] = useState<any>(
    data || {
      id: 0,
      formId: 0,
      designStyle: '',
      colorPreferences: '',
      brandGuidelinesUrl: '',
      logoNeeded: false,
      responsiveDesign: true,
      accessibilityRequirements: '',
      preferredFonts: '',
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
      <h2>Design & UX Requirements</h2>
      <form className="form-fields">
        <div className="form-group">
          <label htmlFor="designStyle">Design Style</label>
          <select
            id="designStyle"
            name="designStyle"
            value={formData.designStyle || ''}
            onChange={handleChange}
          >
            <option value="">-- Select --</option>
            <option value="modern">Modern & Minimalist</option>
            <option value="bold">Bold & Vibrant</option>
            <option value="professional">Professional & Corporate</option>
            <option value="creative">Creative & Artistic</option>
            <option value="playful">Playful & Fun</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="colorPreferences">Color Preferences</label>
          <textarea
            id="colorPreferences"
            name="colorPreferences"
            value={formData.colorPreferences || ''}
            onChange={handleChange}
            placeholder="e.g., Primary: Blue #2563eb, Secondary: Gray #6b7280"
            rows={2}
          />
        </div>

        <div className="form-group">
          <label htmlFor="preferredFonts">Preferred Fonts</label>
          <input
            type="text"
            id="preferredFonts"
            name="preferredFonts"
            value={formData.preferredFonts || ''}
            onChange={handleChange}
            placeholder="e.g., Inter, Roboto"
          />
        </div>

        <div className="form-group">
          <label htmlFor="brandGuidelinesUrl">Brand Guidelines URL</label>
          <input
            type="url"
            id="brandGuidelinesUrl"
            name="brandGuidelinesUrl"
            value={formData.brandGuidelinesUrl || ''}
            onChange={handleChange}
            placeholder="https://..."
          />
        </div>

        <div className="form-row">
          <div className="form-group checkbox">
            <input
              type="checkbox"
              id="logoNeeded"
              name="logoNeeded"
              checked={formData.logoNeeded}
              onChange={handleChange}
            />
            <label htmlFor="logoNeeded">Logo Design Needed</label>
          </div>

          <div className="form-group checkbox">
            <input
              type="checkbox"
              id="responsiveDesign"
              name="responsiveDesign"
              checked={formData.responsiveDesign}
              onChange={handleChange}
            />
            <label htmlFor="responsiveDesign">Responsive Design Required</label>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="accessibilityRequirements">Accessibility Requirements</label>
          <textarea
            id="accessibilityRequirements"
            name="accessibilityRequirements"
            value={formData.accessibilityRequirements || ''}
            onChange={handleChange}
            placeholder="e.g., WCAG 2.1 AA compliance"
            rows={3}
          />
        </div>
      </form>
    </div>
  );
};

export default DesignSection;
