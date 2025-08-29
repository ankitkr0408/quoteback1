import express from "express";
import auth from "../middleware/auth";
import {
  createQuote,
  getAllQuotes,
  getQuotesByMood,
  updateQuote,
  deleteQuote,
} from "../controllers/quotecontroller";

const router = express.Router();

router.post("/", auth, createQuote);
router.get("/", getAllQuotes);
router.get("/mood/:mood", getQuotesByMood);
router.put("/:id", auth, updateQuote);
router.delete("/:id", auth, deleteQuote);

export default router;
