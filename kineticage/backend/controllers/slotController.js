const Slot = require('../models/Slot');
const Service = require('../models/Service');
const { ensureSlotsForService, getUpcomingDates } = require('../utils/generateSlots');

// @desc    Get available slots for a service, limited to the next 3 days
// @route   GET /api/slots?serviceId=xxx
// @access  Public
const getSlots = async (req, res, next) => {
  try {
    const { serviceId } = req.query;
    if (!serviceId) {
      return res.status(400).json({ success: false, message: 'serviceId query parameter is required' });
    }

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    // Ensure slots exist for the next 3 days (self-healing / lazy generation)
    await ensureSlotsForService(serviceId, 3);

    const validDates = getUpcomingDates(3);
    const slots = await Slot.find({ serviceId, date: { $in: validDates } }).sort({ date: 1, time: 1 });

    // Group slots by date for easier frontend consumption
    const grouped = validDates.map((date) => ({
      date,
      slots: slots.filter((s) => s.date === date),
    }));

    res.status(200).json({ success: true, days: grouped });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a slot manually (admin slot management)
// @route   POST /api/slots
// @access  Private/Admin
const createSlot = async (req, res, next) => {
  try {
    const { serviceId, date, time } = req.body;

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    const existing = await Slot.findOne({ serviceId, date, time });
    if (existing) {
      return res.status(400).json({ success: false, message: 'This slot already exists' });
    }

    const slot = await Slot.create({ serviceId, date, time });
    res.status(201).json({ success: true, message: 'Slot created successfully', slot });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a slot (only if not booked)
// @route   DELETE /api/slots/:id
// @access  Private/Admin
const deleteSlot = async (req, res, next) => {
  try {
    const slot = await Slot.findById(req.params.id);
    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found' });
    }
    if (slot.isBooked) {
      return res.status(400).json({ success: false, message: 'Cannot delete a slot that is already booked' });
    }
    await slot.deleteOne();
    res.status(200).json({ success: true, message: 'Slot deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    List all slots (admin slot management view)
// @route   GET /api/slots/all
// @access  Private/Admin
const getAllSlots = async (req, res, next) => {
  try {
    const { serviceId, date } = req.query;
    const filter = {};
    if (serviceId) filter.serviceId = serviceId;
    if (date) filter.date = date;

    const slots = await Slot.find(filter).populate('serviceId', 'serviceName').sort({ date: 1, time: 1 });
    res.status(200).json({ success: true, count: slots.length, slots });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSlots, createSlot, deleteSlot, getAllSlots };
