const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function createSampleSales() {
  try {
    // Get some existing products
    const products = await prisma.product.findMany({
      take: 5
    });

    if (products.length === 0) {
      console.log('No products found. Please run seed.js first.');
      return;
    }

    console.log('Creating sample sale records...');

    // Create some sample sales with price changes and discounts
    for (let i = 0; i < Math.min(3, products.length); i++) {
      const product = products[i];
      const oldPrice = parseFloat(product.price) + 10; // Original higher price
      const newPrice = parseFloat(product.price); // Current lower price
      const discount = Math.round(((oldPrice - newPrice) / oldPrice) * 100);

      await prisma.sale.create({
        data: {
          productId: product.id,
          productName: product.name,
          quantity: 0, // Price change, not actual sale
          oldPrice: oldPrice,
          newPrice: newPrice,
          priceAtSale: newPrice,
          totalAmount: 0,
          saleType: 'PRICE_CHANGE',
          discount: discount
        }
      });

      console.log(`Created sale record for ${product.name}: $${oldPrice} → $${newPrice} (${discount}% off)`);
    }

    console.log('Sample sales created successfully!');
  } catch (error) {
    console.error('Error creating sample sales:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createSampleSales();