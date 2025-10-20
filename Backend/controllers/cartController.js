const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get cart items
exports.getCartItems = async (req, res) => {
  try {
    const cartItems = await prisma.cartItem.findMany({
      include: {
        product: true
      }
    });
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add item to cart
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const cartItem = await prisma.cartItem.create({
      data: {
        quantity,
        productId: parseInt(productId)
      },
      include: {
        product: true
      }
    });
    res.status(201).json(cartItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update cart item
exports.updateCartItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;
    const updatedItem = await prisma.cartItem.update({
      where: { id: parseInt(id) },
      data: { quantity },
      include: { product: true }
    });
    res.json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Remove item from cart
exports.removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.cartItem.delete({
      where: { id: parseInt(id) }
    });
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};