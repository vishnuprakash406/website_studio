import React from 'react';

interface MarketAnalysisData {
  targetAudience: string;
  targetMarket: string;
  targetGeography: string;
  competitors: string;
  uniqueSellingPoint: string;
  marketSize: string;
  marketGrowth: string;
  primaryGoal: string;
  secondaryGoals: string;
}

interface MarketAnalysisSectionProps {
  data: MarketAnalysisData;
  onChange: (field: keyof MarketAnalysisData, value: string) => void;
}

const MarketAnalysisSection: React.FC<MarketAnalysisSectionProps> = ({ data, onChange }) => {
  return (
    <div className="form-section market-analysis-section">
      <div className="section-header">
        <h2>🎯 Market Analysis & Goals</h2>
        <p className="section-description">Help us understand your market and business objectives</p>
      </div>

      <div className="section-content">
        {/* Row 1: Target Audience */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="targetAudience">Target Audience *</label>
            <textarea
              id="targetAudience"
              placeholder="Describe your ideal customer. Include age groups, professions, interests, pain points, etc. E.g., 'Professional women aged 25-45 interested in sustainable fashion, working in tech and corporate sectors'"
              value={data.targetAudience || ''}
              onChange={(e) => onChange('targetAudience', e.target.value)}
              rows={4}
              required
            ></textarea>
          </div>
        </div>

        {/* Row 2: Target Market & Geography */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="targetMarket">Target Market *</label>
            <textarea
              id="targetMarket"
              placeholder="E.g., 'Small to mid-sized businesses in the tech industry', 'Individual consumers interested in premium products'"
              value={data.targetMarket || ''}
              onChange={(e) => onChange('targetMarket', e.target.value)}
              rows={3}
              required
            ></textarea>
          </div>
          <div className="form-group">
            <label htmlFor="targetGeography">Geographic Location</label>
            <input
              id="targetGeography"
              type="text"
              placeholder="e.g., North America, Europe, Specific countries"
              value={data.targetGeography || ''}
              onChange={(e) => onChange('targetGeography', e.target.value)}
            />
          </div>
        </div>

        {/* Row 3: Competitors */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="competitors">Main Competitors</label>
            <textarea
              id="competitors"
              placeholder="List your main competitors and what they do well or poorly. E.g., 'Competitor A offers good pricing but poor UI. Competitor B has excellent design but limited features.'"
              value={data.competitors || ''}
              onChange={(e) => onChange('competitors', e.target.value)}
              rows={4}
            ></textarea>
          </div>
        </div>

        {/* Row 4: Unique Selling Point */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="uniqueSellingPoint">Unique Selling Point (USP) *</label>
            <textarea
              id="uniqueSellingPoint"
              placeholder="What makes you different from competitors? What unique value do you offer? E.g., 'We provide the most affordable solution with 24/7 customer support'"
              value={data.uniqueSellingPoint || ''}
              onChange={(e) => onChange('uniqueSellingPoint', e.target.value)}
              rows={4}
              required
            ></textarea>
          </div>
        </div>

        {/* Row 5: Market Size & Growth */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="marketSize">Estimated Market Size</label>
            <select
              id="marketSize"
              value={data.marketSize || ''}
              onChange={(e) => onChange('marketSize', e.target.value)}
            >
              <option value="">Select market size</option>
              <option value="niche">Niche ($0-10M annually)</option>
              <option value="small">Small ($10M-50M annually)</option>
              <option value="medium">Medium ($50M-500M annually)</option>
              <option value="large">Large ($500M+ annually)</option>
              <option value="unsure">Not sure</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="marketGrowth">Projected Market Growth</label>
            <select
              id="marketGrowth"
              value={data.marketGrowth || ''}
              onChange={(e) => onChange('marketGrowth', e.target.value)}
            >
              <option value="">Select growth rate</option>
              <option value="declining">Declining</option>
              <option value="stable">Stable</option>
              <option value="growing_5_10">Growing 5-10% annually</option>
              <option value="growing_10_20">Growing 10-20% annually</option>
              <option value="growing_20_plus">Growing 20%+ annually</option>
              <option value="unknown">Unknown</option>
            </select>
          </div>
        </div>

        {/* Row 6: Primary Goal */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="primaryGoal">Primary Business Goal for this Website *</label>
            <select
              id="primaryGoal"
              value={data.primaryGoal || ''}
              onChange={(e) => onChange('primaryGoal', e.target.value)}
              required
            >
              <option value="">Select primary goal</option>
              <option value="lead_generation">Lead Generation</option>
              <option value="sales">E-commerce Sales</option>
              <option value="brand_awareness">Brand Awareness & Marketing</option>
              <option value="customer_service">Customer Service & Support</option>
              <option value="community">Community Building</option>
              <option value="app_promotion">App/Software Promotion</option>
              <option value="information">Information Hub</option>
              <option value="appointment">Appointment Booking</option>
              <option value="subscription">Subscription Management</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        {/* Row 7: Secondary Goals */}
        <div className="form-row full-width">
          <div className="form-group">
            <label htmlFor="secondaryGoals">Secondary Goals</label>
            <textarea
              id="secondaryGoals"
              placeholder="List other objectives, e.g., 'SEO rankings, customer engagement, brand credibility'"
              value={data.secondaryGoals || ''}
              onChange={(e) => onChange('secondaryGoals', e.target.value)}
              rows={3}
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

export default MarketAnalysisSection;
