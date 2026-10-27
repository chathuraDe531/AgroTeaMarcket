const Collection = require('../models/Collection');
const Transaction = require('../models/Transaction');

// @desc    Get dashboard summary metrics for logged in farmer
// @route   GET /api/dashboard/summary
// @access  Private
const getDashboardSummary = async (req, res, next) => {
  try {
    const farmerId = req.user._id;
    const now = new Date();
    const month = parseInt(req.query.month) || now.getMonth() + 1;
    const year = parseInt(req.query.year) || now.getFullYear();

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    const collections = await Collection.find({
      farmer: farmerId,
      collectionDate: { $gte: startDate, $lte: endDate },
    }).sort({ collectionDate: -1 });

    let totalWeight = 0;
    let totalEarnings = 0;
    let totalDeductions = 0;
    let netEarnings = 0;

    collections.forEach((c) => {
      totalWeight += c.weight;
      totalEarnings += c.grossAmount;
      const d = (c.deductions?.fertilizer || 0) + (c.deductions?.advanced || 0) + (c.deductions?.transport || 0);
      totalDeductions += d;
      netEarnings += c.netAmount;
    });

    const recentTransactions = await Transaction.find({ user: farmerId })
      .sort({ date: -1 })
      .limit(5);

    res.json({
      success: true,
      month,
      year,
      summary: {
        totalTeaWeight: totalWeight.toFixed(2),
        totalEarnings: totalEarnings.toFixed(2),
        totalDeductions: totalDeductions.toFixed(2),
        netEarnings: netEarnings.toFixed(2),
      },
      transactions: recentTransactions,
      recentCollections: collections.slice(0, 5),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardSummary,
};
