const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function resetAdminPassword() {
  try {
    // Hash new password
    const newPassword = 'admin123';
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

    // Update admin password
    const updatedAdmin = await prisma.admin.update({
      where: { username: 'admin' },
      data: { password: hashedPassword },
    });

    console.log('🎉 Admin password reset successfully!');
    console.log('');
    console.log('🔐 Login Credentials:');
    console.log('👤 Username: admin');
    console.log('🔑 Password: admin123');
    console.log('📧 Email: admin@store.com');
    console.log('');
    console.log('🚀 Login at: http://192.168.1.37:5173/admin/login');

  } catch (error) {
    console.error('❌ Error resetting password:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

resetAdminPassword();