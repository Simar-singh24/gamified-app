import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { TrendingUp } from "lucide-react";

function gen() {
  let p = 24350;
  return Array.from({ length: 32 }, (_, i) => {
    p += (Math.random() - 0.45) * 260;
    return { t: i, p: Math.max(20000, Math.round(p)) };
  });
}

export function StockSlide() {
  const [data, setData] = useState(gen);

  useEffect(() => {
    const id = setInterval(() => setData(gen()), 4200);
    return () => clearInterval(id);
  }, []);

  const last = data[data.length - 1]?.p ?? 0;
  const first = data[0]?.p ?? 0;
  const ch = last - first;
  const up = ch >= 0;

  const stats = useMemo(
    () => ({
      price: last.toLocaleString("en-IN"),
      change: `${up ? "+" : ""}${ch.toLocaleString("en-IN")}`,
      pct: `${up ? "+" : ""}${((ch / (first || 1)) * 100).toFixed(2)}%`,
    }),
    [last, first, ch, up]
  );

  return (
      
    <div className="relative rounded-2xl border border-white/10 bg-white/5 overflow-hidden p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-white/80 text-xs tracking-widest font-semibold">STOCK SIMULATION</div>
          <div className="text-white font-bold text-lg mt-1 flex items-center gap-2">
            <TrendingUp size={18} />
            NIFTY (Demo)
          </div>
          <div className="text-white text-3xl font-extrabold mt-3">₹ {stats.price}</div>
          <div className={`text-sm mt-1 ${up ? "text-emerald-400" : "text-rose-400"}`}>
            {stats.change} · {stats.pct}
          </div>
        </div>

        <div className="text-right">
          <div className="text-white/60 text-xs">Goal</div>
          <div className="text-white font-semibold text-sm">Buy low, manage risk</div>
          <div className="text-white/50 text-xs mt-2">Updates every ~4s</div>
        </div>
      </div>

      <div className="h-52 mt-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
            <XAxis dataKey="t" hide />
            <YAxis hide domain={["dataMin - 150", "dataMax + 150"]} />
            <Tooltip
              contentStyle={{ background: "rgba(0,0,0,0.7)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }}
              labelStyle={{ color: "rgba(255,255,255,0.7)" }}
            />
            <Area type="monotone" dataKey="p" strokeWidth={2} fillOpacity={0.12} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <motion.div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-50"
        animate={{ scale: [1, 1.12, 1], rotate: [0, 15, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ background: "radial-gradient(circle at 30% 30%, rgba(16,185,129,.45), transparent 60%)" }}
      />
    </div>
  );
}