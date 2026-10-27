const mongoose = require('mongoose');

const placeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Place name is required'],
      unique: true,
      trim: true,
    },
    region: {
      type: String,
      required: [true, 'Region is required'],
      default: 'Southern Province',
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for agent count
placeSchema.virtual('agentCount', {
  ref: 'Agent',
  localField: '_id',
  foreignField: 'place',
  count: true,
});

module.exports = mongoose.model('Place', placeSchema);
