import { Router } from 'express';
import { body, param, query } from 'express-validator';
import { asyncHandler } from '@/middleware/errorHandler';
import { createData, getData, updateData, deleteData } from '@/controllers/dataController';
import { validateRequest, protect } from '@/middleware';

const router = Router();

// Create data (protected)
router.post('/', [
  body('title').notEmpty().withMessage('Title is required'),
  body('content').optional(),
  body('category').notEmpty().withMessage('Category is required'),
  validateRequest
], protect, asyncHandler(createData));

// Get all data (protected)
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  validateRequest
], protect, asyncHandler(getData));

// Get single data (protected)
router.get('/:id', [
  param('id').isMongoId().withMessage('Invalid data ID'),
  validateRequest
], protect, asyncHandler(getData));

// Update data (protected)
router.put('/:id', [
  param('id').isMongoId().withMessage('Invalid data ID'),
  body('title').optional().notEmpty().withMessage('Title cannot be empty'),
  body('content').optional(),
  body('category').optional().notEmpty().withMessage('Category cannot be empty'),
  validateRequest
], protect, asyncHandler(updateData));

// Delete data (protected)
router.delete('/:id', [
  param('id').isMongoId().withMessage('Invalid data ID'),
  validateRequest
], protect, asyncHandler(deleteData));

export { router as dataRoutes };
