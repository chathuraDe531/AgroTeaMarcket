const express = require('express');
const { body } = require('express-validator');
const {
  getCards,
  addCard,
  deleteCard,
  setDefaultCard,
  getTransactions,
  requestWithdrawal,
  getPaymentOverview,
} = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.use(protect);

router.get('/overview', getPaymentOverview);
router.get('/cards', getCards);
router.post(
  '/cards',
  [
    body('cardNumber').trim().notEmpty().withMessage('Card number is required'),
    body('cardholderName').trim().notEmpty().withMessage('Cardholder name is required'),
    body('expiryDate').trim().notEmpty().withMessage('Expiry date is required'),
    body('bankName').trim().notEmpty().withMessage('Bank name is required'),
    validate,
  ],
  addCard
);
router.delete('/cards/:id', deleteCard);
router.patch('/cards/:id/default', setDefaultCard);

router.get('/transactions', getTransactions);
router.post(
  '/withdraw',
  [
    body('amount').isFloat({ min: 100 }).withMessage('Minimum withdrawal is Rs. 100'),
    validate,
  ],
  requestWithdrawal
);

module.exports = router;
