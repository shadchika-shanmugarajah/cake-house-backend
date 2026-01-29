require('dotenv').config({ path: `${__dirname}/../.env` });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const AdminUser = require('../models/AdminUser');

const connectMongoDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    
    if (!mongoURI) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB connected!');
    
    return mongoose.connection;
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

const seedAdmin = async () => {
  await connectMongoDB();

  try {
    const adminEmail = 'admin@gmail.com';
    const adminPassword = 'admin123';

    // Check if admin already exists
    const existingAdmin = await AdminUser.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log('✅ Admin already exists!');
      console.log('Email:', adminEmail);
      console.log('Password:', adminPassword);
      console.log('Stored in adminusers collection ✅');
      await mongoose.connection.close();
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    // Create new admin user
    const newAdmin = new AdminUser({
      name: 'Admin',
      email: 'admin@gmail.com',
      password: hashedPassword,
      phone: '1234567890',
      role: 'superadmin',
      permissions: ['manage_products', 'manage_orders', 'manage_users', 'manage_coupons', 'view_analytics'],
      status: 'active',
    });

    await newAdmin.save();

    console.log('✅ Admin user created successfully!');
    console.log('\nAdmin Login Credentials:');
    console.log('─────────────────────────');
    console.log('Email:', adminEmail);
    console.log('Password:', adminPassword);
    console.log('─────────────────────────\n');
    console.log('✅ Stored in adminusers collection');
    console.log('Database:', mongoose.connection.db.name);
    console.log('Collection:', AdminUser.collection.name);

  } catch (error) {
    console.error('❌ Error seeding admin user:', error);
  } finally {
    await mongoose.connection.close();
  }
};

seedAdmin();
