const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

// Load environment variables
dotenv.config();

const createAdminUser = async () => {
  try {
    const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
    if (!ADMIN_EMAIL?.trim() || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 16) {
      throw new Error('Set ADMIN_EMAIL and a unique ADMIN_PASSWORD of at least 16 characters.');
    }
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Check if admin user already exists
    const existingAdmin = await User.findOne({ role: 'admin' });
    
    if (existingAdmin) {
      console.log('Admin user already exists:');
      console.log('Email:', existingAdmin.email);
      console.log('Username:', existingAdmin.username);
      return;
    }

    // Create admin user
    const adminUser = new User({
      username: 'admin',
      email: ADMIN_EMAIL.trim(),
      password: ADMIN_PASSWORD,
      role: 'admin',
      fullName: 'System Administrator'
    });

    await adminUser.save();
    console.log('Admin created.');
  } catch (error) {
    process.exitCode = 1;
    console.error('❌ Error creating admin user:', error.message);
  } finally {
    // Close database connection
    await mongoose.connection.close();
    console.log('Database connection closed');

  }
};

// Run the script
createAdminUser();
