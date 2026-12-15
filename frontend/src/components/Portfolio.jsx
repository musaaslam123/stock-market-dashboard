import { useState } from "react";
import { Briefcase, Trash2 } from "lucide-react";

export default function Portfolio({ holdings = [], onAdd, onRemove }) {
  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState("");
  const [entryPrice, setEntryPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!symbol.trim()) return;

    onAdd({
      symbol: symbol.trim().toUpperCase(),
      quantity: Number(quantity),
      entryPrice: Number(entryPrice)
    });

    setSymbol("");
    setQuantity("");
    setEntryPrice("");
  };

  const inputClass =
    "w-full min-w-0 bg-slate-800 rounded-lg p-2 border border-slate-700 outline-none focus:border-emerald-500";

  return (
    <section className="bg-slate-900 rounded-xl p-5">

      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Briefcase className="text-emerald-400" />
        <h2 className="text-xl font-bold">My Portfolio</h2>
      </div>

      {/* Add Holding Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-6"
      >
        <input
          type="text"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          placeholder="Ticker (AAPL)"
          required
          className={inputClass}
        />

        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Quantity"
          min="1"
          step="1"
          required
          className={inputClass}
        />

        <input
          type="number"
          value={entryPrice}
          onChange={(e) => setEntryPrice(e.target.value)}
          placeholder="Entry price ($)"
          min="0.01"
          step="0.01"
          required
          className={inputClass}
        />

        <button
          type="submit"
          className="bg-emerald-600 hover:bg-emerald-700 rounded-lg p-2 font-medium"
        >
          Add Holding
        </button>
      </form>

      {/* Portfolio Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">

          <thead className="text-slate-400 border-b border-slate-700">
            <tr>
              {[
                "Stock",
                "Qty",
                "Entry Price",
                "Current Price",
                "P/L",
                "Return",
                "Action"
              ].map((heading) => (
                <th key={heading} className="p-3">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {holdings.map((holding) => (
              <tr
                key={holding.id}
                className="border-b border-slate-800 hover:bg-slate-800"
              >
                <td className="p-3 font-bold">
                  {holding.symbol}
                </td>

                <td className="p-3">
                  {holding.quantity}
                </td>

                <td className="p-3">
                  ${Number(holding.entryPrice).toFixed(2)}
                </td>

                <td className="p-3">
                  {holding.currentPrice == null
                    ? "—"
                    : `$${Number(holding.currentPrice).toFixed(2)}`}
                </td>

                <td
                  className={`p-3 ${
                    holding.profitLoss == null
                      ? "text-slate-400"
                      : holding.profitLoss >= 0
                        ? "text-green-400"
                        : "text-red-400"
                  }`}
                >
                  {holding.profitLoss == null
                    ? "—"
                    : `$${Number(holding.profitLoss).toFixed(2)}`}
                </td>

                <td
                  className={`p-3 ${
                    holding.returnPercent == null
                      ? "text-slate-400"
                      : holding.returnPercent >= 0
                        ? "text-green-400"
                        : "text-red-400"
                  }`}
                >
                  {holding.returnPercent == null
                    ? "—"
                    : `${Number(holding.returnPercent).toFixed(2)}%`}
                </td>

                <td className="p-3">
                  <button
                    type="button"
                    onClick={() => onRemove(holding.id)}
                    aria-label={`Remove ${holding.symbol}`}
                    className="text-red-400 hover:text-red-600"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

        {holdings.length === 0 && (
          <p className="text-center text-slate-400 py-6">
            No holdings in your portfolio.
          </p>
        )}
      </div>

    </section>
  );
}