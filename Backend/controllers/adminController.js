const asyncHandler = require('express-async-handler');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'your_jwt_secret', {
    expiresIn: '30d',
  });
};

// @desc    Login admin
// @route   POST /api/admin/login
// @access  Public
const loginAdmin = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400);
    throw new Error('Please provide username and password');
  }

  // Check for admin
  const admin = await prisma.admin.findUnique({
    where: { username }
  });

  if (admin && (await bcrypt.compare(password, admin.password))) {
    res.json({
      id: admin.id,
      username: admin.username,
      email: admin.email,
      token: generateToken(admin.id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid credentials');
  }
});

// @desc    Register admin (for initial setup only)
// @route   POST /api/admin/register
// @access  Public (should be protected in production)
const registerAdmin = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    res.status(400);
    throw new Error('Please add all fields');
  }

  // Check if admin exists
  const adminExists = await prisma.admin.findFirst({
    where: {
      OR: [
        { username },
        { email }
      ]
    }
  });

  if (adminExists) {
    res.status(400);
    throw new Error('Admin already exists');
  }

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create admin
  const admin = await prisma.admin.create({
    data: {
      username,
      email,
      password: hashedPassword,
    },
  });

  if (admin) {
    res.status(201).json({
      id: admin.id,
      username: admin.username,
      email: admin.email,
      token: generateToken(admin.id),
    });
  } else {
    res.status(400);
    throw new Error('Invalid admin data');
  }
});

// @desc    Get admin profile
// @route   GET /api/admin/profile
// @access  Private
const getAdminProfile = asyncHandler(async (req, res) => {
  const admin = await prisma.admin.findUnique({
    where: { id: req.admin.id },
    select: { id: true, username: true, email: true, createdAt: true }
  });

  res.json(admin);
});

// @desc    Get dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private
const getDashboardStats = asyncHandler(async (req, res) => {
  try {
    // Get total products
    const totalProducts = await prisma.product.count();

    // Get total orders
    const totalOrders = await prisma.order.count();

    // Get total revenue
    const revenueResult = await prisma.order.aggregate({
      _sum: {
        total: true
      }
    });
    const totalRevenue = revenueResult._sum.total || 0;

    // Get recent orders
    const recentOrders = await prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        customerName: true,
        total: true,
        createdAt: true
      }
    });

    // Get top products by order count
    const topProducts = await prisma.product.findMany({
      take: 5,
      orderBy: { orderCount: 'desc' },
      select: {
        id: true,
        name: true,
        orderCount: true,
        price: true
      }
    });

    res.json({
      totalProducts,
      totalOrders,
      totalRevenue,
      averageOrderValue: totalOrders > 0 ? totalRevenue / totalOrders : 0,
      recentOrders,
      topProducts
    });
  } catch (error) {
    res.status(500);
    throw new Error('Failed to fetch dashboard stats');
  }
});

// @desc    Get all orders for admin
// @route   GET /api/admin/orders
// @access  Private
const getOrdersForAdmin = asyncHandler(async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                price: true
              }
            }
          }
        }
      }
    });

    res.json(orders);
  } catch (error) {
    res.status(500);
    throw new Error('Failed to fetch orders');
  }
});

// Update order status
const updateOrderStatus = asyncHandler(async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      res.status(400);
      throw new Error('Invalid status');
    }

    const order = await prisma.order.update({
      where: { id: parseInt(id) },
      data: { status },
      include: {
        orderItems: {
          include: {
            product: true
          }
        }
      }
    });

    res.json(order);
  } catch (error) {
    res.status(500);
    throw new Error('Failed to update order status');
  }
});

module.exports = {
  loginAdmin,
  registerAdmin,
  getAdminProfile,
  getDashboardStats,
  getOrdersForAdmin,
  updateOrderStatus,
};