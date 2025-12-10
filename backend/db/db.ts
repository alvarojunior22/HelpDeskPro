import mongoose from "mongoose";
import dotenv from "dotenv";

// Cargar variables desde backend/.env.local
dotenv.config({ path: "./backend/.env.local" });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Missing MONGODB_URI in .env.local");
}

declare global {
  var mongooseConn: typeof mongoose | null;
}

export const connectDB = async () => {
  if (global.mongooseConn) {
    return global.mongooseConn;
  }

  try {
    const conn = await mongoose.connect(MONGODB_URI);
    global.mongooseConn = conn;
    console.log("MongoDB conectado");
    return conn;
  } catch (error) {
    console.error("Error conectando a MongoDB:", error);
    throw error;
  }
};
