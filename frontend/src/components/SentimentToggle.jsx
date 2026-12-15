import { BrainCircuit } from "lucide-react";

export default function SentimentToggle({ enabled, onToggle }) {
  return (
    <div className="flex items-center justify-between bg-slate-900 rounded-xl p-4">

      <div className="flex items-center gap-3">
        <BrainCircuit size={24} className="text-purple-400" />

        <div>
          <h3 className="font-semibold">Sentiment Analysis</h3>
          <p className="text-xs text-slate-400">
            News-based market sentiment
          </p>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label="Sentiment analysis"
        onClick={() => onToggle(!enabled)}
        className={`relative w-12 h-6 rounded-full transition-colors
          ${enabled ? "bg-emerald-500" : "bg-slate-600"}`}
      >
        <span
          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform
            ${enabled ? "translate-x-6" : "translate-x-0"}`}
        />
      </button>

    </div>
  );
}