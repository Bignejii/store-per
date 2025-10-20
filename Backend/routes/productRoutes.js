const express = require('express');
const router = express.Router();
const { 
  getAllProducts, 
  getProductById, 
  getBestSellers,
  getSaleProducts,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getAllProducts);
router.get('/best-sellers', getBestSellers);
router.get('/sale-products', getSaleProducts);
router.get('/:id', getProductById);

// Admin routes (protected)
router.post('/', protect, createProduct);
router.put('/:id', protect, updateProduct);
router.delete('/:id', protect, deleteProduct);

module.exports = router;
