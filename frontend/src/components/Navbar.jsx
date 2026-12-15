import { ChartCandlestick, Activity } from "lucide-react";

export default function Navbar({ isConnected = false }) {
  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-4">

      <div className="flex items-center gap-3">
        <ChartCandlestick className="text-emerald-400" size={28} />

        <div>
          <h1 className="text-xl font-bold text-white">
            MarketPulse
          </h1>
          <p className="text-xs text-slate-400">
            Stock Market Dashboard
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Activity
          size={16}
          className={isConnected ? "text-green-400" : "text-slate-400"}
        />

        <span className="text-sm text-slate-300">
          {isConnected ? "Connected" : "Disconnected"}
        </span>
      </div>

    </header>
  );
}