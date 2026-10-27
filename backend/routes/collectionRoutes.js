const express = require('express');
const {
  getCollections,
  createCollection,
  getYearlyAnalytics,
  getMonthDetails,
} = require('../controllers/collectionController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/', getCollections);
router.post('/', createCollection);
router.get('/analytics/yearly', getYearlyAnalytics);
router.get('/month/:monthId', getMonthDetails);

module.exports = router;
