const Rate = require('../models/Rate');

// @desc    Get current active tea market rate
// @route   GET /api/rates/current
// @access  Public
const getCurrentRate = async (req, res, next) => {
  try {
    let rate = await Rate.findOne({ isActive: true }).sort({ effectiveDate: -1 });

    if (!rate) {
      // Default rate if none set yet
      rate = {
        ratePerKg: 185.50,
        grade: 'Super Leaf',
        effectiveDate: new Date(),
        isActive: true,
      };
    }

    res.json({
      success: true,
      data: rate,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get tea market rate history
// @route   GET /api/rates/history
// @access  Public
const getRateHistory = async (req, res, next) => {
  try {
    const rates = await Rate.find().sort({ effectiveDate: -1 }).limit(30);
    res.json({
      success: true,
      count: rates.length,
      data: rates,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create/Update tea market rate
// @route   POST /api/rates
// @access  Private (Admin / Agent)
const setRate = async (req, res, next) => {
  try {
    const { ratePerKg, grade, notes } = req.body;

    if (!ratePerKg || isNaN(ratePerKg)) {
      return res.status(400).json({ success: false, message: 'Valid ratePerKg is required' });
    }

    // Deactivate previous active rates
    await Rate.updateMany({ isActive: true }, { isActive: false });

    const newRate = await Rate.create({
      ratePerKg: Number(ratePerKg),
      grade: grade || 'Super Leaf',
      notes: notes || '',
      effectiveDate: new Date(),
      isActive: true,
    });

    res.status(201).json({
      success: true,
      message: 'Tea market rate updated successfully',
      data: newRate,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCurrentRate,
  getRateHistory,
  setRate,
};
