const express = require('express');
const {
  createSellRequest,
  getMySellRequests,
  getAllSellRequests,
  updateSellRequestStatus,
} = require('../controllers/sellRequestController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/', createSellRequest);
router.get('/my', getMySellRequests);
router.get('/', authorize('agent', 'admin'), getAllSellRequests);
router.patch('/:id/status', updateSellRequestStatus);

module.exports = router;
