"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const app_1 = __importDefault(require("./app"));
dotenv_1.default.config();
const PORT = process.env.PORT || 5000;
// Start server regardless of initial DB state
app_1.default.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
// Connect to MongoDB with simple retry logic
const connectWithRetry = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield mongoose_1.default.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log("✅ MongoDB Connected");
    }
    catch (err) {
        console.error("❌ MongoDB connection error:", err);
        setTimeout(connectWithRetry, 10000);
    }
});
if (process.env.MONGO_URI) {
    void connectWithRetry();
}
else {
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
