require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function showAdminTable() {
  try {
    console.log('=== ADMIN TABLE CONTENTS ===\n');
    
    // Show table structure
    const structure = await prisma.$queryRaw`DESCRIBE admin`;
    console.log('📋 Table Structure:');
    console.table(structure);
    
    // Show all records with raw SQL
    const records = await prisma.$queryRaw`SELECT * FROM admin`;
    console.log('\n📄 All Records:');
    console.table(records);
    
    // Count records
    const count = await prisma.$queryRaw`SELECT COUNT(*) as total FROM admin`;
    console.log('\n📊 Total Records:', count[0].total);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

showAdminTable();