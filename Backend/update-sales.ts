import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function updateProductsWithSale() {
  try {
    // Update first few products to be on sale
    await prisma.product.updateMany({
      where: {
        id: {
          in: [1, 2, 4, 5] // Update specific product IDs
        }
      },
      data: {
        isOnSale: true,
        discountPercent: 25,
        originalPrice: 150.00
      }
    })

    // Update specific products with different discounts
    await prisma.product.update({
      where: { id: 1 },
      data: {
        price: 89.99,
        originalPrice: 119.99,
        discountPercent: 25,
        isOnSale: true
      }
    })

    await prisma.product.update({
      where: { id: 2 },
      data: {
        price: 101.25,
        originalPrice: 135.00,
        discountPercent: 25,
        isOnSale: true
      }
    })

    console.log('Products updated with sale information')
  } catch (error) {
    console.error('Error updating products:', error)
  } finally {
    await prisma.$disconnect()
  }
}

updateProductsWithSale()