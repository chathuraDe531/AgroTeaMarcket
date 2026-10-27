const express = require('express');
const {
  getCurrentRate,
  getRateHistory,
  setRate,
} = require('../controllers/rateController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/current', getCurrentRate);
router.get('/history', getRateHistory);
router.post('/', protect, authorize('admin', 'agent'), setRate);

module.exports = router;
