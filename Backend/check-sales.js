const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function checkSaleProducts() {
  try {
    console.log('Checking for sale products...')
    const saleProducts = await prisma.product.findMany({
      where: {
        isOnSale: true
      },
      select: {
        id: true,
        name: true,
        price: true,
        originalPrice: true,
        discountPercent: true,
        isOnSale: true
      }
    })
    
    console.log('Sale products found:', saleProducts.length)
    console.log(JSON.stringify(saleProducts, null, 2))
  } catch (error) {
    console.error('Error:', error)
  } finally {
    await prisma.$disconnect()
  }
}

checkSaleProducts()