import mongoose from "mongoose";

import { env } from "../config/env";

export const connectDatabase = async () => {
  mongoose.set("strictQuery", true);
  try {
    await mongoose.connect(env.mongoUri);
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.warn(
      "⚠️  MongoDB connection failed. API will run but database operations will fail.",
      error instanceof Error ? error.message : "Unknown error"
    );
    // Allow API to start even if MongoDB is not available
    // This is useful for development and testing without database setup
  }
};
