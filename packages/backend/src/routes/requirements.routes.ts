import { Router, Request, Response } from 'express';
import { RequirementsFormService } from '../services/requirementsService';
import { ApiResponse } from '@website-studio/shared';

const router = Router();
let formService: RequirementsFormService;

// Initialize service
export const initializeRequirementsRouter = (service: RequirementsFormService) => {
  formService = service;
  return router;
};

// Middleware to authenticate (basic example)
const authenticate = (req: Request, res: Response, next: any) => {
  const userId = req.headers['x-user-id'] as string;
  if (!userId) {
    return res.status(401).json({ success: false, error: 'Unauthorized' });
  }
  (req as any).userId = parseInt(userId);
  next();
};

// CREATE - New requirements form
router.post('/forms', authenticate, async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body;
    const userId = (req as any).userId;

    if (!title) {
      return res.status(400).json({
        success: false,
        error: 'Title is required',
      } as ApiResponse<any>);
    }

    const formId = await formService.createForm(userId, title, description);
    const formData = await formService.getForm(formId);

    res.status(201).json({
      success: true,
      data: formData,
      message: 'Form created successfully',
    } as ApiResponse<any>);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    } as ApiResponse<any>);
  }
});

// READ - Get all forms for user
router.get('/forms', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const forms = await formService.getUserForms(userId);

    res.json({
      success: true,
      data: forms,
    } as ApiResponse<any>);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    } as ApiResponse<any>);
  }
});

// READ - Get specific form
router.get('/forms/:formId', authenticate, async (req: Request, res: Response) => {
  try {
    const { formId } = req.params;
    const form = await formService.getForm(parseInt(formId));

    if (!form) {
      return res.status(404).json({
        success: false,
        error: 'Form not found',
      } as ApiResponse<any>);
    }

    res.json({
      success: true,
      data: form,
    } as ApiResponse<any>);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    } as ApiResponse<any>);
  }
});

// UPDATE - Form metadata
router.patch('/forms/:formId', authenticate, async (req: Request, res: Response) => {
  try {
    const { formId } = req.params;
    const updates = req.body;

    await formService.updateForm(parseInt(formId), updates);
    const updated = await formService.getForm(parseInt(formId));

    res.json({
      success: true,
      data: updated,
      message: 'Form updated successfully',
    } as ApiResponse<any>);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    } as ApiResponse<any>);
  }
});

// UPDATE - Project Info
router.put('/forms/:formId/project-info', authenticate, async (req: Request, res: Response) => {
  try {
    const { formId } = req.params;
    await formService.updateProjectInfo(parseInt(formId), req.body);
    const form = await formService.getForm(parseInt(formId));

    res.json({
      success: true,
      data: form?.projectInfo,
      message: 'Project info updated',
    } as ApiResponse<any>);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    } as ApiResponse<any>);
  }
});

// CREATE - Add feature
router.post('/forms/:formId/features', authenticate, async (req: Request, res: Response) => {
  try {
    const { formId } = req.params;
    const featureId = await formService.addFeature(parseInt(formId), req.body);
    const form = await formService.getForm(parseInt(formId));

    res.status(201).json({
      success: true,
      data: form?.features?.find(f => f.id === featureId),
      message: 'Feature added',
    } as ApiResponse<any>);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    } as ApiResponse<any>);
  }
});

// UPDATE - Feature
router.patch('/forms/:formId/features/:featureId', authenticate, async (req: Request, res: Response) => {
  try {
    const { featureId } = req.params;
    await formService.updateFeature(parseInt(featureId), req.body);

    res.json({
      success: true,
      message: 'Feature updated',
    } as ApiResponse<any>);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    } as ApiResponse<any>);
  }
});

// DELETE - Feature
router.delete('/forms/:formId/features/:featureId', authenticate, async (req: Request, res: Response) => {
  try {
    const { featureId } = req.params;
    await formService.deleteFeature(parseInt(featureId));

    res.json({
      success: true,
      message: 'Feature deleted',
    } as ApiResponse<any>);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    } as ApiResponse<any>);
  }
});

// DELETE - Form
router.delete('/forms/:formId', authenticate, async (req: Request, res: Response) => {
  try {
    const { formId } = req.params;
    await formService.deleteForm(parseInt(formId));

    res.json({
      success: true,
      message: 'Form deleted',
    } as ApiResponse<any>);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    } as ApiResponse<any>);
  }
});

export default router;
