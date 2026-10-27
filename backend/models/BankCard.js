const mongoose = require('mongoose');

const bankCardSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User is required'],
    },
    cardNumber: {
      type: String,
      required: [true, 'Card number is required'],
    },
    cardLast4: {
      type: String,
      required: true,
    },
    cardholderName: {
      type: String,
      required: [true, 'Cardholder name is required'],
      trim: true,
    },
    expiryDate: {
      type: String,
      required: [true, 'Expiry date is required'],
    },
    bankName: {
      type: String,
      required: [true, 'Bank name is required'],
      trim: true,
    },
    isDefault: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Helper to extract last 4 before saving
bankCardSchema.pre('validate', function (next) {
  if (this.cardNumber) {
    const cleaned = this.cardNumber.replace(/\s+/g, '');
    this.cardLast4 = cleaned.slice(-4);
  }
  next();
});

module.exports = mongoose.model('BankCard', bankCardSchema);
