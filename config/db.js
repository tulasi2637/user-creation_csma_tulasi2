const mongoose = require("mongoose");
const dns=require("dns")
dns.setServers(["8.8.8.8","8.8.4.4"])
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGO_URI || "mongodb+srv://mvstulasi509_db_user:mvstulasi@cluster0.1a41sav.mongodb.net/tulasi"
    );
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
