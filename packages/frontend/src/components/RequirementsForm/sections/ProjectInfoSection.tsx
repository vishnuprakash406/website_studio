import React, { useState } from 'react';

interface ProjectInfoSectionProps {
  data?: any;
  onChange: (data: any) => void;
}

const ProjectInfoSection: React.FC<ProjectInfoSectionProps> = ({ data, onChange }) => {
  const [formData, setFormData] = useState<any>(
    data || {
      id: 0,
      formId: 0,
      projectName: '',
      projectGoal: '',
      targetAudience: '',
      budget: '',
      timeline: '',
      primaryObjective: '',
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const updated = {
      ...formData,
      [name]: value,
    };
    setFormData(updated);
    onChange(updated);
  };

  return (
    <div className="section-content">
      <h2>Project Information</h2>
      <form className="form-fields">
        <div className="form-group">
          <label htmlFor="projectName">Project Name *</label>
          <input
            type="text"
            id="projectName"
            name="projectName"
            value={formData.projectName || ''}
            onChange={handleChange}
            placeholder="Enter your project name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="projectGoal">Project Goal *</label>
          <textarea
            id="projectGoal"
            name="projectGoal"
            value={formData.projectGoal || ''}
            onChange={handleChange}
            placeholder="Describe the main goal of your website"
            rows={4}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="primaryObjective">Primary Objective</label>
          <textarea
            id="primaryObjective"
            name="primaryObjective"
            value={formData.primaryObjective || ''}
            onChange={handleChange}
            placeholder="What is the primary objective?"
            rows={3}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="targetAudience">Target Audience</label>
            <textarea
              id="targetAudience"
              name="targetAudience"
              value={formData.targetAudience || ''}
              onChange={handleChange}
              placeholder="Who is your target audience?"
              rows={2}
            />
          </div>

          <div className="form-group">
            <label htmlFor="budget">Budget Range</label>
            <input
              type="text"
              id="budget"
              name="budget"
              value={formData.budget || ''}
              onChange={handleChange}
              placeholder="e.g., $10,000 - $50,000"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="timeline">Expected Timeline</label>
          <input
            type="text"
            id="timeline"
            name="timeline"
            value={formData.timeline || ''}
            onChange={handleChange}
            placeholder="e.g., 3-6 months"
          />
        </div>
      </form>
    </div>
  );
};

export default ProjectInfoSection;
