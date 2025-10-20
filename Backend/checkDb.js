const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkDatabase() {
  try {
    console.log('Checking admin users...');
    const admins = await prisma.admin.findMany();
    console.log('Admin users found:', admins);
    
    console.log('\nChecking products...');
    const products = await prisma.product.count();
    console.log('Products count:', products);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkDatabase();