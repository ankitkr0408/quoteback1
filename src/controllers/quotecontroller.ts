import { Request, Response } from "express";
import Quote from "../models/quote";

export const createQuote = async (req: Request, res: Response) => {
  try {
    const quote = new Quote(req.body);
    await quote.save();
    res.status(201).json(quote);
  } catch {
    res.status(500).json({ message: "Error creating quote" });
  }
};

export const getAllQuotes = async (req: Request, res: Response) => {
  try {
    const quotes = await Quote.find();
    res.json(quotes);
  } catch {
    res.status(500).json({ message: "Error fetching quotes" });
  }
};

export const getQuotesByMood = async (req: Request, res: Response) => {
  try {
    const quotes = await Quote.find({ mood: req.params.mood });
    res.json(quotes);
  } catch {
    res.status(500).json({ message: "Error fetching quotes for mood" });
  }
};

export const updateQuote = async (req: Request, res: Response) => {
  try {
    const quote = await Quote.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(quote);
  } catch {
    res.status(500).json({ message: "Error updating quote" });
  }
};

export const deleteQuote = async (req: Request, res: Response) => {
  try {
    await Quote.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch {
    res.status(500).json({ message: "Error deleting quote" });
  }
};
