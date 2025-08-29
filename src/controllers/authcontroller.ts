import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user";

export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Email/password required" });

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashedPassword });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { expiresIn: "1d" });
    return res.status(201).json({ token, user: { email: user.email } });
  } catch {
    return res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { expiresIn: "1d" });
    return res.json({ token, user: { email: user.email } });
  } catch {
    return res.status(500).json({ message: "Server error" });
  }
};
//this is the controller for anonymous users without login 
export const anonymousUser = async (req: Request, res: Response) => {
  const { deviceId } = req.body;
  if (!deviceId) return res.status(400).json({ message: "Device ID required" });

  try {
    let user = await User.findOne({ deviceId });
    if (!user) {
      user = new User({ deviceId });
      await user.save();
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { expiresIn: "7d" });
    return res.json({ token, user: { deviceId: user.deviceId, email: user.email || null } });
  } catch {
    return res.status(500).json({ message: "Server error" });
  }
};
