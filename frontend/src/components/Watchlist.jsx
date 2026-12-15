import { useState } from "react";
import { Plus } from "lucide-react";
import StockCard from "./StockCard";

export default function Watchlist({
  stocks,
  selectedSymbol,
  sentimentEnabled,
  onSelect,
  onAdd,
  onRemove
}) {
  const [symbol, setSymbol] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!symbol.trim()) return;

    onAdd(symbol.trim().toUpperCase());
    setSymbol("");
  };

  return (
    <aside className="bg-slate-900 p-4 rounded-xl">

      <h2 className="text-xl font-bold mb-4">
        Watchlist
      </h2>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          placeholder="Enter ticker"
          className="w-full min-w-0 bg-slate-800 border border-slate-700 rounded-lg p-2 outline-none"
        />

        <button
          type="submit"
          aria-label="Add stock"
          className="bg-emerald-600 hover:bg-emerald-700 p-2 rounded-lg"
        >
          <Plus size={20} />
        </button>
      </form>

      <div className="space-y-3">
        {stocks.map((stock) => (
          <StockCard
            key={stock.symbol}
            stock={stock}
            selected={selectedSymbol === stock.symbol}
            sentimentEnabled={sentimentEnabled}
            onSelect={onSelect}
            onRemove={onRemove}
          />
        ))}

        {stocks.length === 0 && (
          <p className="text-slate-400 text-sm">
            Your watchlist is empty.
          </p>
        )}
      </div>

    </aside>
  );
}