const express = require('express');
const { body } = require('express-validator');
const {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
  forgotPassword,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

// Signup
router.post(
  '/signup',
  [
    body('firstName').trim().notEmpty().withMessage('First name is required'),
    body('lastName').trim().notEmpty().withMessage('Last name is required'),
    body('username').trim().isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
    body('email').isEmail().withMessage('Please include a valid email address'),
    body('mobile').trim().notEmpty().withMessage('Mobile number is required'),
    body('location').trim().notEmpty().withMessage('Location is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    validate,
  ],
  register
);

// Login (supports Email or Mobile)
router.post(
  '/login',
  [
    body('password').notEmpty().withMessage('Password is required'),
    validate,
  ],
  login
);

// Get current profile
router.get('/me', protect, getMe);

// Update profile
router.put('/profile', protect, updateProfile);

// Change password
router.put(
  '/change-password',
  protect,
  [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
    validate,
  ],
  changePassword
);

// Forgot password
router.post(
  '/forgot-password',
  [
    body('identifier').notEmpty().withMessage('Email or mobile number is required'),
    validate,
  ],
  forgotPassword
);

module.exports = router;
