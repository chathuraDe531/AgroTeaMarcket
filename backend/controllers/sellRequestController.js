const SellRequest = require('../models/SellRequest');

// @desc    Create a new tea sell request
// @route   POST /api/sell-requests
// @access  Private
const createSellRequest = async (req, res, next) => {
  try {
    const {
      agentId,
      message,
      estimatedWeight,
      locationShared,
      locationName,
      coordinates,
    } = req.body;

    const sellRequest = await SellRequest.create({
      farmer: req.user._id,
      agent: agentId || null,
      message: message || 'Today I have Tea for sale. Please contact me.',
      estimatedWeight: estimatedWeight || 0,
      locationShared: !!locationShared,
      locationName: locationName || req.user.location,
      coordinates: coordinates || {},
      status: 'pending',
    });

    const populated = await SellRequest.findById(sellRequest._id)
      .populate('farmer', 'firstName lastName mobile location username')
      .populate('agent', 'name phone placeName');

    res.status(201).json({
      success: true,
      message: 'Sell request submitted successfully. Agents will contact you shortly.',
      data: populated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get sell requests for current farmer
// @route   GET /api/sell-requests/my
// @access  Private
const getMySellRequests = async (req, res, next) => {
  try {
    const requests = await SellRequest.find({ farmer: req.user._id })
      .populate('agent', 'name phone placeName')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all sell requests (for agents or admins)
// @route   GET /api/sell-requests
// @access  Private (Agents / Admins)
const getAllSellRequests = async (req, res, next) => {
  try {
    const { status } = req.query;
    let query = {};
    if (status) query.status = status;

    const requests = await SellRequest.find(query)
      .populate('farmer', 'firstName lastName mobile location username')
      .populate('agent', 'name phone placeName')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update sell request status
// @route   PATCH /api/sell-requests/:id/status
// @access  Private
const updateSellRequestStatus = async (req, res, next) => {
  try {
    const { status, notes } = req.body;
    const validStatuses = ['pending', 'contacted', 'accepted', 'collected', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const sellRequest = await SellRequest.findById(req.params.id);
    if (!sellRequest) {
      return res.status(404).json({ success: false, message: 'Sell request not found' });
    }

    sellRequest.status = status;
    if (notes) sellRequest.notes = notes;
    await sellRequest.save();

    res.json({
      success: true,
      message: `Request status updated to ${status}`,
      data: sellRequest,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSellRequest,
  getMySellRequests,
  getAllSellRequests,
  updateSellRequestStatus,
};
