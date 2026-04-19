import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useNavigate } from "react-router";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Zap,
  ArrowRight,
  Target,
  Shield,
  Star,
  Trophy,
  ChevronDown,
} from "lucide-react";

/* ─────────── 3D Tilt Card ─────────── */
function TiltCard({ children, className, videoSrc }: { children: React.ReactNode, className?: string, videoSrc?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    setRotateX(yPct * -15);
    setRotateY(xPct * 15);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ transformStyle: "preserve-3d", perspective: 1200 }}
      className={`group relative overflow-hidden backdrop-blur-xl ${className || ""}`}
    >
      {videoSrc && (
        <video 
          src={videoSrc} 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none z-0 mix-blend-screen"
        />
      )}
      <div style={{ transform: "translateZ(30px)" }} className="relative z-10 w-full h-full">
        {children}
      </div>
    </motion.div>
  );
}

  const VEO_BG = "/ANIMATION.gif";

  function VeoBackground() {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(100% 100% at 50% 0%, rgba(30,58,138,0.08) 0%, transparent 70%), radial-gradient(100% 100% at 50% 100%, rgba(15,23,42,0.12) 0%, transparent 70%), #050505",
          }}
        />
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "80px 80px"
          }}
        />
      </div>
    );
  }

/* ─────────── Stock Slide ─────────── */
function generateStockData() {
  let price = 24350;
  return Array.from({ length: 40 }, (_, i) => {
    price += (Math.random() - 0.42) * 280;
    return { t: i, p: Math.max(20000, Math.round(price)) };
  });
}

