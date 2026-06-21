import React from 'react';

interface ComplianceAndSecurityData {
  securityRequirements: string;
  sslCertificate: string;
  dataPrivacy: string;
  complianceRequirements: string;
  backupRequirements: string;
  backupFrequency: string;
  disasterRecovery: string;
  additionalRequirements: string;
  supportNeeds: string;
  maintenancePreference: string;
}

interface ComplianceAndSecuritySectionProps {
  data: ComplianceAndSecurityData;
  onChange: (field: keyof ComplianceAndSecurityData, value: string) => void;
}

const ComplianceAndSecuritySection: React.FC<ComplianceAndSecuritySectionProps> = ({ data, onChange }) => {
  return (
    <div className="form-section compliance-security-section">
      <div className="section-header">
        <h2>🔒 Security, Compliance & Support</h2>
        <p className="section-description">Ensure your website meets security and compliance standards</p>
      </div>

      <div className="section-content">
        {/* Row 1: SSL Certificate */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="sslCertificate">SSL Certificate (HTTPS) *</label>
            <select
              id="sslCertificate"
              value={data.sslCertificate || ''}
              onChange={(e) => onChange('sslCertificate', e.target.value)}
              required
            >
              <option value="">Select option</option>
              <option value="yes_required">Yes - Required</option>
              <option value="yes_standard">Yes - Standard (recommended)</option>
              <option value="yes_extended">Yes - Extended validation</option>
            </select>
            <small>HTTPS encryption is essential for data protection and SEO.</small>
          </div>
          <div className="form-group">
            <label htmlFor="dataPrivacy">Data Privacy Standards *</label>
            <select
              id="dataPrivacy"
              value={data.dataPrivacy || ''}
              onChange={(e) => onChange('dataPrivacy', e.target.value)}
              required
            >
              <option value="">Select standard</option>
              <option value="gdpr">GDPR (Europe)</option>
              <option value="ccpa">CCPA (California)</option>
              <option value="both">Both GDPR & CCPA</option>
              <option value="none">No specific requirement</option>
              <option value="custom">Custom requirements</option>
            </select>
          </div>
        </div>

        {/* Row 2: Security Requirements */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="securityRequirements">Security Requirements</label>
            <textarea
              id="securityRequirements"
              placeholder="Any specific security needs? E.g., two-factor authentication, encrypted user data, payment security (PCI DSS), DDoS protection"
              value={data.securityRequirements || ''}
              onChange={(e) => onChange('securityRequirements', e.target.value)}
              rows={4}
            ></textarea>
          </div>
        </div>

        {/* Row 3: Compliance Requirements */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="complianceRequirements">Industry Compliance Needs</label>
            <textarea
              id="complianceRequirements"
              placeholder="Any specific compliance standards? E.g., HIPAA (healthcare), PCI DSS (payments), SOC 2, ISO certifications, industry-specific regulations"
              value={data.complianceRequirements || ''}
              onChange={(e) => onChange('complianceRequirements', e.target.value)}
              rows={4}
            ></textarea>
          </div>
        </div>

        {/* Row 4: Backup & Disaster Recovery */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="backupRequirements">Backup Requirements *</label>
            <select
              id="backupRequirements"
              value={data.backupRequirements || ''}
              onChange={(e) => onChange('backupRequirements', e.target.value)}
              required
            >
              <option value="">Select option</option>
              <option value="yes_automatic">Yes - Automatic daily backups</option>
              <option value="yes_weekly">Yes - Weekly backups</option>
              <option value="yes_manual">Yes - Manual backups only</option>
              <option value="no">No backups needed</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="disasterRecovery">Disaster Recovery Plan</label>
            <select
              id="disasterRecovery"
              value={data.disasterRecovery || ''}
              onChange={(e) => onChange('disasterRecovery', e.target.value)}
            >
              <option value="">Select option</option>
              <option value="basic">Basic - 99.5% uptime SLA</option>
              <option value="standard">Standard - 99.9% uptime SLA</option>
              <option value="premium">Premium - 99.95% uptime SLA</option>
              <option value="enterprise">Enterprise - 99.99% uptime SLA</option>
              <option value="none">No specific requirement</option>
            </select>
          </div>
        </div>

        {/* Row 5: Support Needs */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="supportNeeds">Post-Launch Support & Maintenance Needs *</label>
            <select
              id="supportNeeds"
              value={data.supportNeeds || ''}
              onChange={(e) => onChange('supportNeeds', e.target.value)}
              required
            >
              <option value="">Select support option</option>
              <option value="full_managed">Full Managed - All updates & maintenance included</option>
              <option value="partial">Partial - Monthly maintenance included</option>
              <option value="support_only">Support Only - Hourly support available</option>
              <option value="none">None - No ongoing support needed</option>
            </select>
          </div>
        </div>

        {/* Row 6: Maintenance Preference */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="maintenancePreference">Maintenance & Updates Preference</label>
            <textarea
              id="maintenancePreference"
              placeholder="How often would you like security updates, plugin/framework updates, and feature improvements? Any scheduled maintenance windows preferred?"
              value={data.maintenancePreference || ''}
              onChange={(e) => onChange('maintenancePreference', e.target.value)}
              rows={3}
            ></textarea>
          </div>
        </div>

        {/* Row 7: Additional Requirements */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="additionalRequirements">Additional Requirements or Notes</label>
            <textarea
              id="additionalRequirements"
              placeholder="Any other specific requirements, preferences, or considerations we should know about?"
              value={data.additionalRequirements || ''}
              onChange={(e) => onChange('additionalRequirements', e.target.value)}
              rows={4}
            ></textarea>
          </div>
        </div>
      </div>

      <div className="section-footer">
        <p className="helper-text">* Required fields</p>
      </div>
    </div>
  );
};

export default ComplianceAndSecuritySection;
