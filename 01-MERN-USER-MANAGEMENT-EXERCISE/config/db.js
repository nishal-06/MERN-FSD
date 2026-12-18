const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/user_management";

  try {
    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    // Keep the server alive so /health still answers; DB routes will return 500 until MongoDB is reachable.
    console.error("MongoDB connection failed:", error.message);
  }
};

module.exports = connectDB;
