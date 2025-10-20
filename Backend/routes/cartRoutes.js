const express = require('express');
const router = express.Router();
const { 
    getCartItems,
    addToCart,
    updateCartItem,
    removeFromCart 
} = require('../controllers/cartController');

router.get('/', getCartItems);
router.post('/add', addToCart);
router.put('/update/:id', updateCartItem);
router.delete('/remove/:id', removeFromCart);

module.exports = router;