import { Router } from 'express';
import { body, param } from 'express-validator';
import { asyncHandler } from '@/middleware/errorHandler';
import { getUsers, getUser, updateUser, deleteUser } from '@/controllers/userController';
import { validateRequest, protect } from '@/middleware';

const router = Router();

// Get all users (protected)
router.get('/', protect, asyncHandler(getUsers));

// Get single user (protected)
router.get('/:id', [
  param('id').isMongoId().withMessage('Invalid user ID'),
  validateRequest
], protect, asyncHandler(getUser));

// Update user (protected)
router.put('/:id', [
  param('id').isMongoId().withMessage('Invalid user ID'),
  body('firstName').optional().notEmpty().withMessage('First name cannot be empty'),
  body('lastName').optional().notEmpty().withMessage('Last name cannot be empty'),
  body('email').optional().isEmail().withMessage('Please provide a valid email'),
  validateRequest
], protect, asyncHandler(updateUser));

// Delete user (protected)
router.delete('/:id', [
  param('id').isMongoId().withMessage('Invalid user ID'),
  validateRequest
], protect, asyncHandler(deleteUser));

export { router as userRoutes };
