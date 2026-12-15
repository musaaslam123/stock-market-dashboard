import express from "express";
import { fetchQuote } from "../controller/stockController.js";

const router = express.Router();

router.get("/quote/:symbol", fetchQuote);

export default router;