import { Router } from 'express';
import { body } from 'express-validator';
import { asyncHandler } from '@/middleware/errorHandler';
import { registerUser, loginUser, logoutUser, refreshToken } from '@/controllers/authController';
import { validateRequest } from '@/middleware/validateRequest';

const router = Router();

// Register user
router.post('/register', [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  validateRequest
], asyncHandler(registerUser));

// Login user
router.post('/login', [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
  validateRequest
], asyncHandler(loginUser));

// Logout user
router.post('/logout', asyncHandler(logoutUser));

// Refresh token
router.post('/refresh', asyncHandler(refreshToken));

export { router as authRoutes };
