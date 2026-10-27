const express = require('express');
const {
  chatWithChaya,
  getChatHistory,
  clearChatHistory,
} = require('../controllers/chayaController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/chat', chatWithChaya);
router.get('/history', getChatHistory);
router.delete('/history', clearChatHistory);

module.exports = router;
