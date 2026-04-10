import { Router } from 'express';
import { body } from 'express-validator';
import { asyncHandler } from '@/middleware/errorHandler';
import {
  generateResponse,
  analyzeCode,
  generateDocumentation,
  getProjectInsights,
  assistWithProblem,
  testConnection
} from '@/controllers/gmiController';
import { validateRequest, protect } from '@/middleware';

const router = Router();

// Test GMI connection (public)
router.get('/test', asyncHandler(testConnection));

// Generate AI response (protected)
router.post('/generate', [
  body('prompt').notEmpty().withMessage('Prompt is required'),
  body('context').optional().isString(),
  validateRequest
], protect, asyncHandler(generateResponse));

// Analyze code (protected)
router.post('/analyze-code', [
  body('code').notEmpty().withMessage('Code is required'),
  body('language').notEmpty().withMessage('Language is required'),
  validateRequest
], protect, asyncHandler(analyzeCode));

// Generate documentation (protected)
router.post('/generate-docs', [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('code').optional().isString(),
  validateRequest
], protect, asyncHandler(generateDocumentation));

// Get project insights (protected)
router.post('/insights', [
  body('technologies').isArray().withMessage('Technologies must be an array'),
  body('features').isArray().withMessage('Features must be an array'),
  body('challenges').optional().isArray(),
  validateRequest
], protect, asyncHandler(getProjectInsights));

// Assist with problem (protected)
router.post('/assist', [
  body('problem').notEmpty().withMessage('Problem description is required'),
  body('context').optional().isString(),
  validateRequest
], protect, asyncHandler(assistWithProblem));

export { router as gmiRoutes };
