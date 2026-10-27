const express = require('express');
const { getPlaces, createPlace } = require('../controllers/agentController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getPlaces);
router.post('/', protect, authorize('admin'), createPlace);

module.exports = router;
