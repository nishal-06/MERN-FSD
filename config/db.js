
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;

    console.log("MongoDB URI loaded:", Boolean(uri));
    
    const conn = await mongoose.connect(uri);

    console.log("MongoDB Connected:", conn.connection.host);

  } catch (error) {
    console.error("Database Connection Error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
