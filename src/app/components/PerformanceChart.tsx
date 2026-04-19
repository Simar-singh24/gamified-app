import { useEffect, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { motion } from "framer-motion";

interface DataPoint {
  time: string;
  value: number;
  value2: number;
}

const generateChartData = (): DataPoint[] => {
  const data: DataPoint[] = [];
  let value = 100;
  let value2 = 95;

  for (let i = 0; i < 24; i++) {
    value += (Math.random() - 0.45) * 5;
    value2 += (Math.random() - 0.48) * 4;
    data.push({ time: `${i}:00`, value: Math.max(value, 80), value2: Math.max(value2, 75) });
  }
  return data;
};

export function PerformanceChart() {
  const [data, setData] = useState<DataPoint[]>(generateChartData());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="w-full h-80 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 p-6"
    >
      <div className="mb-4">
        <h3 className="text-lg font-bold text-white mb-1">Portfolio Performance</h3>
        <p className="text-sm text-gray-400">24-hour performance tracking</p>
      </div>

      {isLoading ? (
        <div className="w-full h-64 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-8 h-8 border-2 border-cyan-400 border-t-purple-400 rounded-full"
          />
        </div>
      ) : (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00D9FF" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00D9FF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorValue2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#A855F7" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" style={{ fontSize: "12px" }} />
            <YAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: "12px" }} />

            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(15, 23, 42, 0.9)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#fff" }}
            />

            <Area type="monotone" dataKey="value" stroke="#00D9FF" strokeWidth={2} fill="url(#colorValue)" animationDuration={1000} />
            <Area type="monotone" dataKey="value2" stroke="#A855F7" strokeWidth={2} fill="url(#colorValue2)" animationDuration={1200} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  );
}