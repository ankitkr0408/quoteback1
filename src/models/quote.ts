import mongoose from "mongoose";

const QuoteSchema = new mongoose.Schema({
  text: { type: String, required: true },
  author: { type: String, required: true },
  category: { type: String },
  mood: { type: String },
  imageUrl: { type: String },
});

export default mongoose.model("Quote", QuoteSchema);
