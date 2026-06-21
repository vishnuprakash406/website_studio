import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { authMiddleware, AuthRequest, generateToken } from '../middleware/auth';
import { uploadSingleFile } from '../middleware/upload';
import { RequirementsFormService } from '../services/requirementsService';
import bcrypt from 'bcryptjs';
import pool from '../config/database';

const router = Router();

// ==================== USER AUTHENTICATION ====================

// Register user
router.post('/auth/register', async (req: Request, res: Response) => {
  try {
    const { email, password, firstName, lastName, company } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const client = await pool.connect();
    try {
      // Check if user exists
      const existing = await client.query('SELECT id FROM users WHERE email = $1', [email]);
      if (existing.rows.length > 0) {
        return res.status(409).json({ error: 'User already exists' });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);
      const userId = uuidv4();

      // Create user
      await client.query(
        `INSERT INTO users (id, email, password, firstName, lastName, company) VALUES ($1, $2, $3, $4, $5, $6)`,
        [userId, email, hashedPassword, firstName || '', lastName || '', company || '']
      );

      const token = generateToken(userId, email);
      res.status(201).json({
        message: 'User registered successfully',
        userId,
        email,
        token,
      });
    } finally {
      client.release();
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Login user
router.post('/auth/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const client = await pool.connect();
    try {
      const result = await client.query('SELECT * FROM users WHERE email = $1', [email]);

      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const user = result.rows[0];
      const validPassword = await bcrypt.compare(password, user.password);

      if (!validPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = generateToken(user.id, user.email);
      res.json({
        message: 'Login successful',
        userId: user.id,
        email: user.email,
        token,
      });
    } finally {
      client.release();
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== REQUIREMENTS FORMS ====================

// Create new form
router.post('/requirements/forms', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { title, description } = req.body;
    const userId = req.userId || req.headers['x-user-id'] as string;

    if (!title) {
      return res.status(400).json({ error: 'Title required' });
    }

    const form = await RequirementsFormService.createForm(userId, title, description);
    res.status(201).json(form);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get form by ID
router.get('/requirements/forms/:formId', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { formId } = req.params;
    const form = await RequirementsFormService.getFormById(formId);

    if (!form) {
      return res.status(404).json({ error: 'Form not found' });
    }

    res.json(form);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get all forms for user
router.get('/requirements/forms', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId || req.headers['x-user-id'] as string;
    const forms = await RequirementsFormService.getUserForms(userId);
    res.json(forms);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update form
router.patch('/requirements/forms/:formId', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { formId } = req.params;
    const formData = req.body;

    const form = await RequirementsFormService.updateForm(formId, formData);
    res.json(form);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update form status
router.patch('/requirements/forms/:formId/status', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { formId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status required' });
    }

    const result = await RequirementsFormService.updateFormStatus(formId, status);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update specific form section
router.patch('/requirements/forms/:formId/section/:sectionName', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { formId, sectionName } = req.params;
    const { completionPercentage } = req.body;

    if (completionPercentage === undefined) {
      return res.status(400).json({ error: 'Completion percentage required' });
    }

    await RequirementsFormService.updateSectionProgress(formId, sectionName, completionPercentage);
    res.json({ message: 'Section updated' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Delete form
router.delete('/requirements/forms/:formId', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { formId } = req.params;
    await RequirementsFormService.deleteForm(formId);
    res.json({ message: 'Form deleted' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== FILE UPLOADS ====================

// Upload file to form
router.post('/requirements/forms/:formId/files', authMiddleware, uploadSingleFile, async (req: AuthRequest, res: Response) => {
  try {
    const { formId } = req.params;
    const userId = req.userId || req.headers['x-user-id'] as string;

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const client = await pool.connect();
    try {
      const fileId = uuidv4();
      await client.query(
        `INSERT INTO file_uploads (id, formId, fileName, fileSize, fileType, filePath, uploadedBy) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          fileId,
          formId,
          req.file.originalname,
          req.file.size,
          req.file.mimetype,
          req.file.path,
          userId,
        ]
      );

      res.status(201).json({
        id: fileId,
        fileName: req.file.originalname,
        fileSize: req.file.size,
        fileType: req.file.mimetype,
        uploadedAt: new Date(),
      });
    } finally {
      client.release();
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get files for form
router.get('/requirements/forms/:formId/files', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { formId } = req.params;

    const client = await pool.connect();
    try {
      const result = await client.query(
        `SELECT id, fileName, fileSize, fileType, uploadedAt FROM file_uploads WHERE formId = $1 ORDER BY uploadedAt DESC`,
        [formId]
      );

      res.json(result.rows);
    } finally {
      client.release();
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Delete file
router.delete('/requirements/forms/:formId/files/:fileId', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { fileId } = req.params;

    const client = await pool.connect();
    try {
      await client.query(`DELETE FROM file_uploads WHERE id = $1`, [fileId]);
      res.json({ message: 'File deleted' });
    } finally {
      client.release();
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== COMMENTS ====================

// Add comment to form
router.post('/requirements/forms/:formId/comments', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { formId } = req.params;
    const { comment } = req.body;
    const userId = req.userId || req.headers['x-user-id'] as string;

    if (!comment) {
      return res.status(400).json({ error: 'Comment required' });
    }

    const client = await pool.connect();
    try {
      const commentId = uuidv4();
      await client.query(
        `INSERT INTO form_comments (id, formId, userId, comment) VALUES ($1, $2, $3, $4)`,
        [commentId, formId, userId, comment]
      );

      res.status(201).json({
        id: commentId,
        formId,
        userId,
        comment,
        createdAt: new Date(),
      });
    } finally {
      client.release();
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get comments for form
router.get('/requirements/forms/:formId/comments', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { formId } = req.params;

    const client = await pool.connect();
    try {
      const result = await client.query(
        `SELECT fc.id, fc.comment, fc.createdAt, u.email FROM form_comments fc 
         JOIN users u ON fc.userId = u.id 
         WHERE fc.formId = $1 ORDER BY fc.createdAt DESC`,
        [formId]
      );

      res.json(result.rows);
    } finally {
      client.release();
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== HEALTH CHECK ====================

router.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

export default router;
