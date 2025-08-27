const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Product = require('../models/Product');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sportsfit-ecommerce');

// Sample data
const users = [
  {
    name: 'Admin User',
    email: 'admin@sportsfit.com',
    password: 'admin123',
    role: 'admin',
    isActive: true
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'user',
    isActive: true
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    role: 'user',
    isActive: true
  }
];

const products = [
  {
    name: 'Premium Yoga Mat',
    description: 'High-quality non-slip yoga mat perfect for all types of yoga practice. Made from eco-friendly materials with excellent grip and cushioning.',
    price: 79.99,
    discountPrice: 59.99,
    category: 'Yoga Wear',
    subcategory: 'Accessories',
    brand: 'ZenFlow',
    sizes: ['One Size'],
    colors: ['Purple', 'Blue', 'Green', 'Pink'],
    images: [
      {
        public_id: 'yoga-mat-1',
        url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      }
    ],
    stock: 50,
    ratings: 4.8,
    numOfReviews: 124,
    features: ['Non-slip surface', 'Eco-friendly', '6mm thickness', 'Lightweight'],
    material: 'TPE (Thermoplastic Elastomer)',
    careInstructions: 'Wipe clean with damp cloth',
    weight: 1.2,
    isFeatured: true,
    tags: ['yoga', 'mat', 'exercise', 'meditation']
  },
  {
    name: 'Athletic Performance Tank Top',
    description: 'Moisture-wicking tank top designed for high-intensity workouts. Features breathable fabric and comfortable fit.',
    price: 34.99,
    discountPrice: 24.99,
    category: 'Sports Wear',
    subcategory: 'Tops',
    brand: 'FitCore',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Navy', 'Red'],
    images: [
      {
        public_id: 'tank-top-1',
        url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      }
    ],
    stock: 75,
    ratings: 4.5,
    numOfReviews: 89,
    features: ['Moisture-wicking', 'Quick-dry', 'Breathable', 'Lightweight'],
    material: '85% Polyester, 15% Spandex',
    careInstructions: 'Machine wash cold, tumble dry low',
    weight: 0.2,
    isFeatured: true,
    tags: ['tank top', 'workout', 'athletic', 'performance']
  },
  {
    name: 'Running Shorts Pro',
    description: 'Professional-grade running shorts with built-in compression liner and multiple pockets for essentials.',
    price: 49.99,
    category: 'Running Gear',
    subcategory: 'Bottoms',
    brand: 'RunFast',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Navy', 'Charcoal'],
    images: [
      {
        public_id: 'running-shorts-1',
        url: 'https://images.unsplash.com/photo-1506629905607-92b8b7fa1ae0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      }
    ],
    stock: 60,
    ratings: 4.7,
    numOfReviews: 156,
    features: ['Compression liner', 'Multiple pockets', 'Reflective details', 'Sweat-resistant'],
    material: '92% Polyester, 8% Elastane',
    careInstructions: 'Machine wash cold, hang dry',
    weight: 0.3,
    isFeatured: false,
    tags: ['running', 'shorts', 'compression', 'athletic']
  },
  {
    name: 'Wireless Sport Earbuds',
    description: 'Sweat-resistant wireless earbuds designed for active lifestyles. Crystal clear sound with secure fit.',
    price: 129.99,
    discountPrice: 99.99,
    category: 'Accessories',
    subcategory: 'Electronics',
    brand: 'SoundFit',
    sizes: ['One Size'],
    colors: ['Black', 'White', 'Blue'],
    images: [
      {
        public_id: 'earbuds-1',
        url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      }
    ],
    stock: 30,
    ratings: 4.4,
    numOfReviews: 78,
    features: ['Wireless', 'Sweat-resistant', '8-hour battery', 'Noise cancellation'],
    material: 'Plastic and Silicone',
    careInstructions: 'Wipe with dry cloth only',
    weight: 0.05,
    isFeatured: true,
    tags: ['earbuds', 'wireless', 'sport', 'audio']
  },
  {
    name: 'Compression Sports Bra',
    description: 'High-support sports bra with moisture-wicking fabric. Perfect for intense workouts and running.',
    price: 39.99,
    discountPrice: 29.99,
    category: 'Sports Wear',
    subcategory: 'Intimates',
    brand: 'FlexFit',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Pink', 'Purple'],
    images: [
      {
        public_id: 'sports-bra-1',
        url: 'https://images.unsplash.com/photo-1506629905607-92b8b7fa1ae0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      }
    ],
    stock: 45,
    ratings: 4.6,
    numOfReviews: 203,
    features: ['High support', 'Moisture-wicking', 'Removable pads', 'Racerback design'],
    material: '87% Nylon, 13% Spandex',
    careInstructions: 'Hand wash cold, air dry',
    weight: 0.15,
    isFeatured: false,
    tags: ['sports bra', 'compression', 'support', 'workout']
  },
  {
    name: 'Cross Training Shoes',
    description: 'Versatile training shoes suitable for weightlifting, HIIT, and gym workouts. Stable heel and flexible forefoot.',
    price: 119.99,
    discountPrice: 89.99,
    category: 'Footwear',
    subcategory: 'Training',
    brand: 'PowerStep',
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Black/White', 'Grey/Blue', 'All Black'],
    images: [
      {
        public_id: 'training-shoes-1',
        url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      }
    ],
    stock: 25,
    ratings: 4.3,
    numOfReviews: 67,
    features: ['Stable heel', 'Flexible forefoot', 'Breathable mesh', 'Durable outsole'],
    material: 'Synthetic upper, rubber sole',
    careInstructions: 'Spot clean only',
    weight: 0.8,
    isFeatured: true,
    tags: ['shoes', 'training', 'cross training', 'gym']
  },
  {
    name: 'Yoga Leggings with Pockets',
    description: 'High-waisted yoga leggings with side pockets. Made from buttery-soft fabric with four-way stretch.',
    price: 54.99,
    discountPrice: 39.99,
    category: 'Yoga Wear',
    subcategory: 'Bottoms',
    brand: 'FlexFlow',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Olive', 'Burgundy'],
    images: [
      {
        public_id: 'yoga-leggings-1',
        url: 'https://images.unsplash.com/photo-1506629905607-92b8b7fa1ae0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      }
    ],
    stock: 80,
    ratings: 4.9,
    numOfReviews: 312,
    features: ['High-waisted', 'Side pockets', 'Four-way stretch', 'Squat-proof'],
    material: '87% Nylon, 13% Spandex',
    careInstructions: 'Machine wash cold, lay flat to dry',
    weight: 0.25,
    isFeatured: true,
    tags: ['leggings', 'yoga', 'pockets', 'high-waisted']
  },
  {
    name: 'Protein Shaker Bottle',
    description: 'BPA-free protein shaker with leak-proof lid and wire whisk ball. Perfect for pre and post-workout nutrition.',
    price: 19.99,
    discountPrice: 14.99,
    category: 'Accessories',
    subcategory: 'Bottles',
    brand: 'NutriShake',
    sizes: ['600ml'],
    colors: ['Black', 'Blue', 'Red', 'Clear'],
    images: [
      {
        public_id: 'shaker-bottle-1',
        url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      }
    ],
    stock: 100,
    ratings: 4.2,
    numOfReviews: 45,
    features: ['BPA-free', 'Leak-proof', 'Wire whisk ball', 'Measurement marks'],
    material: 'Tritan plastic',
    careInstructions: 'Dishwasher safe',
    weight: 0.2,
    isFeatured: false,
    tags: ['shaker', 'bottle', 'protein', 'nutrition']
  }
];

const seedData = async () => {
  try {
    console.log('🌱 Starting database seed...');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    console.log('🗑️  Cleared existing data');

    // Hash passwords for users
    for (let user of users) {
      const salt = await bcrypt.genSalt(12);
      user.password = await bcrypt.hash(user.password, salt);
    }

    // Create users
    const createdUsers = await User.insertMany(users);
    console.log(`👥 Created ${createdUsers.length} users`);

    // Add createdBy field to products (use admin user)
    const adminUser = createdUsers.find(user => user.role === 'admin');
    products.forEach(product => {
      product.createdBy = adminUser._id;
    });

    // Create products
    const createdProducts = await Product.insertMany(products);
    console.log(`📦 Created ${createdProducts.length} products`);

    console.log('✅ Database seeded successfully!');
    console.log('🔐 Admin credentials:');
    console.log('   Email: admin@sportsfit.com');
    console.log('   Password: admin123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedData();
