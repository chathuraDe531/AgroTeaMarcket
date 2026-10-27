const mongoose = require('mongoose');

const sellRequestSchema = new mongoose.Schema(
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
    message: {
      type: String,
      default: 'Today I have Tea for sale. Please contact me.',
    },
    estimatedWeight: {
      type: Number,
      default: 0,
    },
    locationShared: {
      type: Boolean,
      default: false,
    },
    locationName: {
      type: String,
      trim: true,
    },
    coordinates: {
      latitude: Number,
      longitude: Number,
    },
    status: {
      type: String,
      enum: ['pending', 'contacted', 'accepted', 'collected', 'cancelled'],
      default: 'pending',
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

module.exports = mongoose.model('SellRequest', sellRequestSchema);
