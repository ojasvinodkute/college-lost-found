// backend/createTestUser.js
// Run this once to create a test user: node createTestUser.js

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    collegeId: String,
    phone: String,
    isVerified: Boolean,
    helperScore: Number,
    itemsReturned: Number,
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);

async function createTestUser() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/college-lost-found');
        console.log('MongoDB Connected');

        // Check if admin user already exists
        const existingUser = await User.findOne({ email: 'admin@test.com' });
        if (existingUser) {
            console.log('✅ Test admin user already exists!');
            console.log('\n--- Login Credentials ---');
            console.log('Email: admin@test.com');
            console.log('Password: admin123');
            console.log('------------------------\n');
            process.exit(0);
        }

        // Create admin test user
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);

        const adminUser = new User({
            name: 'Admin User',
            email: 'admin@test.com',
            password: hashedPassword,
            collegeId: 'ADMIN001',
            phone: '1234567890',
            isVerified: true,
            helperScore: 100,
            itemsReturned: 10
        });

        await adminUser.save();

        console.log('✅ Test admin user created successfully!');
        console.log('\n--- Login Credentials ---');
        console.log('Email: test@mmcoe.edu.in');
        console.log('Password: admin123');
        console.log('------------------------\n');
        console.log('Now you can login without registration!');

        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

createTestUser();