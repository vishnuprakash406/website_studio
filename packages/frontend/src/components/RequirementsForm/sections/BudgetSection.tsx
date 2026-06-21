import React, { useState } from 'react';

interface BudgetSectionProps {
  data?: any;
  onChange: (data: any) => void;
}

const BudgetSection: React.FC<BudgetSectionProps> = ({ data, onChange }) => {
  const [formData, setFormData] = useState<any>(
    data || {
      id: 0,
      formId: 0,
      totalBudget: undefined,
      budgetCurrency: 'USD',
      budgetBreakdown: '',
      teamSize: undefined,
      requiredSkills: '',
      existingResources: '',
      budgetContingency: 10,
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const updated = {
      ...formData,
      [name]: type === 'number' ? (value ? parseFloat(value) : undefined) : value,
    };
    setFormData(updated);
    onChange(updated);
  };

  return (
    <div className="section-content">
      <h2>Budget & Resources</h2>
      <form className="form-fields">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="totalBudget">Total Budget</label>
            <input
              type="number"
              id="totalBudget"
              name="totalBudget"
              value={formData.totalBudget || ''}
              onChange={handleChange}
              placeholder="0"
              min="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="budgetCurrency">Currency</label>
            <select
              id="budgetCurrency"
              name="budgetCurrency"
              value={formData.budgetCurrency}
              onChange={handleChange}
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="INR">INR</option>
              <option value="AUD">AUD</option>
              <option value="CAD">CAD</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="budgetBreakdown">Budget Breakdown</label>
          <textarea
            id="budgetBreakdown"
            name="budgetBreakdown"
            value={formData.budgetBreakdown || ''}
            onChange={handleChange}
            placeholder="e.g., Design 20%, Development 50%, Testing 20%, Deployment 10%"
            rows={3}
          />
        </div>

        <div className="form-group">
          <label htmlFor="budgetContingency">Budget Contingency (%)</label>
          <input
            type="number"
            id="budgetContingency"
            name="budgetContingency"
            value={formData.budgetContingency}
            onChange={handleChange}
            min="0"
            max="50"
          />
        </div>

        <div className="form-group">
          <label htmlFor="teamSize">Team Size</label>
          <input
            type="number"
            id="teamSize"
            name="teamSize"
            value={formData.teamSize || ''}
            onChange={handleChange}
            placeholder="Number of team members"
            min="1"
          />
        </div>

        <div className="form-group">
          <label htmlFor="requiredSkills">Required Skills</label>
          <textarea
            id="requiredSkills"
            name="requiredSkills"
            value={formData.requiredSkills || ''}
            onChange={handleChange}
            placeholder="e.g., React, Node.js, MySQL, DevOps"
            rows={3}
          />
        </div>

        <div className="form-group">
          <label htmlFor="existingResources">Existing Resources</label>
          <textarea
            id="existingResources"
            name="existingResources"
            value={formData.existingResources || ''}
            onChange={handleChange}
            placeholder="e.g., Existing server, design system"
            rows={3}
          />
        </div>

        {formData.totalBudget && (
          <div className="budget-summary">
            <h3>Budget Summary</h3>
            <p>Total Budget: <strong>{formData.budgetCurrency} {formData.totalBudget?.toLocaleString()}</strong></p>
            <p>With {formData.budgetContingency}% contingency: <strong>{formData.budgetCurrency} {((formData.totalBudget || 0) * (1 + formData.budgetContingency / 100)).toLocaleString()}</strong></p>
          </div>
        )}
      </form>
    </div>
  );
};

export default BudgetSection;
