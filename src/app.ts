import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import quotesRoutes from "./routes/quote";
import moodsRoutes from "./routes/mood";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/quotes", quotesRoutes);
app.use("/api/moods", moodsRoutes);

export default app;
