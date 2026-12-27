import mongoose from "mongoose";
import 'dotenv/config';

export const connectToMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Successfully connected to MongoDB!");
    console.log("Database Name:", mongoose.connection.name);
  } catch (err) {
    console.error("MongoDB connection failed: ", err.messsage);
    process.exit(1);
  }
}