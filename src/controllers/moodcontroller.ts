import { Request, Response } from "express";
import Mood from "../models/mood";

export const createMood = async (req: Request, res: Response) => {
  try {
    const mood = new Mood(req.body);
    await mood.save();
    res.status(201).json(mood);
  } catch {
    res.status(500).json({ message: "Error creating mood" });
  }
};

export const getAllMoods = async (req: Request, res: Response) => {
  try {
    const moods = await Mood.find();
    res.json(moods);
  } catch {
    res.status(500).json({ message: "Error fetching moods" });
  }
};

export const updateMood = async (req: Request, res: Response) => {
  try {
    const mood = await Mood.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(mood);
  } catch {
    res.status(500).json({ message: "Error updating mood" });
  }
};

export const deleteMood = async (req: Request, res: Response) => {
  try {
    await Mood.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch {
    res.status(500).json({ message: "Error deleting mood" });
  }
};
