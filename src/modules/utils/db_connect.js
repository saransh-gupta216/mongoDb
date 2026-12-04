
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log(process.env.MONGODB_URL);
    
    await mongoose.connect(process.env.MONGODB_URL,{secureProtocol:true,directConnection:false});

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
  }
};

export default connectDB;
