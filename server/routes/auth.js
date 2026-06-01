import express from 'express';
import { body } from 'express-validator';
import * as authController from '../controllers/authController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Validation middleware
const loginValidation = [
  body('username').trim().notEmpty().withMessage('Username is required'),
  body('password').notEmpty().withMessage('Password is required')
];

const changePasswordValidation = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters')
];

router.post('/login', loginValidation, authController.login);
router.post('/logout', authController.logout);
router.get('/me', verifyToken, authController.getCurrentAdmin);
router.post('/change-password', verifyToken, changePasswordValidation, authController.changePassword);

export default router;
