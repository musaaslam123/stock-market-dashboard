import { X } from "lucide-react";

export default function StockCard({
  stock,
  selected,
  sentimentEnabled,
  onSelect,
  onRemove
}) {
  const borderColor = sentimentEnabled
    ? stock.sentiment === "Bullish"
      ? "border-green-500"
      : stock.sentiment === "Bearish"
        ? "border-red-500"
        : "border-slate-700"
    : "border-slate-700";

  return (
    <div
      onClick={() => onSelect(stock.symbol)}
      className={`cursor-pointer rounded-lg border p-4
        ${borderColor}
        ${selected ? "bg-slate-700" : "bg-slate-900"}
        hover:bg-slate-800 transition`}
    >
      <div className="flex justify-between items-center">
        <h3 className="font-bold">{stock.symbol}</h3>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(stock.symbol);
          }}
          aria-label={`Remove ${stock.symbol}`}
        >
          <X size={16} className="text-slate-400" />
        </button>
      </div>

      <p className="text-lg font-semibold">
        ${stock.price.toFixed(2)}
      </p>

      <p className={stock.change >= 0
        ? "text-green-400"
        : "text-red-400"}>
        {stock.change >= 0 ? "+" : ""}
        {stock.change.toFixed(2)}%
      </p>

      {sentimentEnabled && stock.sentiment && (
        <p className="mt-2 text-xs text-slate-300">
          {stock.sentiment}
        </p>
      )}
    </div>
  );
}