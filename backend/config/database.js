const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod;

const connectDB = async () => {
  try {
    if (process.env.NODE_ENV === 'development' && !process.env.MONGODB_URI.includes('mongodb+srv')) {
      // Use in-memory MongoDB for development
      mongod = await MongoMemoryServer.create({
        instance: {
          dbName: 'sportsfit-ecommerce'
        }
      });
      const uri = mongod.getUri();
      console.log('🔄 Using MongoDB Memory Server for development');
      
      const conn = await mongoose.connect(uri);
      console.log('✅ MongoDB Memory Server connected successfully');
      console.log('📍 Connected to:', conn.connection.host);
    } else {
      // Use cloud MongoDB for production
      const conn = await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      });
      console.log('✅ MongoDB connected successfully');
      console.log('📍 Connected to:', conn.connection.host);
    }
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    
    if (process.env.NODE_ENV === 'development') {
      console.log('🔄 Falling back to MongoDB Memory Server...');
      try {
        mongod = await MongoMemoryServer.create({
          instance: {
            dbName: 'sportsfit-ecommerce'
          }
        });
        const uri = mongod.getUri();
        const conn = await mongoose.connect(uri);
        console.log('✅ MongoDB Memory Server connected successfully (fallback)');
        console.log('📍 Connected to:', conn.connection.host);
      } catch (fallbackError) {
        console.error('❌ Failed to connect to MongoDB Memory Server:', fallbackError.message);
        process.exit(1);
      }
    } else {
      console.log('🔄 Retrying connection in 5 seconds...');
      setTimeout(connectDB, 5000);
    }
  }
};

const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    if (mongod) {
      await mongod.stop();
    }
  } catch (error) {
    console.error('Error disconnecting from database:', error);
  }
};

module.exports = { connectDB, disconnectDB };
