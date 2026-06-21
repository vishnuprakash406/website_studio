import pool from '../config/database';
import { v4 as uuidv4 } from 'uuid';

export class RequirementsFormService {
  // Create a new form
  static async createForm(userId: string, title: string, description?: string) {
    const client = await pool.connect();
    try {
      const formId = uuidv4();
      const initialFormData = {
        businessInfo: {},
        marketAnalysis: {},
        projectInfo: {},
        features: [],
        techPreferences: {},
        design: {},
        contentAndSEO: {},
        budget: {},
        complianceAndSecurity: {},
      };

      await client.query(
        `INSERT INTO requirements_forms (id, userId, title, description, formData) VALUES ($1, $2, $3, $4, $5)`,
        [formId, userId, title, description || '', JSON.stringify(initialFormData)]
      );

      // Initialize form sections with 0% completion
      const sections = [
        'businessInfo',
        'marketAnalysis',
        'projectInfo',
        'features',
        'techPreferences',
        'design',
        'contentAndSEO',
        'budget',
        'complianceAndSecurity',
      ];

      for (const section of sections) {
        await client.query(
          `INSERT INTO form_sections (id, formId, sectionName, isComplete, completionPercentage) VALUES ($1, $2, $3, $4, $5)`,
          [uuidv4(), formId, section, false, 0]
        );
      }

      return { id: formId, userId, title, description };
    } finally {
      client.release();
    }
  }

  // Get form by ID
  static async getFormById(formId: string) {
    const client = await pool.connect();
    try {
      const result = await client.query(
        `SELECT * FROM requirements_forms WHERE id = $1`,
        [formId]
      );

      if (result.rows.length > 0) {
        const form = result.rows[0];
        form.formdata = typeof form.formdata === 'string' ? JSON.parse(form.formdata) : form.formdata;
        return form;
      }
      return null;
    } finally {
      client.release();
    }
  }

  // Update form data
  static async updateForm(formId: string, formData: any) {
    const client = await pool.connect();
    try {
      const form = await this.getFormById(formId);
      if (!form) throw new Error('Form not found');

      const updatedData = { ...form.formdata, ...formData };

      await client.query(
        `UPDATE requirements_forms SET formdata = $1, updatedAt = CURRENT_TIMESTAMP WHERE id = $2`,
        [JSON.stringify(updatedData), formId]
      );

      // Update completion percentage
      await this.updateFormProgress(formId);

      return { ...form, formdata: updatedData };
    } finally {
      client.release();
    }
  }

  // Update form status
  static async updateFormStatus(formId: string, status: string) {
    const client = await pool.connect();
    try {
      const submittedAt = status === 'submitted' ? new Date() : null;
      await client.query(
        `UPDATE requirements_forms SET status = $1, submittedAt = $2 WHERE id = $3`,
        [status, submittedAt, formId]
      );
      return { id: formId, status };
    } finally {
      client.release();
    }
  }

  // Get all forms for a user
  static async getUserForms(userId: string) {
    const client = await pool.connect();
    try {
      const result = await client.query(
        `SELECT id, title, description, status, completionPercentage, createdAt, updatedAt, submittedAt 
         FROM requirements_forms WHERE userId = $1 ORDER BY updatedAt DESC`,
        [userId]
      );
      return result.rows;
    } finally {
      client.release();
    }
  }

  // Delete form
  static async deleteForm(formId: string) {
    const client = await pool.connect();
    try {
      await client.query(`DELETE FROM requirements_forms WHERE id = $1`, [formId]);
      return { id: formId };
    } finally {
      client.release();
    }
  }

  // Update form progress
  static async updateFormProgress(formId: string) {
    const client = await pool.connect();
    try {
      const result = await client.query(
        `SELECT completionPercentage FROM form_sections WHERE formId = $1`,
        [formId]
      );

      if (result.rows.length === 0) return;

      const avgCompletion = Math.round(
        result.rows.reduce((sum: number, s: any) => sum + (s.completionpercentage || 0), 0) / result.rows.length
      );

      await client.query(
        `UPDATE requirements_forms SET completionPercentage = $1 WHERE id = $2`,
        [avgCompletion, formId]
      );
    } finally {
      client.release();
    }
  }

  // Update section completion
  static async updateSectionProgress(formId: string, sectionName: string, completionPercentage: number) {
    const client = await pool.connect();
    try {
      await client.query(
        `UPDATE form_sections SET completionPercentage = $1, isComplete = $2 WHERE formId = $3 AND sectionName = $4`,
        [completionPercentage, completionPercentage === 100 ? true : false, formId, sectionName]
      );

      // Recalculate overall form progress
      await this.updateFormProgress(formId);
    } finally {
      client.release();
    }
  }

  private mapBudgetResources(data: any) {
    return {
      id: data.id,
      formId: data.form_id,
      totalBudget: data.total_budget,
      budgetCurrency: data.budget_currency,
      budgetBreakdown: data.budget_breakdown,
      teamSize: data.team_size,
      requiredSkills: data.required_skills,
      existingResources: data.existing_resources,
      budgetContingency: data.budget_contingency,
    };
  }
}
