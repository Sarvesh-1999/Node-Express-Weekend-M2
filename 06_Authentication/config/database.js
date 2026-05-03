import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Database connected successfully ✅");
  } catch (error) {
    console.log("Database Connection Failed ❌");
    console.log(error);
    process.exit(1);
  }
};
