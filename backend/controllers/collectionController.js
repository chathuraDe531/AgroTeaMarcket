const Collection = require('../models/Collection');
const Rate = require('../models/Rate');

// Helper to get month names
const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

const FULL_MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// @desc    Get all collections for logged-in farmer
// @route   GET /api/collections
// @access  Private
const getCollections = async (req, res, next) => {
  try {
    const { month, year } = req.query;
    let query = { farmer: req.user._id };

    if (month && year) {
      const startDate = new Date(parseInt(year), parseInt(month) - 1, 1);
      const endDate = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59);
      query.collectionDate = { $gte: startDate, $lte: endDate };
    }

    const collections = await Collection.find(query)
      .populate('agent', 'name phone placeName')
      .sort({ collectionDate: -1 });

    res.json({
      success: true,
      count: collections.length,
      data: collections,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a collection entry
// @route   POST /api/collections
// @access  Private (Farmer or Agent/Admin)
const createCollection = async (req, res, next) => {
  try {
    const {
      farmerId,
      agentId,
      weight,
      ratePerKg,
      deductions = {},
      qualityGrade,
      collectionDate,
    } = req.body;

    const farmer = farmerId || req.user._id;

    // Use current rate if not supplied
    let rate = ratePerKg;
    if (!rate) {
      const activeRate = await Rate.findOne({ isActive: true }).sort({ effectiveDate: -1 });
      rate = activeRate ? activeRate.ratePerKg : 185.50;
    }

    const grossAmount = parseFloat((weight * rate).toFixed(2));
    const fertDed = Number(deductions.fertilizer || 0);
    const advDed = Number(deductions.advanced || 0);
    const transDed = Number(deductions.transport || 0);
    const totalDeductions = fertDed + advDed + transDed;
    const netAmount = parseFloat((grossAmount - totalDeductions).toFixed(2));

    const collection = await Collection.create({
      farmer,
      agent: agentId,
      weight: parseFloat(Number(weight).toFixed(2)),
      ratePerKg: rate,
      grossAmount,
      deductions: {
        fertilizer: fertDed,
        advanced: advDed,
        transport: transDed,
      },
      netAmount,
      qualityGrade: qualityGrade || 'Super Leaf',
      collectionDate: collectionDate ? new Date(collectionDate) : new Date(),
    });

    res.status(201).json({ success: true, data: collection });
  } catch (error) {
    next(error);
  }
};

// @desc    Get yearly tea supply analytics (12 months breakdown for charts)
// @route   GET /api/collections/analytics/yearly
// @access  Private
const getYearlyAnalytics = async (req, res, next) => {
  try {
    const year = parseInt(req.query.year) || new Date().getFullYear();
    const farmerId = req.user._id;

    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31, 23, 59, 59);

    const collections = await Collection.find({
      farmer: farmerId,
      collectionDate: { $gte: startDate, $lte: endDate },
    }).sort({ collectionDate: 1 });

    // Initialize 12 months data
    const monthlyData = MONTH_NAMES.map((name, index) => ({
      id: index + 1,
      month: name,
      kg: 0,
      income: 0,
      deductions: 0,
      advanced: 0,
      fertilizer: 0,
      transport: 0,
      net: 0,
      collections: [],
    }));

    collections.forEach((col) => {
      const monthIdx = new Date(col.collectionDate).getMonth();
      const day = new Date(col.collectionDate).getDate();

      monthlyData[monthIdx].kg += col.weight;
      monthlyData[monthIdx].income += col.grossAmount;
      monthlyData[monthIdx].fertilizer += col.deductions?.fertilizer || 0;
      monthlyData[monthIdx].advanced += col.deductions?.advanced || 0;
      monthlyData[monthIdx].transport += col.deductions?.transport || 0;
      monthlyData[monthIdx].deductions +=
        (col.deductions?.fertilizer || 0) +
        (col.deductions?.advanced || 0) +
        (col.deductions?.transport || 0);
      monthlyData[monthIdx].net += col.netAmount;

      monthlyData[monthIdx].collections.push({
        id: col._id,
        date: `${MONTH_NAMES[monthIdx]} ${day < 10 ? '0' + day : day}`,
        day: day,
        kg: col.weight,
        rate: col.ratePerKg,
      });
    });

    // Round values
    monthlyData.forEach((m) => {
      m.kg = parseFloat(m.kg.toFixed(2));
      m.income = parseFloat(m.income.toFixed(2));
      m.deductions = parseFloat(m.deductions.toFixed(2));
      m.advanced = parseFloat(m.advanced.toFixed(2));
      m.fertilizer = parseFloat(m.fertilizer.toFixed(2));
      m.transport = parseFloat(m.transport.toFixed(2));
      m.net = parseFloat(m.net.toFixed(2));
    });

    const totalYearKg = parseFloat(monthlyData.reduce((acc, m) => acc + m.kg, 0).toFixed(2));
    const totalYearIncome = parseFloat(monthlyData.reduce((acc, m) => acc + m.income, 0).toFixed(2));
    const totalYearNet = parseFloat(monthlyData.reduce((acc, m) => acc + m.net, 0).toFixed(2));

    res.json({
      success: true,
      year,
      summary: {
        totalKg: totalYearKg,
        totalGrossIncome: totalYearIncome,
        totalNetEarnings: totalYearNet,
      },
      yearlyData: monthlyData,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get details for a specific month
// @route   GET /api/collections/month/:monthId
// @access  Private
const getMonthDetails = async (req, res, next) => {
  try {
    const monthId = parseInt(req.params.monthId) || new Date().getMonth() + 1;
    const year = parseInt(req.query.year) || new Date().getFullYear();
    const farmerId = req.user._id;

    const startDate = new Date(year, monthId - 1, 1);
    const endDate = new Date(year, monthId, 0, 23, 59, 59);

    const collections = await Collection.find({
      farmer: farmerId,
      collectionDate: { $gte: startDate, $lte: endDate },
    }).sort({ collectionDate: 1 });

    let totalWeight = 0;
    let grossIncome = 0;
    let fertilizer = 0;
    let advanced = 0;
    let transport = 0;

    const formattedCollections = collections.map((col, index) => {
      totalWeight += col.weight;
      grossIncome += col.grossAmount;
      fertilizer += col.deductions?.fertilizer || 0;
      advanced += col.deductions?.advanced || 0;
      transport += col.deductions?.transport || 0;

      return {
        id: col._id,
        day: new Date(col.collectionDate).getDate(),
        date: new Date(col.collectionDate).toISOString().split('T')[0],
        weight: col.weight,
        rate: col.ratePerKg,
        qualityGrade: col.qualityGrade,
      };
    });

    const totalDeductions = fertilizer + advanced + transport;
    const netIncome = grossIncome - totalDeductions;

    res.json({
      success: true,
      monthId,
      monthName: FULL_MONTH_NAMES[monthId - 1],
      totalWeight: parseFloat(totalWeight.toFixed(2)),
      grossIncome: parseFloat(grossIncome.toFixed(2)),
      deductions: {
        fertilizer: parseFloat(fertilizer.toFixed(2)),
        advanced: parseFloat(advanced.toFixed(2)),
        transport: parseFloat(transport.toFixed(2)),
      },
      totalDeductions: parseFloat(totalDeductions.toFixed(2)),
      netIncome: parseFloat(netIncome.toFixed(2)),
      collections: formattedCollections,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCollections,
  createCollection,
  getYearlyAnalytics,
  getMonthDetails,
};
