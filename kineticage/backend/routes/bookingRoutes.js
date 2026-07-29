const express = require('express');
const { body } = require('express-validator');
const {
  createBooking,
  getMyBookings,
  cancelBooking,
  rescheduleBooking,
  getAllBookings,
} = require('../controllers/bookingController');
const { protect, adminOnly } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.post(
  '/',
  protect,
  [
    body('serviceId').notEmpty().withMessage('serviceId is required'),
    body('slotId').notEmpty().withMessage('slotId is required'),
    body('paymentMethod').isIn(['prepaid', 'cod']).withMessage('paymentMethod must be prepaid or cod'),
  ],
  validate,
  createBooking
);

router.get('/my', protect, getMyBookings);
router.get('/', protect, adminOnly, getAllBookings);
router.put('/:id/cancel', protect, cancelBooking);
router.put('/:id/reschedule', protect, [body('newSlotId').notEmpty().withMessage('newSlotId is required')], validate, rescheduleBooking);

module.exports = router;
