import React from 'react';

interface BusinessInfoData {
  businessName: string;
  businessTagline: string;
  businessDescription: string;
  businessKeywords: string;
  industry: string;
  businessType: string;
  existingWebsite: string;
  businessEmail: string;
  businessPhone: string;
  businessAddress: string;
  yearsInBusiness: string;
  employeeCount: string;
}

interface BusinessInfoSectionProps {
  data: BusinessInfoData;
  onChange: (field: keyof BusinessInfoData, value: string) => void;
}

const BusinessInfoSection: React.FC<BusinessInfoSectionProps> = ({ data, onChange }) => {
  return (
    <div className="form-section business-info-section">
      <div className="section-header">
        <h2>🏢 Business Information</h2>
        <p className="section-description">Tell us about your business</p>
      </div>

      <div className="section-content">
        {/* Row 1: Business Name & Tagline */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="businessName">Business Name *</label>
            <input
              id="businessName"
              type="text"
              placeholder="e.g., ABC Corporation"
              value={data.businessName || ''}
              onChange={(e) => onChange('businessName', e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="businessTagline">Business Tagline</label>
            <input
              id="businessTagline"
              type="text"
              placeholder="e.g., Your digital partner for success"
              value={data.businessTagline || ''}
              onChange={(e) => onChange('businessTagline', e.target.value)}
            />
          </div>
        </div>

        {/* Row 2: Industry & Business Type */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="industry">Industry/Sector *</label>
            <select
              id="industry"
              value={data.industry || ''}
              onChange={(e) => onChange('industry', e.target.value)}
              required
            >
              <option value="">Select an industry</option>
              <option value="Technology">Technology</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Finance">Finance</option>
              <option value="Retail">Retail</option>
              <option value="Real Estate">Real Estate</option>
              <option value="Education">Education</option>
              <option value="Manufacturing">Manufacturing</option>
              <option value="Hospitality">Hospitality</option>
              <option value="Media">Media & Entertainment</option>
              <option value="Services">Professional Services</option>
              <option value="E-commerce">E-commerce</option>
              <option value="SaaS">SaaS</option>
              <option value="Startup">Startup</option>
              <option value="Non-profit">Non-profit</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="businessType">Business Type</label>
            <select
              id="businessType"
              value={data.businessType || ''}
              onChange={(e) => onChange('businessType', e.target.value)}
            >
              <option value="">Select business type</option>
              <option value="B2B">B2B</option>
              <option value="B2C">B2C</option>
              <option value="B2B2C">B2B2C</option>
              <option value="Government">Government/Public Sector</option>
            </select>
          </div>
        </div>

        {/* Row 3: Business Description */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="businessDescription">Business Description *</label>
            <textarea
              id="businessDescription"
              placeholder="Describe your business, what you do, and your main services or products..."
              value={data.businessDescription || ''}
              onChange={(e) => onChange('businessDescription', e.target.value)}
              rows={4}
              required
            ></textarea>
          </div>
        </div>

        {/* Row 4: Business Keywords */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="businessKeywords">Business Keywords/Tags *</label>
            <textarea
              id="businessKeywords"
              placeholder="Enter keywords relevant to your business (comma-separated). These help with SEO and targeting. E.g.: digital marketing, web design, consulting, etc."
              value={data.businessKeywords || ''}
              onChange={(e) => onChange('businessKeywords', e.target.value)}
              rows={3}
              required
            ></textarea>
            <small>Separate keywords with commas. Used for SEO and search optimization.</small>
          </div>
        </div>

        {/* Row 5: Existing Website */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="existingWebsite">Existing Website (if any)</label>
            <input
              id="existingWebsite"
              type="url"
              placeholder="https://www.yourwebsite.com"
              value={data.existingWebsite || ''}
              onChange={(e) => onChange('existingWebsite', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="yearsInBusiness">Years in Business</label>
            <select
              id="yearsInBusiness"
              value={data.yearsInBusiness || ''}
              onChange={(e) => onChange('yearsInBusiness', e.target.value)}
            >
              <option value="">Select years</option>
              <option value="less_than_1">Less than 1 year (Startup)</option>
              <option value="1_to_3">1-3 years</option>
              <option value="3_to_5">3-5 years</option>
              <option value="5_to_10">5-10 years</option>
              <option value="more_than_10">More than 10 years</option>
            </select>
          </div>
        </div>

        {/* Row 6: Company Size */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="employeeCount">Number of Employees</label>
            <select
              id="employeeCount"
              value={data.employeeCount || ''}
              onChange={(e) => onChange('employeeCount', e.target.value)}
            >
              <option value="">Select employee count</option>
              <option value="1_to_10">1-10</option>
              <option value="10_to_50">10-50</option>
              <option value="50_to_100">50-100</option>
              <option value="100_to_500">100-500</option>
              <option value="500_plus">500+</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="businessEmail">Business Email *</label>
            <input
              id="businessEmail"
              type="email"
              placeholder="contact@yourbusiness.com"
              value={data.businessEmail || ''}
              onChange={(e) => onChange('businessEmail', e.target.value)}
              required
            />
          </div>
        </div>

        {/* Row 7: Contact Information */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="businessPhone">Business Phone</label>
            <input
              id="businessPhone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={data.businessPhone || ''}
              onChange={(e) => onChange('businessPhone', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="businessAddress">Business Address</label>
            <input
              id="businessAddress"
              type="text"
              placeholder="123 Main Street, City, State, ZIP"
              value={data.businessAddress || ''}
              onChange={(e) => onChange('businessAddress', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="section-footer">
        <p className="helper-text">* Required fields</p>
      </div>
    </div>
  );
};

export default BusinessInfoSection;
