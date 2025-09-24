import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { Admin } from '../models/User';

const MONGODB_URI = 'mongodb://localhost:27017/vasp';

async function createAdmin() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const adminData = {
      username: 'admin',
      email: 'admin@vasp.com',
      password: 'admin123', // Change this to a secure password
    };

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: adminData.email });
    if (existingAdmin) {
      console.log('Admin already exists');
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(adminData.password, 12);

    // Create admin
    const admin = new Admin({
      username: adminData.username,
      email: adminData.email,
      password: hashedPassword,
    });

    await admin.save();
    console.log('Admin created successfully');
    console.log('Email: admin@vasp.com');
    console.log('Password: admin123');
  } catch (error) {
    console.error('Error creating admin:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

createAdmin();
