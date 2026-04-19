import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TickerItem {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  color: string;
}

const initialTickers: TickerItem[] = [
  { symbol: "NIFTY50", price: 23450, change: 125, changePercent: 0.54, color: "#00D9FF" },
  { symbol: "SENSEX", price: 77890, change: -45, changePercent: -0.06, color: "#A855F7" },
  { symbol: "BTC/USD", price: 68420, change: 2150, changePercent: 3.24, color: "#BFFF00" },
  { symbol: "ETH/USD", price: 3850, change: -120, changePercent: -3.02, color: "#00D9FF" },
  { symbol: "GOLD", price: 2145, change: 35, changePercent: 1.65, color: "#A855F7" },
];

export function TradingTicker() {
  const [tickers, setTickers] = useState<TickerItem[]>(initialTickers);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickers((prev) =>
        prev.map((t) => {
          const randomChange = (Math.random() - 0.5) * 100;
          const newPrice = Math.max(t.price + randomChange, 100);
          const changePercent = ((newPrice - t.price) / t.price) * 100;
          return { ...t, price: newPrice, change: randomChange, changePercent };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full overflow-hidden bg-gradient-to-r from-slate-900/50 to-slate-800/50 backdrop-blur-sm border border-white/10 rounded-xl p-4">
      <div className="flex gap-8 animate-scroll">
        {[...tickers, ...tickers].map((t, idx) => (
          <motion.div key={`${t.symbol}-${idx}`} className="flex items-center gap-4 min-w-max" whileHover={{ scale: 1.05 }}>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-bold text-white">{t.symbol}</span>
              <span className="text-xs font-semibold" style={{ color: t.color }}>
                ₹{t.price.toFixed(2)}
              </span>
            </div>

            <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${t.change >= 0 ? "bg-green-500/20" : "bg-red-500/20"}`}>
              <span className="text-xs font-bold" style={{ color: t.change >= 0 ? "#22c55e" : "#ef4444" }}>
                {t.change >= 0 ? "+" : ""}
                {t.changePercent.toFixed(2)}%
              </span>
              <motion.svg
                className="w-3 h-3"
                fill="currentColor"
                viewBox="0 0 24 24"
                style={{ color: t.change >= 0 ? "#22c55e" : "#ef4444" }}
                animate={{ rotate: t.change >= 0 ? 0 : 180 }}
              >
                <path d="M7 14l5-5 5 5z" />
              </motion.svg>
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll { animation: scroll 30s linear infinite; }
      `}</style>
    </div>
  );
}