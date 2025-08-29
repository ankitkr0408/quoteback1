import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./app";

dotenv.config();

const PORT = process.env.PORT || 5000;

// Start server regardless of initial DB state
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));

// Connect to MongoDB with simple retry logic
const connectWithRetry = async (): Promise<void> => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    setTimeout(connectWithRetry, 10000);
  }
};

if (process.env.MONGO_URI) {
  void connectWithRetry();
} else {
  console.warn("⚠️ MONGO_URI not set. Server started without database connection.");
}

// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import app from "./app";

// dotenv.config();

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server started on http://localhost:${PORT}`);
// });

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI as string);
//     console.log("MongoDB connected");
//   } catch (error) {
//     console.error("MongoDB connection error:", error);
//     process.exit(1);
//   }
// };

// if (process.env.MONGO_URI) {
//   void connectDB();
// } else {
//   console.warn("MONGO_URI not found. Please add to .env");
// }
