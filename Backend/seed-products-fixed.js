const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

const perfumeProducts = [
  // Men's Fragrances
  {
    name: "Bleu de Chanel Eau de Parfum",
    description: "A captivating blend of citrus, aromatic, and woody notes. Fresh and sophisticated.",
    price: 129.99,
    originalPrice: 159.99,
    discountPercent: 19,
    isOnSale: true,
    category: "men",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=500&fit=crop",
    orderCount: 45,
    isBestSeller: true
  },
  {
    name: "Dior Sauvage Eau de Toilette",
    description: "Raw and noble at the same time. Fresh bergamot and spicy pepper with ambroxan.",
    price: 98.50,
    originalPrice: 125.00,
    discountPercent: 21,
    isOnSale: true,
    category: "men",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=500&fit=crop",
    orderCount: 62,
    isBestSeller: true
  },
  {
    name: "Tom Ford Oud Wood",
    description: "Exotic rosewood, cardamom, and sandalwood. Smooth, rich, and distinctive.",
    price: 245.00,
    category: "luxury",
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59db9?w=400&h=500&fit=crop",
    orderCount: 28
  },
  {
    name: "Versace Eros",
    description: "Fresh mint, green apple, and lemon zest with tonka bean and geranium.",
    price: 75.99,
    originalPrice: 95.00,
    discountPercent: 20,
    isOnSale: true,
    category: "men",
    image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=500&fit=crop",
    orderCount: 38
  },
  
  // Women's Fragrances
  {
    name: "Chanel No. 5 Eau de Parfum",
    description: "The legendary fragrance with aldehydes, ylang-ylang, rose, and jasmine.",
    price: 135.00,
    category: "luxury",
    image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&h=500&fit=crop",
    orderCount: 55,
    isBestSeller: true
  },
  {
    name: "La Vie Est Belle Lancôme",
    description: "Sweet and sophisticated with iris, patchouli, and gourmand notes.",
    price: 89.99,
    originalPrice: 115.00,
    discountPercent: 22,
    isOnSale: true,
    category: "women",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=500&fit=crop",
    orderCount: 41,
    isBestSeller: true
  },
  {
    name: "Miss Dior Blooming Bouquet",
    description: "Fresh and tender with peony, rose, and white musk. Delicate and romantic.",
    price: 108.50,
    originalPrice: 130.00,
    discountPercent: 17,
    isOnSale: true,
    category: "women",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop",
    orderCount: 33
  },
  {
    name: "Viktor & Rolf Flowerbomb",
    description: "Explosive floral bouquet with jasmine, rose, catleya orchid, and patchouli.",
    price: 156.00,
    category: "women",
    image: "https://images.unsplash.com/photo-1544441892-794166f1e3be?w=400&h=500&fit=crop",
    orderCount: 29
  },
  {
    name: "Yves Saint Laurent Black Opium",
    description: "Addictive gourmand fragrance with coffee, vanilla, and white flowers.",
    price: 112.99,
    originalPrice: 140.00,
    discountPercent: 19,
    isOnSale: true,
    category: "women",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=500&fit=crop",
    orderCount: 47
  },

  // Unisex Fragrances
  {
    name: "Byredo Gypsy Water",
    description: "Aromatic blend of bergamot, lemon, pepper, and sandalwood. Modern nomadic spirit.",
    price: 180.00,
    category: "unisex",
    image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=500&fit=crop",
    orderCount: 22
  },
  {
    name: "Le Labo Santal 33",
    description: "Creamy sandalwood with cardamom, iris, and ambrox. Unisex modern classic.",
    price: 182.00,
    originalPrice: 210.00,
    discountPercent: 13,
    isOnSale: true,
    category: "unisex",
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59db9?w=400&h=500&fit=crop",
    orderCount: 31
  },
  {
    name: "Maison Margiela REPLICA Beach Walk",
    description: "Captures the memory of a stroll along the shore with coconut, salt, and musk.",
    price: 142.00,
    category: "unisex",
    image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&h=500&fit=crop",
    orderCount: 19
  },

  // Luxury/Premium Collection
  {
    name: "Creed Aventus",
    description: "Legendary fragrance with pineapple, birch, and musk. Symbol of strength and success.",
    price: 315.00,
    originalPrice: 365.00,
    discountPercent: 14,
    isOnSale: true,
    category: "luxury",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=500&fit=crop",
    orderCount: 18
  },
  {
    name: "Tom Ford Tobacco Vanille",
    description: "Rich blend of tobacco leaf, vanilla, cocoa, and dried fruits. Luxuriously warm.",
    price: 260.00,
    category: "luxury",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=500&fit=crop",
    orderCount: 15
  },
  {
    name: "Hermès Terre d'Hermès",
    description: "Mineral and woody essence with orange, flint, and cedar. Pure earth connection.",
    price: 125.00,
    category: "luxury",
    image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=500&fit=crop",
    orderCount: 26
  },

  // Additional Sale Items
  {
    name: "Calvin Klein CK One",
    description: "Fresh and clean unisex fragrance with citrus, green tea, and musk.",
    price: 24.99,
    originalPrice: 35.00,
    discountPercent: 29,
    isOnSale: true,
    category: "unisex",
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59db9?w=400&h=500&fit=crop",
    orderCount: 73,
    isBestSeller: true
  },
  {
    name: "Hugo Boss The Scent",
    description: "Masculine fragrance with ginger, lavender, and maninka fruit.",
    price: 55.99,
    originalPrice: 75.00,
    discountPercent: 25,
    isOnSale: true,
    category: "men",
    image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&h=500&fit=crop",
    orderCount: 34
  },
  {
    name: "Dolce & Gabbana Light Blue",
    description: "Mediterranean freshness with Sicilian cedar, apple, and bamboo.",
    price: 67.50,
    originalPrice: 85.00,
    discountPercent: 21,
    isOnSale: true,
    category: "women",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop",
    orderCount: 39
  },

  // Additional Best Sellers
  {
    name: "Giorgio Armani Acqua di Gio",
    description: "Fresh aquatic fragrance with marine notes and citrus. Timeless classic.",
    price: 82.00,
    category: "men",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=500&fit=crop",
    orderCount: 58,
    isBestSeller: true
  },
  {
    name: "Marc Jacobs Daisy",
    description: "Charming and whimsical with wild berries, violet leaves, and jasmine.",
    price: 78.50,
    originalPrice: 95.00,
    discountPercent: 17,
    isOnSale: true,
    category: "women",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop",
    orderCount: 52,
    isBestSeller: true
  }
]

