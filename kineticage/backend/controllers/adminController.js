const User = require('../models/User');
const Booking = require('../models/Booking');
const Service = require('../models/Service');

// @desc    Get admin dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getDashboardStats = async (req, res, next) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    const [totalUsers, totalBookings, totalServices, bookings] = await Promise.all([
      User.countDocuments({ role: 'customer' }),
      Booking.countDocuments({}),
      Service.countDocuments({}),
      Booking.find({}).populate('slotId', 'date').select('slotId amount paymentStatus bookingStatus createdAt'),
    ]);

    const todaysBookings = bookings.filter((b) => b.slotId && b.slotId.date === today).length;

    const revenue = bookings
      .filter((b) => b.paymentStatus === 'paid' && b.bookingStatus !== 'cancelled')
      .reduce((sum, b) => sum + (b.amount || 0), 0);

    const pendingCOD = bookings
      .filter((b) => b.paymentMethod === 'cod' && b.paymentStatus === 'pending' && b.bookingStatus !== 'cancelled')
      .reduce((sum, b) => sum + (b.amount || 0), 0);

    const statusBreakdown = bookings.reduce((acc, b) => {
      acc[b.bookingStatus] = (acc[b.bookingStatus] || 0) + 1;
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalBookings,
        totalServices,
        todaysBookings,
        revenue,
        pendingCOD,
        statusBreakdown,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users (admin management)
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: users.length, users });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle a user's active status (activate/deactivate)
// @route   PUT /api/admin/users/:id/toggle-status
// @access  Private/Admin
const toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    if (user.role === 'admin') {
      return res.status(400).json({ success: false, message: 'Cannot deactivate an admin account' });
    }
    user.isActive = !user.isActive;
    await user.save();
    res.status(200).json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'}`, user });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats, getAllUsers, toggleUserStatus };
