// Types for Requirements Analysis Form

export interface User {
  id: number;
  email: string;
  name: string;
  company?: string;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type FormStatus = 'draft' | 'submitted' | 'in-review' | 'approved' | 'rejected';
export type Priority = 'high' | 'medium' | 'low';

export interface RequirementsForm {
  id: number;
  userId: number;
  title: string;
  description?: string;
  status: FormStatus;
  progress: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectInfo {
  id: number;
  formId: number;
  projectName?: string;
  projectGoal?: string;
  targetAudience?: string;
  budget?: string;
  timeline?: string;
  primaryObjective?: string;
}

export interface WebsiteFeature {
  id: number;
  formId: number;
  featureName: string;
  description?: string;
  priority: Priority;
  category?: string;
  createdAt: Date;
}

export interface TechPreferences {
  id: number;
  formId: number;
  frontendFramework?: string;
  backendFramework?: string;
  databaseType?: string;
  hostingPlatform?: string;
  sslRequired: boolean;
  performanceRequirements?: string;
  scalabilityNeeds?: string;
}

export interface DesignRequirements {
  id: number;
  formId: number;
  designStyle?: string;
  colorPreferences?: string;
  brandGuidelinesUrl?: string;
  logoNeeded: boolean;
  responsiveDesign: boolean;
  accessibilityRequirements?: string;
  preferredFonts?: string;
}

export interface FunctionalRequirement {
  id: number;
  formId: number;
  requirementName: string;
  description?: string;
  acceptanceCriteria?: string;
  estimatedEffort?: string;
  order: number;
}

export interface NonFunctionalRequirements {
  id: number;
  formId: number;
  performanceMetrics?: string;
  securityRequirements?: string;
  complianceNeeds?: string;
  backupRequirements?: string;
  disasterRecoveryPlan?: string;
  monitoringRequirements?: string;
}

export interface ContentRequirements {
  id: number;
  formId: number;
  cmsNeeded: boolean;
  cmsType?: string;
  contentTypes?: string;
  seoOptimization: boolean;
  multilingualSupport: boolean;
  languages?: string;
  contentMigration: boolean;
}

export interface IntegrationRequirement {
  id: number;
  formId: number;
  integrationName: string;
  serviceType?: string;
  description?: string;
  apiDocumentationUrl?: string;
}

export interface Milestone {
  id: number;
  formId: number;
  milestoneName: string;
  description?: string;
  targetDate?: Date;
  deliverables?: string;
  order: number;
}

export interface BudgetResources {
  id: number;
  formId: number;
  totalBudget?: number;
  budgetCurrency: string;
  budgetBreakdown?: string;
  teamSize?: number;
  requiredSkills?: string;
  existingResources?: string;
  budgetContingency: number;
}

export interface BusinessInfo {
  id?: number;
  formId?: number;
  businessName?: string;
  businessTagline?: string;
  businessDescription?: string;
  businessKeywords?: string;
  industry?: string;
  businessType?: string;
  existingWebsite?: string;
  businessEmail?: string;
  businessPhone?: string;
  businessAddress?: string;
  yearsInBusiness?: string;
  employeeCount?: string;
}

export interface MarketAnalysis {
  id?: number;
  formId?: number;
  targetAudience?: string;
  targetMarket?: string;
  targetGeography?: string;
  competitors?: string;
  uniqueSellingPoint?: string;
  marketSize?: string;
  marketGrowth?: string;
  primaryGoal?: string;
  secondaryGoals?: string;
}

export interface ContentAndSEO {
  id?: number;
  formId?: number;
  contentNeeds?: string;
  seoKeywords?: string;
  currentRankings?: string;
  cmsRequired?: string;
  contentMigration?: string;
  multilingualSupport?: string;
  languages?: string;
  blogging?: string;
  frequencyUpdates?: string;
  analyticsTracking?: string;
}

export interface ComplianceAndSecurity {
  id?: number;
  formId?: number;
  securityRequirements?: string;
  sslCertificate?: string;
  dataPrivacy?: string;
  complianceRequirements?: string;
  backupRequirements?: string;
  backupFrequency?: string;
  disasterRecovery?: string;
  additionalRequirements?: string;
  supportNeeds?: string;
  maintenancePreference?: string;
}

export interface FormComment {
  id: number;
  formId: number;
  userId: number;
  comment: string;
  section?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FormAttachment {
  id: number;
  formId: number;
  fileName: string;
  filePath?: string;
  fileType?: string;
  fileSize?: number;
  uploadedBy?: number;
  section?: string;
  createdAt: Date;
}

export interface FormRevision {
  id: number;
  formId: number;
  revisionNumber: number;
  changedBy?: number;
  changes?: string;
  revisionNotes?: string;
  createdAt: Date;
}

// Complete Form DTO (combining all sections)
export interface RequirementsFormData {
  form: RequirementsForm;
  businessInfo?: BusinessInfo;
  marketAnalysis?: MarketAnalysis;
  projectInfo?: ProjectInfo;
  techPreferences?: TechPreferences;
  designRequirements?: DesignRequirements;
  features?: WebsiteFeature[];
  functionalRequirements?: FunctionalRequirement[];
  nonFunctionalRequirements?: NonFunctionalRequirements;
  contentAndSEO?: ContentAndSEO;
  contentRequirements?: ContentRequirements;
  integrations?: IntegrationRequirement[];
  milestones?: Milestone[];
  budget?: BudgetResources;
  complianceAndSecurity?: ComplianceAndSecurity;
}

// API Request/Response Types
export interface CreateFormRequest {
  title: string;
  description?: string;
}

export interface UpdateFormRequest {
  title?: string;
  description?: string;
  status?: FormStatus;
  progress?: number;
}

export interface FormSectionUpdate {
  formId: number;
  section: string;
  data: Record<string, any>;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
