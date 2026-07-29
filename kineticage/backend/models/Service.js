const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    serviceName: {
      type: String,
      required: [true, 'Service name is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    duration: {
      // duration in minutes
      type: Number,
      required: [true, 'Duration is required'],
      min: 5,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },
    category: {
      type: String,
      default: 'General Wellness',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

serviceSchema.index({ serviceName: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Service', serviceSchema);
