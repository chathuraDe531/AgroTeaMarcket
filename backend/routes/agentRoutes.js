const express = require('express');
const {
  getPlaces,
  createPlace,
  getAgents,
  getAgentById,
  createAgent,
} = require('../controllers/agentController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Agents endpoints
router.get('/', getAgents);
router.get('/:id', getAgentById);
router.post('/', protect, authorize('admin'), createAgent);

module.exports = router;
