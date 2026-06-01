import express from 'express';
import { body } from 'express-validator';
import * as contactController from '../controllers/contactController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Validation middleware
const contactValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').trim().notEmpty().withMessage('Phone is required').isLength({ max: 20 }),
  body('subject').trim().notEmpty().withMessage('Subject is required').isLength({ max: 150 }),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ max: 1000 })
];

// Public route
router.post('/', contactValidation, contactController.createContact);

// Protected routes
router.get('/', verifyToken, contactController.getAllContacts);
router.patch('/:id/read', verifyToken, contactController.markAsRead);
router.delete('/:id', verifyToken, contactController.deleteContact);

export default router;
