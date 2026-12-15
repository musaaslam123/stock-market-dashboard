import { useState } from "react";
import { Bell } from "lucide-react";

export default function AlertForm({ onAdd, selectedSymbol }) {
  const [symbol, setSymbol] = useState("");
  const [targetPrice, setTargetPrice] = useState("");
  const [condition, setCondition] = useState("below");

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd({
      symbol: (symbol || selectedSymbol || "").trim().toUpperCase(),
      targetPrice: Number(targetPrice),
      condition
    });

    setSymbol("");
    setTargetPrice("");
  };

  const inputClass =
    "w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-emerald-500";

  return (
    <section className="bg-slate-900 rounded-xl p-5">

      <div className="flex items-center gap-2 mb-4">
        <Bell className="text-yellow-400" />
        <h2 className="text-xl font-bold">Set Price Alert</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block text-sm text-slate-400 mb-2">
            Stock Symbol
          </label>

          <input
            type="text"
            value={symbol || selectedSymbol || ""}
            onChange={(e) => setSymbol(e.target.value)}
            placeholder="AAPL"
            required
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">
            Alert Condition
          </label>

          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className={inputClass}
          >
            <option value="below">Price falls to or below</option>
            <option value="above">Price rises to or above</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">
            Target Price ($)
          </label>

          <input
            type="number"
            value={targetPrice}
            onChange={(e) => setTargetPrice(e.target.value)}
            placeholder="190.00"
            min="0.01"
            step="0.01"
            required
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700
          rounded-lg p-3 font-semibold flex items-center
          justify-center gap-2"
        >
          <Bell size={18} />
          Create Alert
        </button>

      </form>
    </section>
  );
}