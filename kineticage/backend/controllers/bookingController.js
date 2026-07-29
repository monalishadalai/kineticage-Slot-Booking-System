const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Slot = require('../models/Slot');
const Service = require('../models/Service');
const { getUpcomingDates } = require('../utils/generateSlots');

// @desc    Create a new booking (ACID-compliant via MongoDB transaction)
// @route   POST /api/bookings
// @access  Private/Customer
//
// ACID guarantee:
//  - Atomicity: slot lock + booking creation either both succeed or both roll back
//  - Consistency: a slot can never end up isBooked=true with two active bookings
//  - Isolation: the session ensures concurrent requests for the same slot don't interleave;
//               the pre-check + conditional update pattern prevents a race condition
//  - Durability: once committed, MongoDB persists the write to the replica set majority
const createBooking = async (req, res, next) => {
  const { serviceId, slotId, paymentMethod } = req.body;

  if (!['prepaid', 'cod'].includes(paymentMethod)) {
    return res.status(400).json({ success: false, message: 'Invalid payment method' });
  }

  const session = await mongoose.startSession();

  try {
    let createdBooking;

    await session.withTransaction(async () => {
      const service = await Service.findById(serviceId).session(session);
      if (!service || !service.isActive) {
        throw Object.assign(new Error('Service not found or unavailable'), { statusCode: 404 });
      }

      // Only allow booking slots within the next 3 days
      const validDates = getUpcomingDates(3);
      const slot = await Slot.findOne({ _id: slotId, serviceId }).session(session);
      if (!slot) {
        throw Object.assign(new Error('Slot not found'), { statusCode: 404 });
      }
      if (!validDates.includes(slot.date)) {
        throw Object.assign(new Error('This slot is outside the allowed 3-day booking window'), { statusCode: 400 });
      }

      // Atomically claim the slot: only succeeds if isBooked is currently false.
      // This prevents double-booking under concurrent requests (isolation).
      const claimed = await Slot.findOneAndUpdate(
        { _id: slotId, isBooked: false },
        { $set: { isBooked: true } },
        { new: true, session }
      );

      if (!claimed) {
        throw Object.assign(new Error('This slot has just been booked by someone else. Please choose another slot.'), {
          statusCode: 409,
        });
      }

      // Simulate payment processing
      const paymentStatus = paymentMethod === 'prepaid' ? 'paid' : 'pending';

      const bookingArr = await Booking.create(
        [
          {
            userId: req.user._id,
            serviceId,
            slotId,
            paymentMethod,
            paymentStatus,
            amount: service.price,
            bookingStatus: 'confirmed',
          },
        ],
        { session }
      );

      createdBooking = bookingArr[0];
    });

    const populated = await Booking.findById(createdBooking._id)
      .populate('serviceId', 'serviceName price duration')
      .populate('slotId', 'date time');

    res.status(201).json({ success: true, message: 'Booking confirmed successfully', booking: populated });
  } catch (error) {
    next(error);
  } finally {
    await session.endSession();
  }
};

// @desc    Get logged-in user's bookings
// @route   GET /api/bookings/my
// @access  Private/Customer
const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate('serviceId', 'serviceName price duration')
      .populate('slotId', 'date time')
      .sort({ createdAt: -1 });

    const today = new Date().toISOString().split('T')[0];
    const upcoming = bookings.filter(
      (b) => b.slotId && b.slotId.date >= today && b.bookingStatus === 'confirmed'
    );
    const history = bookings.filter(
      (b) => !b.slotId || b.slotId.date < today || b.bookingStatus !== 'confirmed'
    );

    res.status(200).json({ success: true, upcoming, history, all: bookings });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel a booking (releases the slot)
// @route   PUT /api/bookings/:id/cancel
// @access  Private/Customer
const cancelBooking = async (req, res, next) => {
  const session = await mongoose.startSession();
  try {
    let result;

    await session.withTransaction(async () => {
      const booking = await Booking.findById(req.params.id).session(session);
      if (!booking) {
        throw Object.assign(new Error('Booking not found'), { statusCode: 404 });
      }
      if (String(booking.userId) !== String(req.user._id) && req.user.role !== 'admin') {
        throw Object.assign(new Error('Not authorized to cancel this booking'), { statusCode: 403 });
      }
      if (booking.bookingStatus === 'cancelled') {
        throw Object.assign(new Error('Booking is already cancelled'), { statusCode: 400 });
      }

      booking.bookingStatus = 'cancelled';
      if (booking.paymentStatus === 'paid') {
        booking.paymentStatus = 'refunded';
      }
      await booking.save({ session });

      // Free up the slot so others can book it
      await Slot.findByIdAndUpdate(booking.slotId, { $set: { isBooked: false } }, { session });

      result = booking;
    });

    res.status(200).json({ success: true, message: 'Booking cancelled successfully', booking: result });
  } catch (error) {
    next(error);
  } finally {
    await session.endSession();
  }
};

// @desc    Reschedule a booking to a new slot
// @route   PUT /api/bookings/:id/reschedule
// @access  Private/Customer
const rescheduleBooking = async (req, res, next) => {
  const { newSlotId } = req.body;
  const session = await mongoose.startSession();

  try {
    let result;

    await session.withTransaction(async () => {
      const booking = await Booking.findById(req.params.id).session(session);
      if (!booking) {
        throw Object.assign(new Error('Booking not found'), { statusCode: 404 });
      }
      if (String(booking.userId) !== String(req.user._id) && req.user.role !== 'admin') {
        throw Object.assign(new Error('Not authorized to reschedule this booking'), { statusCode: 403 });
      }
      if (booking.bookingStatus !== 'confirmed') {
        throw Object.assign(new Error('Only confirmed bookings can be rescheduled'), { statusCode: 400 });
      }

      const validDates = getUpcomingDates(3);
      const newSlot = await Slot.findOne({ _id: newSlotId, serviceId: booking.serviceId }).session(session);
      if (!newSlot) {
        throw Object.assign(new Error('New slot not found for this service'), { statusCode: 404 });
      }
      if (!validDates.includes(newSlot.date)) {
        throw Object.assign(new Error('New slot is outside the allowed 3-day booking window'), { statusCode: 400 });
      }

      // Claim the new slot atomically
      const claimed = await Slot.findOneAndUpdate(
        { _id: newSlotId, isBooked: false },
        { $set: { isBooked: true } },
        { new: true, session }
      );
      if (!claimed) {
        throw Object.assign(new Error('The selected new slot is no longer available'), { statusCode: 409 });
      }

      // Release the old slot
      await Slot.findByIdAndUpdate(booking.slotId, { $set: { isBooked: false } }, { session });

      booking.slotId = newSlotId;
      booking.bookingStatus = 'confirmed';
      await booking.save({ session });

      result = booking;
    });

    const populated = await Booking.findById(result._id)
      .populate('serviceId', 'serviceName price duration')
      .populate('slotId', 'date time');

    res.status(200).json({ success: true, message: 'Booking rescheduled successfully', booking: populated });
  } catch (error) {
    next(error);
  } finally {
    await session.endSession();
  }
};

// @desc    Get all bookings (admin management view)
// @route   GET /api/bookings
// @access  Private/Admin
const getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({})
      .populate('userId', 'name email phone')
      .populate('serviceId', 'serviceName price')
      .populate('slotId', 'date time')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  cancelBooking,
  rescheduleBooking,
  getAllBookings,
};
