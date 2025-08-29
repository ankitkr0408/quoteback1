import express from "express";
import auth from "../middleware/auth";
import {
  createMood,
  getAllMoods,
  updateMood,
  deleteMood,
} from "../controllers/moodcontroller";

const router = express.Router();

router.post("/", auth, createMood);
router.get("/", getAllMoods);
router.put("/:id", auth, updateMood);
router.delete("/:id", auth, deleteMood);

export default router;
