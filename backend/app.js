import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import stockRoutes from "./routes/stockRoutes.js";

dotenv.config();

const app = express();

app.use(helmet());

app.use(cors({
  origin: process.env.FRONTEND_URL
}));

app.use(express.json({ limit: "100kb" }));

app.use("/api", rateLimit({
  windowMs: 60 * 1000,
  max: 120
}));

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "MarketPulse API is running"
  });
});
app.use("/api/stocks", stockRoutes);
export default app;