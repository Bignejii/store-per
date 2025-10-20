const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function testAdminLogin() {
  try {
    // Get admin user
    const admin = await prisma.admin.findUnique({
      where: { username: 'admin' }
    });

    if (!admin) {
      console.log('❌ No admin user found');
      return;
    }

    console.log('👤 Admin found:');
    console.log('- Username:', admin.username);
    console.log('- Email:', admin.email);
    console.log('- Created:', admin.createdAt);
    
    // Test password
    const testPasswords = ['admin123', 'admin', 'password', '123456'];
    
    console.log('\n🔐 Testing passwords...');
    for (const testPassword of testPasswords) {
      const isMatch = await bcrypt.compare(testPassword, admin.password);
      console.log(`- "${testPassword}": ${isMatch ? '✅ MATCH' : '❌ No match'}`);
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

testAdminLogin();