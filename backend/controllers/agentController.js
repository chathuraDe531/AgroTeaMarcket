const Place = require('../models/Place');
const Agent = require('../models/Agent');

// @desc    Get all places with agent count
// @route   GET /api/places
// @access  Public
const getPlaces = async (req, res, next) => {
  try {
    const places = await Place.find().sort({ name: 1 }).populate('agentCount');
    res.json({
      success: true,
      count: places.length,
      data: places,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new place
// @route   POST /api/places
// @access  Private/Admin
const createPlace = async (req, res, next) => {
  try {
    const { name, region, description } = req.body;
    const place = await Place.create({ name, region, description });
    res.status(201).json({ success: true, data: place });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all agents (with filtering by placeId or search)
// @route   GET /api/agents
// @access  Public
const getAgents = async (req, res, next) => {
  try {
    const { placeId, search } = req.query;
    let query = { isActive: true };

    if (placeId) {
      query.place = placeId;
    }

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    const agents = await Agent.find(query).populate('place', 'name region');

    res.json({
      success: true,
      count: agents.length,
      data: agents,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single agent by ID
// @route   GET /api/agents/:id
// @access  Public
const getAgentById = async (req, res, next) => {
  try {
    const agent = await Agent.findById(req.params.id).populate('place', 'name region');
    if (!agent) {
      return res.status(404).json({ success: false, message: 'Agent not found' });
    }
    res.json({ success: true, data: agent });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new agent
// @route   POST /api/agents
// @access  Private/Admin
const createAgent = async (req, res, next) => {
  try {
    const { name, phone, placeId, rating, collections, badge, avatar } = req.body;

    const place = await Place.findById(placeId);
    if (!place) {
      return res.status(404).json({ success: false, message: 'Place not found' });
    }

    const agent = await Agent.create({
      name,
      phone,
      place: placeId,
      placeName: place.name,
      rating: rating || 4.5,
      collections: collections || 0,
      badge: badge || '',
      avatar: avatar || '',
    });

    res.status(201).json({ success: true, data: agent });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPlaces,
  createPlace,
  getAgents,
  getAgentById,
  createAgent,
};
