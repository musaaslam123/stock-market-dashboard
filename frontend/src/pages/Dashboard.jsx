import { useState } from "react";

import Navbar from "../components/Navbar";
import Watchlist from "../components/Watchlist";
import CandlestickChart from "../components/CandlestickChart";
import SentimentToggle from "../components/SentimentToggle";
import Portfolio from "../components/Portfolio";
import AlertForm from "../components/AlertForm";
import AlertList from "../components/AlertList";
import Notification from "../components/Notification";

const initialStocks = [
  { symbol: "AAPL", price: 195.42, change: 1.24, sentiment: "Bullish" },
  { symbol: "TSLA", price: 248.50, change: -2.15, sentiment: "Bearish" },
  { symbol: "MSFT", price: 420.32, change: 0.82, sentiment: "Bullish" }
];

const history = {
  AAPL: [
    { time: "2026-12-01", open: 180, high: 185, low: 178, close: 183 },
    { time: "2026-12-02", open: 183, high: 187, low: 180, close: 181 },
    { time: "2026-12-03", open: 181, high: 190, low: 179, close: 188 },
    { time: "2026-12-04", open: 188, high: 192, low: 184, close: 186 },
    { time: "2026-12-07", open: 186, high: 198, low: 185, close: 195 }
  ],
  TSLA: [
    { time: "2026-12-01", open: 260, high: 265, low: 255, close: 258 },
    { time: "2026-12-02", open: 258, high: 262, low: 250, close: 253 },
    { time: "2026-12-03", open: 253, high: 259, low: 245, close: 248 }
  ],
  MSFT: [
    { time: "2026-12-01", open: 400, high: 410, low: 395, close: 408 },
    { time: "2026-12-02", open: 408, high: 415, low: 405, close: 412 },
    { time: "2026-12-03", open: 412, high: 425, low: 410, close: 420 }
  ]
};

const emptyHistory = [];

export default function Dashboard() {

  const [stocks, setStocks] = useState(initialStocks);
  const [selectedSymbol, setSelectedSymbol] = useState("AAPL");
  const [sentimentEnabled, setSentimentEnabled] = useState(false);

  const [holdings, setHoldings] = useState([
    {
      id: 1,
      symbol: "AAPL",
      quantity: 10,
      entryPrice: 180,
      currentPrice: 195.42,
      profitLoss: 154.20,
      returnPercent: 8.57
    }
  ]);

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      symbol: "AAPL",
      targetPrice: 190,
      condition: "below",
      triggered: false
    },
    {
      id: 2,
      symbol: "TSLA",
      targetPrice: 240,
      condition: "above",
      triggered: true
    }
  ]);

  const [dismissedIds, setDismissedIds] = useState([]);

  const notifications = alerts.filter(
    (alert) => alert.triggered && !dismissedIds.includes(alert.id)
  );

  // Watchlist handlers
  const addStock = (symbol) => {
    if (!symbol || stocks.some((s) => s.symbol === symbol)) return;

    setStocks((prev) => [
      ...prev,
      { symbol, price: 0, change: 0, sentiment: null }
    ]);

    setSelectedSymbol(symbol);
  };

  const removeStock = (symbol) => {
    const remaining = stocks.filter((s) => s.symbol !== symbol);

    setStocks(remaining);

    if (selectedSymbol === symbol) {
      setSelectedSymbol(remaining[0]?.symbol || null);
    }
  };

  // Portfolio handlers
  const addHolding = (holding) => {
    setHoldings((prev) => [
      ...prev,
      {
        ...holding,
        id: crypto.randomUUID(),
        currentPrice: null,
        profitLoss: null,
        returnPercent: null
      }
    ]);
  };

  const removeHolding = (id) => {
    setHoldings((prev) => prev.filter((h) => h.id !== id));
  };

  // Alert handlers
  const addAlert = (alert) => {
    setAlerts((prev) => [
      ...prev,
      {
        ...alert,
        id: crypto.randomUUID(),
        triggered: false
      }
    ]);
  };

  const removeAlert = (id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const dismissNotification = (id) => {
    setDismissedIds((prev) => [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar isConnected={false} />

      <Notification
        notifications={notifications}
        onDismiss={dismissNotification}
      />

      <main className="max-w-[1600px] mx-auto p-4 lg:p-6">

        <div className="mb-5">
          <h1 className="text-2xl font-bold">Market Overview</h1>

          <p className="text-sm text-slate-400">
            Monitor stocks, manage your portfolio and track price alerts.
          </p>

          <p className="text-xs text-yellow-400 mt-2">
            Demo mode — displaying sample market data
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-6">

          {/* Left Sidebar */}
          <aside className="space-y-4">

            <Watchlist
              stocks={stocks}
              selectedSymbol={selectedSymbol}
              sentimentEnabled={sentimentEnabled}
              onSelect={setSelectedSymbol}
              onAdd={addStock}
              onRemove={removeStock}
            />

            <AlertList
              alerts={alerts}
              onRemove={removeAlert}
            />

          </aside>

          {/* Main Dashboard */}
          <section className="min-w-0 space-y-6">

            <SentimentToggle
              enabled={sentimentEnabled}
              onToggle={setSentimentEnabled}
            />

            <CandlestickChart
              symbol={selectedSymbol}
              data={history[selectedSymbol] || emptyHistory}
            />

            <Portfolio
              holdings={holdings}
              onAdd={addHolding}
              onRemove={removeHolding}
            />

            <AlertForm
              selectedSymbol={selectedSymbol}
              onAdd={addAlert}
            />

          </section>

        </div>

      </main>

      <footer className="border-t border-slate-800 p-4 text-center text-xs text-slate-500">
        MarketPulse | Stock Market Dashboard
      </footer>

    </div>
  );
}