const Service = require('../models/Service');
const { ensureSlotsForService } = require('../utils/generateSlots');

// @desc    Get all active services (supports search & category filter)
// @route   GET /api/services
// @access  Public
const getServices = async (req, res, next) => {
  try {
    const { search, category, all } = req.query;
    const filter = {};

    // Admins requesting `all=true` can see inactive services too
    if (!(all === 'true' && req.user && req.user.role === 'admin')) {
      filter.isActive = true;
    }

    if (category) filter.category = category;
    if (search) filter.$text = { $search: search };

    const services = await Service.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: services.length, services });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single service
// @route   GET /api/services/:id
// @access  Public
const getServiceById = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }
    res.status(200).json({ success: true, service });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new service
// @route   POST /api/services
// @access  Private/Admin
const createService = async (req, res, next) => {
  try {
    const { serviceName, description, duration, price, category } = req.body;

    const service = await Service.create({ serviceName, description, duration, price, category });

    // Auto-generate the next 3 days of slots for the new service
    await ensureSlotsForService(service._id);

    res.status(201).json({ success: true, message: 'Service created successfully', service });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a service
// @route   PUT /api/services/:id
// @access  Private/Admin
const updateService = async (req, res, next) => {
  try {
    const { serviceName, description, duration, price, category, isActive } = req.body;

    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    if (serviceName !== undefined) service.serviceName = serviceName;
    if (description !== undefined) service.description = description;
    if (duration !== undefined) service.duration = duration;
    if (price !== undefined) service.price = price;
    if (category !== undefined) service.category = category;
    if (isActive !== undefined) service.isActive = isActive;

    await service.save();

    res.status(200).json({ success: true, message: 'Service updated successfully', service });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a service
// @route   DELETE /api/services/:id
// @access  Private/Admin
const deleteService = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }
    await service.deleteOne();
    res.status(200).json({ success: true, message: 'Service deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getServices, getServiceById, createService, updateService, deleteService };
