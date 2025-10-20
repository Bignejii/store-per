import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // Clear existing data
  await prisma.product.deleteMany()

  const perfumeImageUrl = "https://images.unsplash.com/photo-1610461888750-10bfc601b874?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=798"

  // Seed products
  await prisma.product.createMany({
    data: [
      {
        name: "Blue de Chanel",
        price: 120.00,
        description: "An aromatic woody fragrance for the man who defies convention.",
        image: perfumeImageUrl,
        category: "MEN",
        isBestSeller: true
      },
      {
        name: "La Vie Est Belle Lancôme",
        price: 135.00,
        description: "A sweet floral fragrance representing freedom and happiness.",
        image: perfumeImageUrl,
        category: "WOMEN",
        isBestSeller: true
      },
      // ...other products with same image URL
    ]
  })

  console.log('Products have been seeded successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })