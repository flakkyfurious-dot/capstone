import mongoose from "mongoose";

// Connects to MongoDB using the connection string in MONGO_URI.
// Works with a local MongoDB instance or a hosted MongoDB Atlas cluster --
// the app code below never needs to know which one you're using.
const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error("MONGO_URI is not set. Add it to your .env file.");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

export default connectDB;
