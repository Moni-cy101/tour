import express from 'express';
import { body } from 'express-validator';
import * as bookingController from '../controllers/bookingController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Validation middleware
const bookingValidation = [
  body('fullName').trim().notEmpty().withMessage('Full name is required').isLength({ max: 100 }),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').trim().notEmpty().withMessage('Phone is required').isLength({ max: 20 }),
  body('nationality').trim().notEmpty().withMessage('Nationality is required').isLength({ max: 50 }),
  body('serviceType').isIn(['flight', 'national-tour', 'group-tour', 'family-tour', 'business-tour', 'visa', 'business-consultancy', 'real-estate']),
  body('destination').trim().notEmpty().withMessage('Destination is required').isLength({ max: 100 }),
  body('travelDate').isISO8601().withMessage('Valid travel date is required'),
  body('travelers').isInt({ min: 1 }).withMessage('At least 1 traveler is required'),
  body('specialRequests').trim().isLength({ max: 500 }).optional()
];

// Public route
router.post('/', bookingValidation, bookingController.createBooking);

// Protected routes
router.get('/', verifyToken, bookingController.getAllBookings);
router.patch('/:id', verifyToken, bookingController.updateBooking);
router.delete('/:id', verifyToken, bookingController.deleteBooking);

export default router;
