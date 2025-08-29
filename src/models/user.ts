import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  deviceId: { type: String, unique: true, sparse: true }, // For anonymous users
});

export default mongoose.model("User", UserSchema);
