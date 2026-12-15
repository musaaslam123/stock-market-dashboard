import { Bell, Trash2, CheckCircle, Clock } from "lucide-react";

export default function AlertList({ alerts = [], onRemove }) {
  return (
    <section className="bg-slate-900 rounded-xl p-5">

      <div className="flex items-center gap-2 mb-4">
        <Bell className="text-yellow-400" />
        <h2 className="text-xl font-bold">My Alerts</h2>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-4 rounded-lg border bg-slate-800 ${
              alert.triggered
                ? "border-green-500"
                : "border-slate-700"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold">{alert.symbol}</h3>

              <button
                onClick={() => onRemove(alert.id)}
                aria-label={`Delete ${alert.symbol} alert`}
                className="text-red-400 hover:text-red-600"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <p className="text-sm text-slate-300 mt-2">
              Price {alert.condition === "below" ? "≤" : "≥"}{" "}
              ${Number(alert.targetPrice).toFixed(2)}
            </p>

            <div className="flex items-center gap-2 mt-3">
              {alert.triggered ? (
                <>
                  <CheckCircle size={16} className="text-green-400" />
                  <span className="text-green-400 text-sm">
                    Triggered
                  </span>
                </>
              ) : (
                <>
                  <Clock size={16} className="text-yellow-400" />
                  <span className="text-yellow-400 text-sm">
                    Pending
                  </span>
                </>
              )}
            </div>
          </div>
        ))}

        {alerts.length === 0 && (
          <p className="text-slate-400 text-sm">
            No price alerts created yet.
          </p>
        )}
      </div>

    </section>
  );
}