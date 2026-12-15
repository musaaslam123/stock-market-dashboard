import axios from "axios";
import "dotenv/config";
import { getCache, setCache } from "../utils/cache.js";

const api = axios.create({
  baseURL: "https://finnhub.io/api/v1",
  timeout: 10000,
  headers: {
    "X-Finnhub-Token": process.env.FINNHUB_API_KEY
  }
});

export async function getQuote(symbol) {
  symbol = symbol.trim().toUpperCase();

  const key = `quote:${symbol}`;
  const cached = getCache(key);

  if (cached) return cached;

  const { data } = await api.get("/quote", {
    params: { symbol }
  });

  if (!data.c) {
    throw new Error("Stock data unavailable");
  }

  const stock = {
    symbol,
    price: data.c,
    change: data.dp,
    open: data.o,
    high: data.h,
    low: data.l,
    previousClose: data.pc
  };

  setCache(key, stock, 60000);

  return stock;
}