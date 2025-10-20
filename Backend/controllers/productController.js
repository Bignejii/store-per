const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get all products
exports.getAllProducts = async (req, res, next) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error) {
    next(error);
  }
};

// Get single product
exports.getProductById = async (req, res, next) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: parseInt(req.params.id) }
    });
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
};

// Get best sellers
exports.getBestSellers = async (req, res, next) => {
  try {
    const bestSellers = await prisma.product.findMany({
      where: { isBestSeller: true },
   take: 10
    });
    res.json(bestSellers);
  } catch (error) {
    next(error);
  }
};

// Get products on sale
exports.getSaleProducts = async (req, res, next) => {
  try {
    const saleProducts = await prisma.product.findMany({
      where: { isOnSale: true },
      take: 10,
      orderBy: { discountPercent: 'desc' } // Order by highest discount first
    });
    res.json(saleProducts);
  } catch (error) {
    next(error);
  }
};

// Create product (Admin only)
exports.createProduct = async (req, res, next) => {
  try {
    const { name, price, description, image, category } = req.body;
    
    if (!name || !price || !category) {
      res.status(400);
      throw new Error('Please provide name, price, and category');
    }

    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
        description: description || '',
        image: image || '',
        category
      }
    });
    
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

// Update product (Admin only)
exports.updateProduct = async (req, res, next) => {
  try {
    const productId = parseInt(req.params.id);
    const { name, price, description, image, category, isBestSeller } = req.body;

    const existingProduct = await prisma.product.findUnique({
      where: { id: productId }
    });

    if (!existingProduct) {
      res.status(404);
      throw new Error('Product not found');
    }

    const product = await prisma.product.update({
      where: { id: productId },
      data: {
        name: name || existingProduct.name,
        price: price ? parseFloat(price) : existingProduct.price,
        description: description !== undefined ? description : existingProduct.description,
        image: image !== undefined ? image : existingProduct.image,
        category: category || existingProduct.category,
        isBestSeller: isBestSeller !== undefined ? isBestSeller : existingProduct.isBestSeller
      }
    });
    
    res.json(product);
  } catch (error) {
    next(error);
  }
};

// Delete product (Admin only)
exports.deleteProduct = async (req, res, next) => {
  try {
    const productId = parseInt(req.params.id);

    const existingProduct = await prisma.product.findUnique({
      where: { id: productId }
    });

    if (!existingProduct) {
      res.status(404);
      throw new Error('Product not found');
    }

    await prisma.product.delete({
      where: { id: productId }
    });
    
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};
