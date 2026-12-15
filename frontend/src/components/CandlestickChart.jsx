import { useEffect, useRef } from "react";
import { createChart, CandlestickSeries } from "lightweight-charts";

export default function CandlestickChart({ data = [], symbol }) {
  const chartRef = useRef(null);

  useEffect(() => {
    const container = chartRef.current;

    const chart = createChart(container, {
      autoSize: true,
      height: 400,

      layout: {
        background: { color: "#0f172a" },
        textColor: "#94a3b8"
      },

      grid: {
        vertLines: { color: "#1e293b" },
        horzLines: { color: "#1e293b" }
      },

      timeScale: {
        borderColor: "#334155"
      },

      rightPriceScale: {
        borderColor: "#334155"
      },

      handleScroll: true,
      handleScale: true
    });

    const series = chart.addSeries(CandlestickSeries, {
      upColor: "#22c55e",
      downColor: "#ef4444",
      borderVisible: false,
      wickUpColor: "#22c55e",
      wickDownColor: "#ef4444"
    });

    series.setData(data);
    chart.timeScale().fitContent();

    return () => chart.remove();

  }, [data, symbol]);

  return (
    <section className="bg-slate-900 rounded-xl p-4">
      <h2 className="text-xl font-bold mb-4">
        {symbol || "Select a stock"} - Price History
      </h2>

      <div ref={chartRef} className="w-full h-[400px]" />
    </section>
  );
}