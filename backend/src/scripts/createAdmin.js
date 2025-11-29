require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

const createAdmin = async () => {
  try {
    await connectDB();

    const adminEmail = 'admin@gmail.com';
    const adminPassword = 'admin';

    // Hash password trước
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    // Kiểm tra xem admin đã tồn tại chưa
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log('⚠️  Tài khoản admin đã tồn tại!');
      console.log(`   Email: ${existingAdmin.email}`);
      console.log(`   Role: ${existingAdmin.role}`);
      
      // Cập nhật role và password (bypass validation)
      await User.findOneAndUpdate(
        { email: adminEmail },
        {
          role: 'admin',
          password: hashedPassword,
        },
        { runValidators: false }
      );
      console.log('✅ Đã cập nhật role thành admin và đặt lại mật khẩu');
    } else {
      // Tạo admin mới với password đã hash (bypass validation)
      const admin = await User.create({
        name: 'Administrator',
        email: adminEmail,
        password: hashedPassword, // Sử dụng password đã hash để bypass validation
        role: 'admin',
      });

      // Bỏ qua validation bằng cách set trực tiếp
      admin.password = hashedPassword;
      await admin.save({ validateBeforeSave: false });

      console.log('✅ Đã tạo tài khoản admin thành công!');
      console.log(`   Email: ${admin.email}`);
      console.log(`   Mật khẩu: ${adminPassword}`);
      console.log(`   Role: ${admin.role}`);
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi khi tạo admin:', error);
    process.exit(1);
  }
};

createAdmin();

