const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/agroteamarket';
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.log(`💡 Tip: If you have MongoDB installed locally, start the service with: net start MongoDB`);
    console.log(`💡 Or add your MongoDB Atlas connection URI to backend/.env (MONGO_URI=mongodb+srv://...)`);
  }
};

module.exports = connectDB;
