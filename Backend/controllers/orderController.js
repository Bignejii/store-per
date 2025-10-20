const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get all orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: {
          include: {
            product: true
          }
        }
      }
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single order by ID
exports.getOrderById = async (req, res) => {
  try {
    const order = await prisma.order.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        items: {
          include: {
            product: true
          }
        }
      }
    });
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createOrder = async (req, res) => {
  try {
    const { customerName, phone, address, area, total, items } = req.body;

    // Create order
    const order = await prisma.order.create({
      data: {
        customerName,
        phone,
        address,
        area,
        total,
        items: {
          create: items.map(item => ({
            quantity: item.quantity,
            product: {
              connect: { id: item.productId }
            }
          }))
        }
      }
    });

    // Update product order counts
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          orderCount: {
            increment: item.quantity
          },
          isBestSeller: {
            set: true // You might want to add logic here based on orderCount
          }
        }
      });
    }

    res.status(201).json(order);
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(400).json({ 
      message: 'Failed to create order',
      error: error.message 
    });
  }
};
