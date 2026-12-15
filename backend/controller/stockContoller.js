import { getQuote } from "../services/marketDataService.js";

export async function fetchQuote(req, res) {
  try {
    const symbol = req.params.symbol.toUpperCase();

    if (!/^[A-Z0-9.-]{1,20}$/.test(symbol)) {
      return res.status(400).json({
        message: "Invalid stock symbol"
      });
    }

    const stock = await getQuote(symbol);

    res.json(stock);
  } catch (error) {
    res.status(502).json({
      message: "Unable to fetch stock data"
    });
  }
}