const express = require('express');
const router = express.Router();
const {
  loginAdmin,
  registerAdmin,
  getAdminProfile,
  getDashboardStats,
  getOrdersForAdmin,
  updateOrderStatus
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/login', loginAdmin);
router.post('/register', registerAdmin); // Remove this in production or add protection

// Protected routes
router.get('/profile', protect, getAdminProfile);
router.get('/dashboard', protect, getDashboardStats);
router.get('/orders', protect, getOrdersForAdmin);
router.put('/orders/:id/status', protect, updateOrderStatus);

module.exports = router;