async function seedProducts() {
  try {
    console.log('🌱 Starting to seed the database with perfume products...')
    
    // Clear existing products
    console.log('🗑️ Clearing existing products...')
    await prisma.product.deleteMany({})
    
    // Insert new products
    console.log('📦 Adding new perfume products...')
    
    for (const product of perfumeProducts) {
      await prisma.product.create({
        data: product
      })
      console.log(`✅ Added: ${product.name}`)
    }
    
    console.log(`\n🎉 Successfully seeded ${perfumeProducts.length} perfume products!`)
    
    // Show summary
    const totalProducts = await prisma.product.count()
    const saleProducts = await prisma.product.count({ where: { isOnSale: true } })
    const bestSellers = await prisma.product.count({ where: { isBestSeller: true } })
    const menProducts = await prisma.product.count({ where: { category: 'men' } })
    const womenProducts = await prisma.product.count({ where: { category: 'women' } })
    const unisexProducts = await prisma.product.count({ where: { category: 'unisex' } })
    const luxuryProducts = await prisma.product.count({ where: { category: 'luxury' } })
    
    console.log('\n📊 Database Summary:')
    console.log(`Total Products: ${totalProducts}`)
    console.log(`Sale Products: ${saleProducts}`)
    console.log(`Best Sellers: ${bestSellers}`)
    console.log(`Men's Fragrances: ${menProducts}`)
    console.log(`Women's Fragrances: ${womenProducts}`)
    console.log(`Unisex Fragrances: ${unisexProducts}`)
    console.log(`Luxury Collection: ${luxuryProducts}`)
    
  } catch (error) {
    console.error('❌ Error seeding database:', error)
  } finally {
    await prisma.$disconnect()
  }
}

// Run the seeding function
seedProducts()