require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

console.log('Environment check:');
console.log('DATABASE_URL:', process.env.DATABASE_URL);
console.log('Current working directory:', process.cwd());

const prisma = new PrismaClient();

async function debug() {
  try {
    console.log('\n=== Checking Database Connection ===');
    
    // Test connection
    await prisma.$connect();
    console.log('✅ Connected to database successfully');
    
    // Check admin count
    const adminCount = await prisma.admin.count();
    console.log(`📊 Admin count: ${adminCount}`);
    
    if (adminCount > 0) {
      const admins = await prisma.admin.findMany();
      console.log('👤 Admin users:');
      admins.forEach(admin => {
        console.log(`  - ID: ${admin.id}, Username: ${admin.username}, Email: ${admin.email}`);
      });
    } else {
      console.log('❌ No admin users found in database');
    }
    
    // Check if database exists
    const result = await prisma.$queryRaw`SELECT DATABASE() as current_db`;
    console.log('🗄️ Current database:', result);
    
    // List all tables
    const tables = await prisma.$queryRaw`SHOW TABLES`;
    console.log('📋 Available tables:', tables);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

debug();