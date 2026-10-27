const mongoose = require('mongoose');

const rateSchema = new mongoose.Schema(
  {
    ratePerKg: {
      type: Number,
      required: [true, 'Rate per Kg is required'],
    },
    grade: {
      type: String,
      default: 'Standard / Super Leaf',
      trim: true,
    },
    effectiveDate: {
      type: Date,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    notes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Rate', rateSchema);
