const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Product = require('../models/Product');

const seedUsers = async () => {
  try {
    // Clear existing users
    await User.deleteMany({});

    // Create admin user
    const adminUser = new User({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@gmail.com',
  // Let the model's pre-save hook hash this plaintext password
  password: '123456',
      role: 'admin',
      isEmailVerified: true,
      phoneNumber: '+1234567890',
      address: {
        street: '123 Admin Street',
        city: 'Admin City',
        state: 'AC',
        zipCode: '12345',
        country: 'USA'
      }
    });

    // Create regular user
    const regularUser = new User({
      firstName: 'Regular',
      lastName: 'User',
      email: 'user@gmail.com',
  // Let the model's pre-save hook hash this plaintext password
  password: '123456',
      role: 'user',
      isEmailVerified: true,
      phoneNumber: '+1987654321',
      address: {
        street: '456 User Avenue',
        city: 'User City',
        state: 'UC',
        zipCode: '67890',
        country: 'USA'
      }
    });

    await adminUser.save();
    await regularUser.save();

    console.log('✅ Sample users created successfully');
    console.log('👤 Admin: admin@gmail.com / 123456');
    console.log('👤 User: user@gmail.com / 123456');

  } catch (error) {
    console.error('❌ Error seeding users:', error);
  }
};

const seedProducts = async () => {
  try {
    // Clear existing products
    await Product.deleteMany({});

    // Get admin user for createdBy field
    const admin = await User.findOne({ email: 'admin@gmail.com' });
    if (!admin) {
      throw new Error('Admin user not found. Please seed users first.');
    }

    const sampleProducts = [
      {
        name: 'Premium Running Shoes',
        description: 'High-performance running shoes with advanced cushioning technology. Perfect for long-distance running and daily training.',
        price: 129.99,
        category: 'Footwear',
        brand: 'SportsFit Pro',
        images: [{
          public_id: 'running-shoes',
          url: 'https://via.placeholder.com/400x400?text=Running+Shoes'
        }],
        sizes: ['7', '8', '9', '10', '11', '12'],
        createdBy: admin._id,
        colors: ['Black', 'White', 'Blue', 'Red'],
        stock: 50,
        features: ['Breathable mesh upper', 'Advanced cushioning', 'Durable rubber outsole'],
        specifications: {
          weight: '250g',
          material: 'Synthetic and mesh',
          sole: 'Rubber'
        },
        tags: ['running', 'shoes', 'sports', 'fitness'],
        isActive: true,
        isFeatured: true
      },
      {
        name: 'Professional Yoga Mat',
        description: 'Non-slip yoga mat made from eco-friendly materials. Perfect for yoga, pilates, and meditation practices.',
        price: 39.99,
        category: 'Yoga Wear',
        brand: 'ZenFit',
        images: [{
          public_id: 'yoga-mat',
          url: 'https://via.placeholder.com/400x400?text=Yoga+Mat'
        }],
        colors: ['Purple', 'Green', 'Pink', 'Blue'],
        createdBy: admin._id,
        stock: 75,
        features: ['Non-slip surface', 'Eco-friendly material', 'Easy to clean'],
        specifications: {
          dimensions: '183cm x 61cm x 6mm',
          material: 'TPE',
          weight: '900g'
        },
        tags: ['yoga', 'fitness', 'mat', 'exercise'],
        isActive: true,
        isFeatured: true
      },
      {
        name: 'Official Basketball',
        description: 'Official size basketball suitable for indoor and outdoor play. Durable and long-lasting.',
        price: 29.99,
        category: 'Accessories',
        brand: 'HoopMaster',
        images: [{
          public_id: 'basketball',
          url: 'https://via.placeholder.com/400x400?text=Basketball'
        }],
        colors: ['Orange', 'Black'],
        createdBy: admin._id,
        stock: 30,
        features: ['Official size and weight', 'Indoor/outdoor use', 'Durable construction'],
        specifications: {
          size: 'Official (Size 7)',
          material: 'Composite leather',
          weight: '600g'
        },
        tags: ['basketball', 'sports', 'outdoor', 'team'],
        isActive: true,
        isFeatured: true
      },
      {
        name: 'Adjustable Dumbbells Set',
        description: 'Complete set of adjustable dumbbells from 5kg to 25kg each. Perfect for home workouts.',
        price: 199.99,
        category: 'Gym Equipment',
        brand: 'PowerFit',
        images: [{
          public_id: 'dumbbells',
          url: 'https://via.placeholder.com/400x400?text=Dumbbells'
        }],
        colors: ['Black', 'Silver'],
        createdBy: admin._id,
        stock: 15,
        features: ['Adjustable weight', 'Compact design', 'Non-slip grip'],
        specifications: {
          weightRange: '5kg - 25kg each',
          material: 'Cast iron with rubber coating',
          adjustmentType: 'Quick-lock system'
        },
        tags: ['weights', 'dumbbells', 'strength', 'home-gym'],
        isActive: true,
        isFeatured: false
      },
      {
        name: 'Wireless Sports Headphones',
        description: 'Sweat-resistant wireless headphones perfect for workouts and sports activities.',
        price: 79.99,
        category: 'Accessories',
        brand: 'AudioFit',
        images: [{
          public_id: 'headphones',
          url: 'https://via.placeholder.com/400x400?text=Headphones'
        }],
        colors: ['Black', 'White', 'Blue', 'Red'],
        createdBy: admin._id,
        stock: 40,
        features: ['Wireless connectivity', 'Sweat-resistant', '8-hour battery life'],
        specifications: {
          batteryLife: '8 hours',
          connectivity: 'Bluetooth 5.0',
          waterRating: 'IPX4'
        },
        tags: ['headphones', 'wireless', 'sports', 'audio'],
        isActive: true,
        isFeatured: false
      }
    ];

    await Product.insertMany(sampleProducts);
    console.log('✅ Sample products created successfully');

  } catch (error) {
    console.error('❌ Error seeding products:', error);
  }
};

const seedDatabase = async () => {
  try {
    await seedUsers();
    await seedProducts();
    console.log('🎉 Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};

// Run seeding if called directly
if (require.main === module) {
  const { connectDB } = require('../config/database');
  connectDB().then(() => {
    seedDatabase().then(() => {
      console.log('Seeding completed, disconnecting...');
      mongoose.disconnect();
    });
  });
}

module.exports = { seedDatabase, seedUsers, seedProducts };
