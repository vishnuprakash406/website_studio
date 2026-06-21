import React from 'react';

interface ContentAndSEOData {
  contentNeeds: string;
  seoKeywords: string;
  currentRankings: string;
  cmsRequired: string;
  contentMigration: string;
  multilingualSupport: string;
  languages: string;
  blogging: string;
  frequencyUpdates: string;
  analyticsTracking: string;
}

interface ContentAndSEOSectionProps {
  data: ContentAndSEOData;
  onChange: (field: keyof ContentAndSEOData, value: string) => void;
}

const ContentAndSEOSection: React.FC<ContentAndSEOSectionProps> = ({ data, onChange }) => {
  return (
    <div className="form-section content-seo-section">
      <div className="section-header">
        <h2>📝 Content & SEO Requirements</h2>
        <p className="section-description">Define your content strategy and search optimization needs</p>
      </div>

      <div className="section-content">
        {/* Row 1: Content Needs */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="contentNeeds">Content Needs & Strategy *</label>
            <textarea
              id="contentNeeds"
              placeholder="Describe what content you need: landing pages, product pages, blog posts, testimonials, case studies, videos, etc. Include estimated number of pages needed."
              value={data.contentNeeds || ''}
              onChange={(e) => onChange('contentNeeds', e.target.value)}
              rows={4}
              required
            ></textarea>
          </div>
        </div>

        {/* Row 2: SEO Keywords */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="seoKeywords">Priority SEO Keywords *</label>
            <textarea
              id="seoKeywords"
              placeholder="List the main keywords you want to rank for (comma-separated or line-by-line). E.g., 'digital marketing agency', 'affordable web design', 'responsive website'"
              value={data.seoKeywords || ''}
              onChange={(e) => onChange('seoKeywords', e.target.value)}
              rows={4}
              required
            ></textarea>
            <small>Focus on 3-5 main keywords. Use tools like Google Keyword Planner to identify high-volume keywords.</small>
          </div>
        </div>

        {/* Row 3: Current Rankings & Goals */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="currentRankings">Current Search Rankings (if applicable)</label>
            <textarea
              id="currentRankings"
              placeholder="Tell us your current ranking for target keywords, e.g., 'Currently ranking #15 for digital marketing', 'Not currently ranking'"
              value={data.currentRankings || ''}
              onChange={(e) => onChange('currentRankings', e.target.value)}
              rows={3}
            ></textarea>
          </div>
          <div className="form-group">
            <label htmlFor="frequencyUpdates">Content Update Frequency</label>
            <select
              id="frequencyUpdates"
              value={data.frequencyUpdates || ''}
              onChange={(e) => onChange('frequencyUpdates', e.target.value)}
            >
              <option value="">Select frequency</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="as_needed">As needed</option>
            </select>
          </div>
        </div>

        {/* Row 4: CMS & Content Management */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="cmsRequired">CMS/Content Management System *</label>
            <select
              id="cmsRequired"
              value={data.cmsRequired || ''}
              onChange={(e) => onChange('cmsRequired', e.target.value)}
              required
            >
              <option value="">Select CMS option</option>
              <option value="yes_wordpress">Yes - WordPress preferred</option>
              <option value="yes_other">Yes - Other CMS</option>
              <option value="headless">Headless CMS (API-based)</option>
              <option value="custom">Custom CMS</option>
              <option value="no">No - Static website</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="contentMigration">Migrate Existing Content</label>
            <select
              id="contentMigration"
              value={data.contentMigration || ''}
              onChange={(e) => onChange('contentMigration', e.target.value)}
            >
              <option value="">Select option</option>
              <option value="yes_full">Yes - Migrate all existing content</option>
              <option value="yes_partial">Yes - Migrate selected content</option>
              <option value="fresh_start">No - Fresh content start</option>
            </select>
          </div>
        </div>

        {/* Row 5: Multilingual Support */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="multilingualSupport">Multilingual/Multi-language Support</label>
            <select
              id="multilingualSupport"
              value={data.multilingualSupport || ''}
              onChange={(e) => onChange('multilingualSupport', e.target.value)}
            >
              <option value="">Select option</option>
              <option value="no">No - English only</option>
              <option value="yes">Yes - Multiple languages needed</option>
            </select>
          </div>
          {data.multilingualSupport === 'yes' && (
            <div className="form-group">
              <label htmlFor="languages">Which Languages? *</label>
              <input
                id="languages"
                type="text"
                placeholder="e.g., English, Spanish, French, Mandarin"
                value={data.languages || ''}
                onChange={(e) => onChange('languages', e.target.value)}
              />
            </div>
          )}
        </div>

        {/* Row 6: Blog & Content Marketing */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="blogging">Blog/News Section Needed?</label>
            <select
              id="blogging"
              value={data.blogging || ''}
              onChange={(e) => onChange('blogging', e.target.value)}
            >
              <option value="">Select option</option>
              <option value="yes_dedicated">Yes - Dedicated blog section</option>
              <option value="yes_simple">Yes - Simple news/updates</option>
              <option value="no">No - Not needed</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="analyticsTracking">Analytics & Tracking</label>
            <select
              id="analyticsTracking"
              value={data.analyticsTracking || ''}
              onChange={(e) => onChange('analyticsTracking', e.target.value)}
            >
              <option value="">Select level</option>
              <option value="basic">Basic - Google Analytics</option>
              <option value="advanced">Advanced - Multiple tools tracking</option>
              <option value="conversion">Conversion tracking & goals</option>
              <option value="all">All of the above</option>
            </select>
          </div>
        </div>
      </div>

      <div className="section-footer">
        <p className="helper-text">* Required fields</p>
      </div>
    </div>
  );
};

export default ContentAndSEOSection;