function StockSlide() {
  const [data, setData] = useState(generateStockData);
  const [live, setLive] = useState(24850);
  const [change, setChange] = useState(1.82);

  useEffect(() => {
    const id = setInterval(() => {
      setData((prev) => {
        const last = prev[prev.length - 1].p;
        const next = last + (Math.random() - 0.45) * 180;
        return [
          ...prev.slice(1),
          { t: prev[prev.length - 1].t + 1, p: Math.max(20000, Math.round(next)) },
        ];
      });
      setLive((p) => Math.round(p + (Math.random() - 0.45) * 80));
      setChange((p) => parseFloat((p + (Math.random() - 0.48) * 0.15).toFixed(2)));
    }, 800);
    return () => clearInterval(id);
  }, []);

  const isUp = change >= 0;
  const tickers = [
    { sym: "RELIANCE", val: "2,941.30", chg: "+1.2%" },
    { sym: "TCS", val: "3,812.05", chg: "+0.8%" },
    { sym: "INFY", val: "1,456.70", chg: "-0.3%" },
    { sym: "HDFC", val: "1,689.45", chg: "+2.1%" },
    { sym: "WIPRO", val: "478.60", chg: "+0.6%" },
  ];

  return (
    <div
      className="w-screen h-[100dvh] flex flex-col relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0B0B0D 0%, #0F1115 50%, #0B0B0D 100%)" }}
    >
      <VeoBackground />

      <style>{`
        .animate-marquee{animation:marquee 18s linear infinite}
        @keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
      `}</style>

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#3B82F6 1px, transparent 1px), linear-gradient(90deg, #3B82F6 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 flex items-center gap-0 overflow-hidden mt-16 bg-[#121214]/40 border-y border-[#EC4899]/20 h-8">
        <div className="flex animate-marquee gap-8 whitespace-nowrap px-4">
          {[...tickers, ...tickers].map((t, i) => (
            <span
              key={i}
              className="text-xs flex items-center gap-1.5"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              <span className="text-[#A1A1AA]">{t.sym}</span>
              <span className="text-[#F5F5F5]">{t.val}</span>
              <span className={t.chg.startsWith("+") ? "text-[#EC4899]" : "text-[#EF4444]"}>
                {t.chg}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row items-center gap-6 px-6 lg:px-16 py-6 relative z-10">
        <div className="flex-1 min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EC4899]/10 border border-[#EC4899]/30 mb-4">
            <div className="w-2 h-2 rounded-full bg-[#EC4899] animate-pulse" />
            <span className="text-[#EC4899] text-xs font-semibold tracking-widest">LIVE MARKET</span>
          </div>
          <h2
            className="text-[#F5F5F5] mb-2"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              lineHeight: 1.1,
            }}
          >
            TRADE
            <br />
            <span className="bg-gradient-to-r from-[#EC4899] to-[#3B82F6] bg-clip-text text-transparent">
              LIKE A PRO
            </span>
          </h2>
          <p className="text-[#A1A1AA] text-sm mb-6 max-w-xs">
            Real-time simulations with live NSE/BSE data. Learn by doing, earn XP with every trade.
          </p>

          <div className="bg-[#121214] border border-[#262626] rounded-xl p-4 w-fit">
            <div className="text-[#71717A] text-xs mb-1" style={{ fontFamily: "JetBrains Mono, monospace" }}>
              NIFTY 50
            </div>
            <div className="text-[#F5F5F5] text-3xl font-bold" style={{ fontFamily: "JetBrains Mono, monospace" }}>
              {live.toLocaleString()}
            </div>
            <div
              className={`flex items-center gap-1 mt-1 text-sm font-semibold ${
                isUp ? "text-[#EC4899]" : "text-[#EF4444]"
              }`}
            >
              {isUp ? <TrendingUp size={14} className="text-[#EC4899]" /> : <TrendingDown size={14} />}
              {isUp ? "+" : ""}
              {change}%
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <div className="bg-[#EC4899]/10 border border-[#EC4899]/30 rounded-lg px-4 py-2 text-center">
              <div className="text-xs text-[#A1A1AA] mb-1">BID</div>
              <div className="text-[#EC4899] font-bold text-sm" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                {(live - 12).toLocaleString()}
              </div>
            </div>
            <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded-lg px-4 py-2 text-center">
              <div className="text-xs text-[#A1A1AA] mb-1">ASK</div>
              <div className="text-[#EF4444] font-bold text-sm" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                {(live + 18).toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0 w-full flex flex-col items-center">
          <TiltCard 
            videoSrc="https://cdn.pixabay.com/video/2020/05/25/40149-424785817_large.mp4" 
            className="bg-[#121214]/60 border border-[#EC4899]/20 rounded-2xl p-4 shadow-2xl shadow-[#EC4899]/10 w-full"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[#F5F5F5] text-sm font-semibold">NIFTY 50 · 1D</span>
              <div className="flex gap-2">
                {["1D", "1W", "1M", "1Y"].map((t) => (
                  <button
                    key={t}
                    className={`px-2 py-0.5 rounded text-xs transition-colors ${
                      t === "1D"
                        ? "bg-[#EC4899]/20 text-[#EC4899] border border-[#EC4899]/40"
                        : "text-[#71717A] hover:text-[#F5F5F5]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EC4899" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#EC4899" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="t" hide />
                <YAxis domain={["auto", "auto"]} hide />
                <Tooltip
                  contentStyle={{
                    background: "rgba(18, 18, 20, 0.8)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(236, 72, 153, 0.3)",
                    borderRadius: "8px",
                    color: "#F5F5F5",
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "12px",
                  }}
                  formatter={(v: number) => [`₹${v.toLocaleString()}`, "Price"]}
                />
                <Area type="monotone" dataKey="p" stroke="#EC4899" strokeWidth={3} fill="url(#sg)" dot={false} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex gap-3 mt-4">
              <button className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-bold text-sm hover:shadow-lg hover:shadow-[#EC4899]/30 transition-all transform hover:-translate-y-0.5">
                BUY
              </button>
              <button className="flex-1 py-2.5 rounded-lg bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/30 font-bold text-sm hover:bg-[#EF4444]/20 hover:shadow-lg hover:shadow-[#EF4444]/20 transition-all transform hover:-translate-y-0.5">
                SELL
              </button>
            </div>
          </TiltCard>
          <div className="mt-3 flex items-center gap-2 bg-[#F59E0B]/10 border border-[#F59E0B]/30 rounded-xl px-4 py-3">
            <Zap size={16} className="text-[#F59E0B]" />
            <span className="text-[#FBBF24] text-sm font-semibold">
              Earn <span className="text-[#F59E0B]">+50 XP</span> per trade simulation
            </span>
          </div>
        </div>
      </div>

      <SlideIndicator current={0} total={4} />
    </div>
  );
}

/* ─────────── SIP Slide ─────────── */
function generateSIPData(monthly: number, years: number, rate: number) {
  return Array.from({ length: years }, (_, i) => {
    const months = (i + 1) * 12;
    const invested = monthly * months;
    const value =
      monthly *
      (((Math.pow(1 + rate / 12 / 100, months) - 1) / (rate / 12 / 100)) * (1 + rate / 12 / 100));
    return {
      year: `Y${i + 1}`,
      invested: Math.round(invested / 1000),
      returns: Math.round((value - invested) / 1000),
      total: Math.round(value / 1000),
    };
  });
}

function SIPSlide() {
  const [monthly, setMonthly] = useState(5000);
  const [years] = useState(10);
  const data = generateSIPData(monthly, years, 12);
  const last = data[data.length - 1];

  return (
    <div
      className="w-screen h-[100dvh] flex flex-col relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0B0B0D 0%, #0F1115 50%, #0B0B0D 100%)" }}
    >
      <VeoBackground />

      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(#3B82F6 1px, transparent 1px), linear-gradient(90deg, #3B82F6 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="flex-1 flex flex-col lg:flex-row items-center gap-6 px-6 lg:px-16 py-24 relative z-10">
        <div className="flex-1 min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/30 mb-4">
            <Target size={12} className="text-[#3B82F6]" />
            <span className="text-[#3B82F6] text-xs font-semibold tracking-widest">SIP SIMULATOR</span>
          </div>
          <h2
            className="text-[#F5F5F5] mb-3"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              lineHeight: 1.1,
            }}
          >
            SIP YOUR WAY
            <br />
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
              TO WEALTH
            </span>
          </h2>
          <p className="text-[#A1A1AA] text-sm mb-6 max-w-xs">
            Watch your monthly investments compound into life-changing wealth. Small steps, massive gains.
          </p>

          <div className="bg-[#121214] border border-[#262626] rounded-xl p-5">
            <label className="text-[#A1A1AA] text-xs mb-2 block">Monthly Investment</label>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[#3B82F6] font-bold text-2xl" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                ₹{monthly.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={500}
              max={50000}
              step={500}
              value={monthly}
              onChange={(e) => setMonthly(Number(e.target.value))}
              className="w-full accent-[#3B82F6] cursor-pointer"
            />
            <div className="flex justify-between text-[#71717A] text-xs mt-1">
              <span>₹500</span>
              <span>₹50,000</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="bg-[#121214] border border-[#262626] rounded-lg p-3">
              <div className="text-[#A1A1AA] text-xs">Invested</div>
              <div className="text-[#F5F5F5] font-bold text-sm mt-0.5" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                ₹{last.invested}K
              </div>
            </div>
            <div className="bg-[#121214] border border-[#EC4899]/20 rounded-lg p-3">
              <div className="text-[#A1A1AA] text-xs">Returns</div>
              <div className="text-[#EC4899] font-bold text-sm mt-0.5" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                +₹{last.returns}K
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#3B82F6]/20 to-[#8B5CF6]/20 border border-[#3B82F6]/30 rounded-lg p-3">
              <div className="text-[#A1A1AA] text-xs">Wealth</div>
              <div className="text-[#60A5FA] font-bold text-sm mt-0.5" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                ₹{last.total}K
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0 w-full flex flex-col items-center">
          <TiltCard
            videoSrc="https://cdn.pixabay.com/video/2023/10/22/185856-876356950_tiny.mp4"
            className="bg-[#121214]/60 border border-[#3B82F6]/20 rounded-2xl p-5 shadow-2xl shadow-[#3B82F6]/10 w-full"
          >
            <div className="flex items-center justify-between mb-5">
              <span className="text-[#F5F5F5] text-sm font-semibold">10-Year SIP Growth · 12% p.a.</span>
              <span className="text-[#3B82F6] text-xs font-semibold bg-[#3B82F6]/10 px-2 py-0.5 rounded-full border border-[#3B82F6]/30 shadow-[0_0_10px_rgba(59,130,246,0.3)]">
                CAGR ~12%
              </span>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={data} barCategoryGap="20%">
                <XAxis dataKey="year" tick={{ fill: "#A1A1AA", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#A1A1AA", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}K`} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(18, 18, 20, 0.8)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(59, 130, 246, 0.3)",
                    borderRadius: "8px",
                    color: "#F5F5F5",
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "11px",
                  }}
                  cursor={{ fill: "rgba(59, 130, 246, 0.1)" }}
                  formatter={(v: number, n: string) => [`₹${v}K`, n === "invested" ? "Invested" : "Returns"]}
                />
                <Bar dataKey="invested" stackId="a" fill="#1e3a8a" radius={[0, 0, 4, 4]} />
                <Bar dataKey="returns" stackId="a" fill="url(#sipGrad)" radius={[4, 4, 0, 0]} />
                <defs>
                  <linearGradient id="sipGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </TiltCard>
          <div className="mt-3 flex items-center gap-2 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-xl px-4 py-3">
            <Star size={16} className="text-[#3B82F6]" />
            <span className="text-[#60A5FA] text-sm font-semibold">
              Complete SIP missions → unlock <span className="text-[#3B82F6]">Diamond Badge</span>
            </span>
          </div>
        </div>
      </div>

      <SlideIndicator current={1} total={4} />
    </div>
  );
}

/* ─────────── Funds Slide ─────────── */
const fundsData = [
  { name: "Large Cap", value: 35, color: "#EC4899", ret: "+18.4%" },
  { name: "Mid Cap", value: 25, color: "#3B82F6", ret: "+24.1%" },
  { name: "Small Cap", value: 15, color: "#8B5CF6", ret: "+31.8%" },
  { name: "Debt", value: 15, color: "#F59E0B", ret: "+7.2%" },
  { name: "Gold", value: 10, color: "#EF4444", ret: "+11.5%" },
];

function FundsSlide() {
  return (
    <div
      className="w-screen h-[100dvh] flex flex-col relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0B0B0D 0%, #0F1115 50%, #0B0B0D 100%)" }}
    >
      <VeoBackground />

      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(#8B5CF6 1px, transparent 1px), linear-gradient(90deg, #8B5CF6 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="flex-1 flex flex-col lg:flex-row items-center gap-6 px-6 lg:px-16 py-24 relative z-10">
        <div className="flex-1 min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 mb-4">
            <Shield size={12} className="text-[#8B5CF6]" />
            <span className="text-[#8B5CF6] text-xs font-semibold tracking-widest">FUND EXPLORER</span>
          </div>
          <h2
            className="text-[#F5F5F5] mb-3"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              lineHeight: 1.1,
            }}
          >
            DIVERSIFY
            <br />
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
              WITH FUNDS
            </span>
          </h2>
          <p className="text-[#A1A1AA] text-sm mb-6 max-w-xs">
            Build a balanced portfolio across asset classes. Understand risk, returns, and smart allocation.
          </p>

          <div className="space-y-2">
            {fundsData.map((f) => (
              <div
                key={f.name}
                className="flex items-center justify-between bg-[#121214] border border-[#262626] rounded-lg px-3 py-2.5 hover:border-[#3B82F6]/50 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ background: f.color }} />
                  <span className="text-[#F5F5F5] text-sm font-medium">{f.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-[#A1A1AA] text-xs">{f.value}%</div>
                  <div className="text-[#EC4899] text-xs font-semibold bg-[#EC4899]/10 px-2 py-0.5 rounded-full">
                    {f.ret}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 min-w-0 w-full flex flex-col items-center">
          <TiltCard
            videoSrc="https://cdn.pixabay.com/video/2021/08/04/83818-584742491_large.mp4"
            className="bg-[#121214]/60 border border-[#8B5CF6]/20 rounded-2xl p-6 shadow-2xl shadow-[#8B5CF6]/10 w-full"
          >
            <div className="text-[#F5F5F5] text-sm font-semibold mb-6">Portfolio Allocation</div>
            <div className="flex items-center justify-center relative">
              <div className="absolute inset-0 bg-purple-500/5 blur-3xl rounded-full" />
              <PieChart width={280} height={240} className="relative z-10">
                <Pie 
                  data={fundsData} 
                  cx="50%" 
                  cy="50%" 
                  innerRadius={75} 
                  outerRadius={110} 
                  dataKey="value" 
                   stroke="rgba(18,18,20,0.5)"
                  strokeWidth={2}
                  paddingAngle={5}
                >
                  {fundsData.map((f, i) => (
                    <Cell key={i} fill={f.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "rgba(18, 18, 20, 0.8)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(139, 92, 246, 0.3)",
                    borderRadius: "8px",
                    color: "#F5F5F5",
                    fontSize: "12px",
                  }}
                  formatter={(v: number, n: string) => [`${v}%`, n]}
                />
              </PieChart>
              {/* Center graphic inside doughnut */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <Shield className="text-[#8B5CF6]/30 w-12 h-12" />
              </div>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-xs text-[#A1A1AA] mb-2 font-medium">
                <span>Low Risk</span>
                <span className="text-[#F59E0B] font-bold">Moderate</span>
                <span>High Risk</span>
              </div>
                <div className="h-2.5 rounded-full bg-[#262626] overflow-hidden shadow-inner">
                  <div className="h-full w-[55%] rounded-full bg-gradient-to-r from-[#EC4899] via-[#F59E0B] to-[#EF4444] shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                </div>
            </div>
          </TiltCard>

          <div className="mt-3 flex items-center gap-2 bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 rounded-xl px-4 py-3 w-full">
            <Trophy size={16} className="text-[#8B5CF6]" />
            <span className="text-[#A78BFA] text-sm font-semibold">
              Master Funds → earn <span className="text-[#8B5CF6]">Portfolio Pro Badge</span>
            </span>
          </div>
        </div>
      </div>

      <SlideIndicator current={2} total={4} />
    </div>
  );
}

/* ─────────── App Hero Slide ─────────── */
function AppHeroSlide() {
  const navigate = useNavigate();
  const stats = [
    { val: "2.4M+", label: "Active Traders" },
    { val: "₹890Cr", label: "Simulated Volume" },
    { val: "4.9★", label: "App Rating" },
    { val: "15K+", label: "Daily Missions" },
  ];

  return (
    <div
      className="w-screen h-[100dvh] flex flex-col relative overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 50% 50%, #0B0B0D 0%, #0F1115 90%)" }}
    >

      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-[130px]" style={{ background: "#1E3A8A" }} />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-15 blur-[140px]" style={{ background: "#0F172A" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#050505]/60 xl:hidden z-0" />

      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center relative z-10 py-16 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#EC4899]/10 to-[#06B6D4]/10 border border-[#EC4899]/30 mb-8 backdrop-blur-md shadow-[0_0_30px_rgba(236,72,153,0.2)]"
        >
          <Zap size={14} className="text-[#EC4899]" />
          <span className="text-[#EC4899] text-xs sm:text-sm font-bold tracking-widest uppercase">The Future Is Here</span>
          <Zap size={14} className="text-[#EC4899]" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 200, damping: 20 }}
          viewport={{ once: false }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(3.5rem, 8vw, 7rem)",
            lineHeight: 1.0,
          }}
          className="text-[#F5F5F5] mb-6 drop-shadow-2xl"
        >
          INVEST.{" "}
          <span className="bg-gradient-to-r from-[#EC4899] via-[#8B5CF6] to-[#3B82F6] bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(139,92,246,0.4)]">
            LEARN.
          </span>
          <br />
          LEVEL UP.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: false }}
          className="text-[#A1A1AA] max-w-2xl mx-auto mb-12 text-lg sm:text-xl drop-shadow-md font-medium"
        >
          The only investment platform that turns wealth building into an epic cinematic quest. Real stocks. Real SIPs. Real rewards.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: false }}
          className="flex flex-col sm:flex-row gap-5 mb-14 pointer-events-auto"
        >
          <button
            onClick={() => navigate("/mission/stocks")}
            className="px-10 py-4 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-black font-bold text-lg hover:shadow-[0_0_40px_rgba(236,72,153,0.5)] transition-all flex items-center gap-3 justify-center transform hover:scale-105 active:scale-95"
          >
            Start Your Quest <ArrowRight size={20} />
          </button>
          <button className="px-10 py-4 rounded-xl border border-[#262626] bg-[#121214]/40 backdrop-blur-md text-[#F5F5F5] font-semibold text-lg hover:bg-[#121214]/60 hover:border-[#3B82F6]/40 transition-all flex items-center gap-3 justify-center">
             Watch Trailer
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: false }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl w-full perspective-1000"
        >
          {stats.map((s, i) => (
            <motion.div 
              key={s.val} 
              whileHover={{ rotateX: 10, rotateY: -10, scale: 1.05, z: 20 }}
              className="bg-[#121214]/5 border border-[#262626] rounded-xl p-5 text-center backdrop-blur-xl hover:bg-[#121214]/10 transition-colors shadow-2xl"
            >
              <div className="text-[#F5F5F5] font-bold text-2xl sm:text-3xl" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                {s.val}
              </div>
              <div className="text-[#A1A1AA] text-xs sm:text-sm mt-1 uppercase tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <SlideIndicator current={3} total={4} />
    </div>
  );
}

/* ─────────── Slide Indicator ─────────── */
function SlideIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-20">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={`w-1.5 rounded-full transition-all duration-300 ${
            i === current ? "h-6 bg-[#3B82F6]" : "h-1.5 bg-[#262626]"
          }`}
        />
      ))}
    </div>
  );
}

/* ─────────── Main Component ─────────── */
export function HeroHorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0vw", "-300vw"]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  return (
    <div ref={containerRef} style={{ height: "400vh" }} className="relative" id="markets">
      <div className="sticky top-0 h-[100dvh] overflow-hidden">
        <div
          className="absolute bottom-0 left-0 right-0 z-30 pointer-events-none"
          style={{
            height: "2px",
            background:
              "linear-gradient(90deg, transparent, #8B4513 20%, #A0522D 50%, #D2691E 80%, transparent)",
          }}
        />

        <motion.div style={{ x, width: "400vw" }} className="flex h-full">
          <StockSlide />
          <SIPSlide />
          <FundsSlide />
          <AppHeroSlide />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{ opacity: scrollHintOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30"
        >
          <span className="text-slate-500 text-xs tracking-widest">SCROLL TO EXPLORE</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <ChevronDown size={18} className="text-slate-500" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}