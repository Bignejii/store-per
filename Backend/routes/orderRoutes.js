const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrderById
} = require('../controllers/orderController');

// Get all orders
router.get('/', getOrders);

// Get single order
router.get('/:id', getOrderById);

// Create new order
router.post('/', createOrder);

module.exports = router;
