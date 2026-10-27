const BankCard = require('../models/BankCard');
const Transaction = require('../models/Transaction');
const Collection = require('../models/Collection');

// @desc    Get user saved bank cards
// @route   GET /api/payments/cards
// @access  Private
const getCards = async (req, res, next) => {
  try {
    const cards = await BankCard.find({ user: req.user._id }).sort({ isDefault: -1, createdAt: -1 });
    res.json({
      success: true,
      count: cards.length,
      data: cards,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add a new bank card
// @route   POST /api/payments/cards
// @access  Private
const addCard = async (req, res, next) => {
  try {
    const { cardNumber, cardholderName, expiryDate, bankName, isDefault } = req.body;

    // Check if card is the first one, make it default if so
    const count = await BankCard.countDocuments({ user: req.user._id });
    const shouldBeDefault = count === 0 || !!isDefault;

    if (shouldBeDefault) {
      await BankCard.updateMany({ user: req.user._id }, { isDefault: false });
    }

    const card = await BankCard.create({
      user: req.user._id,
      cardNumber,
      cardholderName,
      expiryDate,
      bankName,
      isDefault: shouldBeDefault,
    });

    res.status(201).json({
      success: true,
      message: 'Card added successfully',
      data: card,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a bank card
// @route   DELETE /api/payments/cards/:id
// @access  Private
const deleteCard = async (req, res, next) => {
  try {
    const card = await BankCard.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!card) {
      return res.status(404).json({ success: false, message: 'Card not found' });
    }

    // If deleted card was default, make another one default
    if (card.isDefault) {
      const anotherCard = await BankCard.findOne({ user: req.user._id });
      if (anotherCard) {
        anotherCard.isDefault = true;
        await anotherCard.save();
      }
    }

    res.json({ success: true, message: 'Card removed successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Set default bank card
// @route   PATCH /api/payments/cards/:id/default
// @access  Private
const setDefaultCard = async (req, res, next) => {
  try {
    const card = await BankCard.findOne({ _id: req.params.id, user: req.user._id });
    if (!card) {
      return res.status(404).json({ success: false, message: 'Card not found' });
    }

    await BankCard.updateMany({ user: req.user._id }, { isDefault: false });
    card.isDefault = true;
    await card.save();

    res.json({ success: true, message: 'Default card updated', data: card });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user transactions
// @route   GET /api/payments/transactions
// @access  Private
const getTransactions = async (req, res, next) => {
  try {
    const { status, limit = 20 } = req.query;
    let query = { user: req.user._id };

    if (status) {
      query.status = status;
    }

    const transactions = await Transaction.find(query)
      .sort({ date: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      count: transactions.length,
      data: transactions,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Request withdrawal
// @route   POST /api/payments/withdraw
// @access  Private
const requestWithdrawal = async (req, res, next) => {
  try {
    const { amount, cardId } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Please provide a valid withdrawal amount' });
    }

    let card;
    if (cardId) {
      card = await BankCard.findOne({ _id: cardId, user: req.user._id });
    } else {
      card = await BankCard.findOne({ user: req.user._id, isDefault: true });
    }

    const transaction = await Transaction.create({
      user: req.user._id,
      amount: Number(amount),
      type: 'withdrawal',
      description: 'Withdrawal to bank account',
      status: 'completed',
      cardLast4: card ? card.cardLast4 : 'Direct',
      bankName: card ? card.bankName : 'Commercial Bank',
      date: new Date(),
    });

    res.status(201).json({
      success: true,
      message: 'Withdrawal request processed successfully',
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get payment & balance overview
// @route   GET /api/payments/overview
// @access  Private
const getPaymentOverview = async (req, res, next) => {
  try {
    const farmerId = req.user._id;

    // Total net earnings from collections
    const collections = await Collection.find({ farmer: farmerId });
    const totalEarnings = collections.reduce((acc, c) => acc + c.netAmount, 0);

    // Total withdrawals
    const withdrawals = await Transaction.find({
      user: farmerId,
      type: 'withdrawal',
      status: 'completed',
    });
    const totalWithdrawn = withdrawals.reduce((acc, w) => acc + w.amount, 0);

    const availableBalance = Math.max(0, totalEarnings - totalWithdrawn);

    const recentTransactions = await Transaction.find({ user: farmerId })
      .sort({ date: -1 })
      .limit(5);

    const cards = await BankCard.find({ user: farmerId }).sort({ isDefault: -1 });

    res.json({
      success: true,
      data: {
        availableBalance: parseFloat(availableBalance.toFixed(2)),
        totalEarnings: parseFloat(totalEarnings.toFixed(2)),
        totalWithdrawn: parseFloat(totalWithdrawn.toFixed(2)),
        cards,
        recentTransactions,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCards,
  addCard,
  deleteCard,
  setDefaultCard,
  getTransactions,
  requestWithdrawal,
  getPaymentOverview,
};
