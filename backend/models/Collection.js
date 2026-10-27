const mongoose = require('mongoose');

const collectionSchema = new mongoose.Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Farmer is required'],
    },
    agent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Agent',
    },
    weight: {
      type: Number,
      required: [true, 'Weight in Kg is required'],
      min: [0.1, 'Weight must be greater than 0'],
    },
    ratePerKg: {
      type: Number,
      required: [true, 'Rate per Kg is required'],
    },
    grossAmount: {
      type: Number,
      required: true,
    },
    deductions: {
      fertilizer: { type: Number, default: 0 },
      advanced: { type: Number, default: 0 },
      transport: { type: Number, default: 0 },
    },
    netAmount: {
      type: Number,
      required: true,
    },
    qualityGrade: {
      type: String,
      enum: ['Grade A', 'Grade B', 'Super Leaf', 'Standard'],
      default: 'Super Leaf',
    },
    collectionDate: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ['pending', 'verified', 'completed'],
      default: 'verified',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Collection', collectionSchema);
