import express from "express";
import { register, login, anonymousUser } from "../controllers/authcontroller";

const router = express.Router();
router.post("/register", register);
router.post("/login", login);
router.post("/anonymous", anonymousUser);
export default router;
