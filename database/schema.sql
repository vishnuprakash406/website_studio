-- MySQL Database Schema for Website Requirements Analysis Form

CREATE DATABASE IF NOT EXISTS website_studio;
USE website_studio;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX (email)
);

-- Requirements Analysis Forms
CREATE TABLE IF NOT EXISTS requirements_forms (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status ENUM('draft', 'submitted', 'in-review', 'approved', 'rejected') DEFAULT 'draft',
  progress INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX (user_id),
  INDEX (status)
);

-- Project Information Section
CREATE TABLE IF NOT EXISTS project_info (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL UNIQUE,
  project_name VARCHAR(255),
  project_goal TEXT,
  target_audience TEXT,
  budget VARCHAR(100),
  timeline VARCHAR(100),
  primary_objective TEXT,
  FOREIGN KEY (form_id) REFERENCES requirements_forms(id) ON DELETE CASCADE
);

-- Website Features Requirements
CREATE TABLE IF NOT EXISTS website_features (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL,
  feature_name VARCHAR(255) NOT NULL,
  description TEXT,
  priority ENUM('high', 'medium', 'low') DEFAULT 'medium',
  category VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (form_id) REFERENCES requirements_forms(id) ON DELETE CASCADE,
  INDEX (form_id),
  INDEX (priority)
);

-- Technology Preferences
CREATE TABLE IF NOT EXISTS tech_preferences (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL UNIQUE,
  frontend_framework VARCHAR(100),
  backend_framework VARCHAR(100),
  database_type VARCHAR(100),
  hosting_platform VARCHAR(100),
  ssl_required BOOLEAN DEFAULT TRUE,
  performance_requirements TEXT,
  scalability_needs TEXT,
  FOREIGN KEY (form_id) REFERENCES requirements_forms(id) ON DELETE CASCADE
);

-- Design & UX Requirements
CREATE TABLE IF NOT EXISTS design_requirements (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL UNIQUE,
  design_style VARCHAR(100),
  color_preferences TEXT,
  brand_guidelines_url VARCHAR(500),
  logo_needed BOOLEAN,
  responsive_design BOOLEAN DEFAULT TRUE,
  accessibility_requirements TEXT,
  preferred_fonts TEXT,
  FOREIGN KEY (form_id) REFERENCES requirements_forms(id) ON DELETE CASCADE
);

-- Functional Requirements
CREATE TABLE IF NOT EXISTS functional_requirements (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL,
  requirement_name VARCHAR(255) NOT NULL,
  description TEXT,
  acceptance_criteria TEXT,
  estimated_effort VARCHAR(50),
  `order` INT DEFAULT 0,
  FOREIGN KEY (form_id) REFERENCES requirements_forms(id) ON DELETE CASCADE,
  INDEX (form_id)
);

-- Non-Functional Requirements
CREATE TABLE IF NOT EXISTS non_functional_requirements (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL UNIQUE,
  performance_metrics TEXT,
  security_requirements TEXT,
  compliance_needs TEXT,
  backup_requirements TEXT,
  disaster_recovery_plan TEXT,
  monitoring_requirements TEXT,
  FOREIGN KEY (form_id) REFERENCES requirements_forms(id) ON DELETE CASCADE
);

-- Content Management Requirements
CREATE TABLE IF NOT EXISTS content_requirements (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL UNIQUE,
  cms_needed BOOLEAN DEFAULT FALSE,
  cms_type VARCHAR(100),
  content_types TEXT,
  seo_optimization BOOLEAN DEFAULT TRUE,
  multilingual_support BOOLEAN DEFAULT FALSE,
  languages TEXT,
  content_migration BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (form_id) REFERENCES requirements_forms(id) ON DELETE CASCADE
);

-- Integration Requirements
CREATE TABLE IF NOT EXISTS integration_requirements (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL,
  integration_name VARCHAR(255) NOT NULL,
  service_type VARCHAR(100),
  description TEXT,
  api_documentation_url VARCHAR(500),
  FOREIGN KEY (form_id) REFERENCES requirements_forms(id) ON DELETE CASCADE,
  INDEX (form_id)
);

-- Timeline & Milestones
CREATE TABLE IF NOT EXISTS milestones (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL,
  milestone_name VARCHAR(255) NOT NULL,
  description TEXT,
  target_date DATE,
  deliverables TEXT,
  `order` INT DEFAULT 0,
  FOREIGN KEY (form_id) REFERENCES requirements_forms(id) ON DELETE CASCADE,
  INDEX (form_id)
);

-- Budget & Resources
CREATE TABLE IF NOT EXISTS budget_resources (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL UNIQUE,
  total_budget DECIMAL(12, 2),
  budget_currency VARCHAR(10) DEFAULT 'USD',
  budget_breakdown TEXT,
  team_size INT,
  required_skills TEXT,
  existing_resources TEXT,
  budget_contingency INT DEFAULT 10,
  FOREIGN KEY (form_id) REFERENCES requirements_forms(id) ON DELETE CASCADE
);

-- Comments & Notes
CREATE TABLE IF NOT EXISTS form_comments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL,
  user_id INT NOT NULL,
  comment TEXT NOT NULL,
  section VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (form_id) REFERENCES requirements_forms(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX (form_id),
  INDEX (user_id)
);

-- Attachments & Files
CREATE TABLE IF NOT EXISTS form_attachments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(500),
  file_type VARCHAR(50),
  file_size INT,
  uploaded_by INT,
  section VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (form_id) REFERENCES requirements_forms(id) ON DELETE CASCADE,
  FOREIGN KEY (uploaded_by) REFERENCES users(id),
  INDEX (form_id)
);

-- Revisions & History
CREATE TABLE IF NOT EXISTS form_revisions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  form_id INT NOT NULL,
  revision_number INT,
  changed_by INT,
  changes TEXT,
  revision_notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (form_id) REFERENCES requirements_forms(id) ON DELETE CASCADE,
  FOREIGN KEY (changed_by) REFERENCES users(id),
  INDEX (form_id),
  INDEX (revision_number)
);

-- Create indexes for better query performance
CREATE INDEX idx_form_created ON requirements_forms(created_at);
CREATE INDEX idx_form_user_status ON requirements_forms(user_id, status);
CREATE INDEX idx_features_form_priority ON website_features(form_id, priority);
