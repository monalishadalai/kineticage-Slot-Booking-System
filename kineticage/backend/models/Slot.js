const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema(
  {
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
    },
    date: {
      // stored as 'YYYY-MM-DD' string for simple, timezone-safe comparisons
      type: String,
      required: true,
    },
    time: {
      // stored as 'HH:mm' 24-hour string, e.g. '09:30'
      type: String,
      required: true,
    },
    isBooked: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// A given service cannot have two identical date+time slots
slotSchema.index({ serviceId: 1, date: 1, time: 1 }, { unique: true });

module.exports = mongoose.model('Slot', slotSchema);
