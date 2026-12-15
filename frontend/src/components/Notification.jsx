import { BellRing, X } from "lucide-react";

export default function Notification({
  notifications = [],
  onDismiss
}) {
  if (notifications.length === 0) return null;

  return (
    <div
      className="fixed top-20 right-4 z-50 w-80 max-w-[90vw] space-y-3"
      aria-live="polite"
    >
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className="bg-slate-800 border border-emerald-500
          rounded-xl p-4 shadow-xl"
        >
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-2">
              <BellRing size={20} className="text-yellow-400" />

              <h3 className="font-bold text-white">
                Price Alert Triggered
              </h3>
            </div>

            <button
              onClick={() => onDismiss(notification.id)}
              aria-label="Dismiss notification"
              className="text-slate-400 hover:text-white"
            >
              <X size={18} />
            </button>

          </div>

          <p className="text-sm text-slate-300 mt-3">
            {notification.symbol} has reached its price target of
            {" "}${Number(notification.targetPrice).toFixed(2)}.
          </p>

          <p className="text-xs text-emerald-400 mt-2">
            Condition: {notification.condition}
          </p>

        </div>
      ))}
    </div>
  );
}