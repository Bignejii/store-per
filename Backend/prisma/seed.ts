import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // Clear existing data
  await prisma.product.deleteMany()
  await prisma.admin.deleteMany()

  const perfumeImageUrl = "https://images.unsplash.com/photo-1610461888750-10bfc601b874?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=798"

  // Create admin user
  await prisma.admin.create({
    data: {
      username: 'admin',
      email: 'admin@store.com', 
      password: '$2b$10$mQ7QGLEjOF5KjxjXvZj0wuE8Y8kP5Xw4F2uP7Gx3L9sT6vU4n2m1e' // 'admin123' hashed
    }
  })

  // Seed products
  await prisma.product.createMany({
    data: [
      {
        name: "Blue de Chanel",
        price: 120.00,
        originalPrice: 150.00,
        discountPercent: 20,
        isOnSale: true,
        description: "An aromatic woody fragrance for the man who defies convention.",
        image: perfumeImageUrl,
        category: "MEN",
        isBestSeller: true
      },
      {
        name: "La Vie Est Belle Lancôme",
        price: 135.00,
        originalPrice: 180.00,
        discountPercent: 25,
        isOnSale: true,
        description: "A sweet floral fragrance representing freedom and happiness.",
        image: perfumeImageUrl,
        category: "WOMEN",
        isBestSeller: true
      },
      {
        name: "Acqua di Gio Giorgio Armani",
        price: 95.00,
        description: "A fresh aquatic scent inspired by the Mediterranean sea.",
        image: perfumeImageUrl,
        category: "MEN",
        isBestSeller: true
      },
      {
        name: "Good Girl Carolina Herrera",
        price: 89.60,
        originalPrice: 112.00,
        discountPercent: 20,
        isOnSale: true,
        description: "A sophisticated fragrance with notes of jasmine and cocoa.",
        image: perfumeImageUrl,
        category: "WOMEN",
        isBestSeller: false
      },
      {
        name: "Sauvage Dior",
        price: 120.00,
        originalPrice: 150.00,
        discountPercent: 20,
        isOnSale: true,
        description: "Raw freshness with powerful woody trail.",
        image: perfumeImageUrl,
        category: "MEN",
        isBestSeller: true
      },
      {
        name: "Black Opium YSL",
        price: 128.00,
        description: "The sensual coffee and vanilla women's perfume.",
        image: perfumeImageUrl,
        category: "WOMEN",
        isBestSeller: true
      }
    ]
  })

  console.log('Database has been seeded')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })