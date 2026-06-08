const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const {
      DB_HOST,
      DB_PORT,
      DB_NAME,
      DB_USER,
      DB_PASS
    } = process.env;

    // const uri = `mongodb://${DB_USER}:${DB_PASS}@${DB_HOST}:${DB_PORT}/${DB_NAME}?authSource=admin`;
    // const uri = `mongodb://localhost:27017/${DB_NAME}`;
    const uri = process.env.MONGO_URI || `mongodb://localhost:27017/${DB_NAME}`;
    await mongoose.connect(uri, {
      // Naye versions mein ye options default hote hain, par purane mein zaroori hain
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
      maxPoolSize: 100,
      minPoolSize: 20,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000
    });
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
