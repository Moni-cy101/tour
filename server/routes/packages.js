import express from 'express';
import { body } from 'express-validator';
import * as packageController from '../controllers/packageController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Validation middleware
const packageValidation = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 150 }),
  body('category').isIn(['flight', 'national-tour', 'group-tour', 'family-tour', 'business-tour', 'visa', 'service']),
  body('destination').trim().notEmpty().withMessage('Destination is required').isLength({ max: 100 }),
  body('duration').trim().notEmpty().withMessage('Duration is required').isLength({ max: 50 }),
  body('priceFrom').isFloat({ min: 0 }).withMessage('Valid price is required'),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 1000 }),
  body('highlights').isArray().optional(),
  body('includes').isArray().optional(),
  body('images').isArray().optional()
];

// Public routes
router.get('/', packageController.getAllPackages);
router.get('/:id', packageController.getPackageById);

// Protected routes
router.post('/', verifyToken, packageValidation, packageController.createPackage);
router.put('/:id', verifyToken, packageValidation, packageController.updatePackage);
router.delete('/:id', verifyToken, packageController.deletePackage);

export default router;
