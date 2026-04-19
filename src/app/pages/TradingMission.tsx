import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight, TrendingUp, TrendingDown, Zap, CheckCircle, RefreshCw } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function generatePrice(base: number, points: number) {
  let p = base;
  return Array.from({ length: points }, (_, i) => {
    p += (Math.random() - 0.47) * base * 0.015;
    return { t: i, p: Math.max(base * 0.7, Math.round(p * 100) / 100) };
  });
}

function TradingSimulator() {
  const [balance, setBalance] = useState(10000);
  const [holdings, setHoldings] = useState(0);
  const [stockData, setStockData] = useState(() => generatePrice(150, 30));
  const [txLog, setTxLog] = useState<string[]>([]);
  const [qty, setQty] = useState(1);

  const currentPrice = stockData[stockData.length - 1]?.p || 150;
  const firstPrice = stockData[0]?.p || 150;
  const isUp = currentPrice >= firstPrice;
  const pnl = holdings * (currentPrice - firstPrice);

  useEffect(() => {
    const id = setInterval(() => {
      setStockData(prev => {
        const last = prev[prev.length - 1].p;
        const next = Math.max(80, Math.round((last + (Math.random() - 0.47) * 2.5) * 100) / 100);
        return [...prev.slice(1), { t: prev[prev.length - 1].t + 1, p: next }];
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  function buy() {
    const cost = currentPrice * qty;
    if (balance >= cost) {
      setBalance(b => Math.round((b - cost) * 100) / 100);
      setHoldings(h => h + qty);
      setTxLog(l => [`🟢 BUY ${qty} @ ₹${currentPrice}`, ...l.slice(0, 4)]);
    }
  }

  function sell() {
    if (holdings >= qty) {
      const earned = currentPrice * qty;
      setBalance(b => Math.round((b + earned) * 100) / 100);
      setHoldings(h => h - qty);
      setTxLog(l => [`🔴 SELL ${qty} @ ₹${currentPrice}`, ...l.slice(0, 4)]);
    }
  }

  function reset() {
    setBalance(10000);
    setHoldings(0);
    setStockData(generatePrice(150, 30));
    setTxLog([]);
  }

  return (
    <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="text-white font-semibold text-sm">Live Trading Simulator</div>
        <button onClick={reset} className="flex items-center gap-1 text-slate-400 hover:text-white text-xs"><RefreshCw size={12} /> Reset</button>
      </div>

      {/* Price */}
      <div className="flex items-center gap-3 mb-3">
        <div className="text-white font-bold text-2xl font-mono">₹{currentPrice}</div>
        <div className={`flex items-center gap-1 text-sm font-semibold ${isUp ? "text-emerald-400" : "text-red-400"}`}>
          {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {isUp ? "+" : ""}{((currentPrice - firstPrice)).toFixed(2)} ({((currentPrice - firstPrice) / firstPrice * 100).toFixed(2)}%)
        </div>
      </div>

      <ResponsiveContainer width="100%" height={120}>
        <AreaChart data={stockData}>
          <defs>
            <linearGradient id="tg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={isUp ? "#10b981" : "#ef4444"} stopOpacity={0.3} />
              <stop offset="95%" stopColor={isUp ? "#10b981" : "#ef4444"} stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis hide />
          <YAxis hide domain={["auto", "auto"]} />
          <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "6px", color: "#fff", fontSize: "10px" }}
            formatter={(v: number) => [`₹${v}`, "Price"]} />
          <Area type="monotone" dataKey="p" stroke={isUp ? "#10b981" : "#ef4444"} strokeWidth={2} fill="url(#tg)" dot={false} isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 my-3">
        <div className="bg-[#0a1628] border border-[#1e293b] rounded-lg p-2 text-center">
          <div className="text-slate-400 text-xs">Balance</div>
          <div className="text-white font-bold text-xs font-mono">₹{balance.toLocaleString()}</div>
        </div>
        <div className="bg-[#0a1628] border border-[#1e293b] rounded-lg p-2 text-center">
          <div className="text-slate-400 text-xs">Holdings</div>
          <div className="text-white font-bold text-xs font-mono">{holdings} shares</div>
        </div>
        <div className={`border rounded-lg p-2 text-center ${pnl >= 0 ? "bg-emerald-500/5 border-emerald-500/20" : "bg-red-500/5 border-red-500/20"}`}>
          <div className="text-slate-400 text-xs">P&L</div>
          <div className={`font-bold text-xs font-mono ${pnl >= 0 ? "text-emerald-400" : "text-red-400"}`}>
            {pnl >= 0 ? "+" : ""}₹{pnl.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-slate-400 text-xs">Qty:</span>
        {[1, 5, 10].map(q => (
          <button key={q} onClick={() => setQty(q)}
            className={`px-2.5 py-1 rounded text-xs font-semibold border transition-all ${qty === q ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400" : "bg-[#0a1628] border-[#1e293b] text-slate-400"}`}>
            {q}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <button onClick={buy} disabled={balance < currentPrice * qty}
          className="flex-1 py-2 rounded-lg bg-[#EC4899] text-white font-bold text-sm disabled:opacity-40 hover:bg-[#D4377F] transition-colors shadow-[0_0_15px_rgba(236,72,153,0.3)]">
          BUY
        </button>
        <button onClick={sell} disabled={holdings < qty}
          className="flex-1 py-2 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 font-bold text-sm disabled:opacity-40 hover:bg-red-500/30 transition-colors">
          SELL
        </button>
      </div>

      {/* Transaction Log */}
      {txLog.length > 0 && (
        <div className="mt-3 space-y-1">
          {txLog.map((t, i) => (
            <div key={i} className="text-xs text-slate-400 font-mono bg-[#0a1628] px-2 py-1 rounded">{t}</div>
          ))}
        </div>
      )}
    </div>
  );
}

const chapters = [
  { title: "Order Types", xp: 80, color: "#10b981" },
  { title: "Chart Patterns", xp: 120, color: "#f59e0b" },
  { title: "Risk Management", xp: 180, color: "#ef4444" },
];

export function TradingMission() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [totalXP, setTotalXP] = useState(0);

  const chapter = chapters[activeChapter];
  const progress = (completed.length / chapters.length) * 100;

  function completeChapter() {
    if (!completed.includes(activeChapter)) {
      setCompleted(p => [...p, activeChapter]);
      setTotalXP(p => p + chapter.xp);
    }
  }

  return (
    <div className="min-h-screen" style={{ background: "#050505", fontFamily: "'Space Grotesk', sans-serif" }}>
      <div className="sticky top-16 z-40 border-b border-[#1e293b] bg-[#030712]/95 backdrop-blur">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-white text-sm"><ArrowLeft size={16} /> Back</Link>
          <div className="flex-1 max-w-sm">
            <div className="flex justify-between text-xs text-slate-400 mb-1"><span>Trading Mission</span><span>{completed.length}/{chapters.length}</span></div>
            <div className="h-2 bg-[#1e293b] rounded-full overflow-hidden">
              <motion.div animate={{ width: `${progress}%` }} className="h-full rounded-full bg-gradient-to-r from-[#EC4899] to-[#3B82F6]" />
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20">
            <Zap size={13} className="text-yellow-400" />
            <span className="text-yellow-400 text-sm font-bold font-mono">{(2450 + totalXP).toLocaleString()} XP</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 mb-3">
            <TrendingUp size={12} className="text-emerald-400" />
            <span className="text-emerald-400 text-xs font-bold tracking-widest">TRADING BASICS MISSION</span>
          </div>
          <h1 className="text-white mb-2" style={{ fontWeight: 800, fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}>
            Master the{" "}
            <span className="bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] bg-clip-text text-transparent">Market</span>
          </h1>
          <p className="text-slate-400 max-w-md mx-auto text-sm">Learn to trade with real market simulations. Buy. Sell. Learn. Earn XP.</p>
        </motion.div>

        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          {chapters.map((ch, i) => {
            const isCompleted = completed.includes(i);
            const isLocked = i > 0 && !completed.includes(i - 1);
            return (
              <button key={i} onClick={() => !isLocked && setActiveChapter(i)}
                className={`flex-shrink-0 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                  activeChapter === i ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-300" :
                  isCompleted ? "border-emerald-500/30 text-emerald-400" :
                  isLocked ? "border-[#1e293b] text-slate-600 cursor-not-allowed opacity-40" :
                  "border-[#1e293b] text-slate-400 hover:text-white"
                }`}>
                {isCompleted && <CheckCircle size={13} className="inline mr-1.5" />}
                {ch.title} <span className="ml-1 text-xs opacity-60">+{ch.xp}XP</span>
              </button>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div key={activeChapter} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
            <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-6">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full mb-4 text-xs font-bold"
                style={{ background: `${chapter.color}20`, color: chapter.color }}>
                Chapter {activeChapter + 1}
              </div>
              <h2 className="text-white font-bold text-xl mb-4">{chapter.title}</h2>
              {activeChapter === 0 && (
                <div className="space-y-3 text-slate-400 text-sm leading-relaxed">
                  <p>Before you can trade, you need to know your weapons — the order types:</p>
                  {[
                    { type: "Market Order", desc: "Buy/sell immediately at current market price. Fast but unpredictable in volatile markets.", icon: "⚡" },
                    { type: "Limit Order", desc: "Set your price. Order executes only when stock reaches your desired price.", icon: "🎯" },
                    { type: "Stop Loss", desc: "Automatically sells when price drops to a set level. Protects you from big losses.", icon: "🛡️" },
                    { type: "GTT (Good Till Triggered)", desc: "Set once, remains active until triggered. Great for passive investors.", icon: "⏰" },
                  ].map(o => (
                    <div key={o.type} className="bg-[#0a1628] border border-[#1e293b] rounded-xl p-3 flex gap-3">
                      <span className="text-xl shrink-0">{o.icon}</span>
                      <div>
                        <div className="text-white font-semibold text-sm">{o.type}</div>
                        <div className="text-slate-400 text-xs mt-0.5">{o.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {activeChapter === 1 && (
                <div className="space-y-3 text-slate-400 text-sm leading-relaxed">
                  <p>Chart patterns are recurring formations that hint at future price direction. Here are the most powerful ones:</p>
                  {[
                    { pattern: "Head & Shoulders", signal: "Bearish Reversal", rel: "Sell signal after uptrend", icon: "👤" },
                    { pattern: "Double Bottom", signal: "Bullish Reversal", rel: "Buy signal after downtrend", icon: "W" },
                    { pattern: "Bull Flag", signal: "Bullish Continuation", rel: "Uptrend pause before surge", icon: "🚩" },
                    { pattern: "Symmetrical Triangle", signal: "Breakout Pending", rel: "Big move incoming", icon: "△" },
                  ].map(p => (
                    <div key={p.pattern} className="bg-[#0a1628] border border-[#1e293b] rounded-xl p-3 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#1e293b] flex items-center justify-center text-sm shrink-0">{p.icon}</div>
                      <div className="flex-1">
                        <div className="text-white font-semibold text-sm">{p.pattern}</div>
                        <div className="text-slate-500 text-xs">{p.rel}</div>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${p.signal.includes("Bullish") ? "bg-emerald-500/10 text-emerald-400" : p.signal.includes("Bearish") ? "bg-red-500/10 text-red-400" : "bg-yellow-500/10 text-yellow-400"}`}>
                        {p.signal}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {activeChapter === 2 && (
                <div className="space-y-3 text-slate-400 text-sm leading-relaxed">
                  <p>The best traders aren't the ones who pick the most winners — they're the ones who manage risk the best.</p>
                  {[
                    { rule: "The 1% Rule", desc: "Never risk more than 1% of your total capital on a single trade. Protects from ruin." },
                    { rule: "Risk:Reward Ratio", desc: "Always aim for at least 1:2 R:R. Risk ₹100 to make ₹200. Math works in your favor." },
                    { rule: "Position Sizing", desc: "Size your trades based on distance to stop loss. Larger stop = smaller position." },
                    { rule: "Diversification", desc: "Never concentrate more than 10% in one sector. Spread the risk." },
                  ].map((r, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-1.5 rounded-full bg-red-500 shrink-0 mt-1" style={{ minHeight: "36px" }} />
                      <div>
                        <div className="text-white font-semibold text-sm">{r.rule}</div>
                        <div className="text-slate-400 text-xs mt-0.5">{r.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5">
              {!completed.includes(activeChapter) ? (
                <button onClick={completeChapter} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-bold text-sm shadow-[0_0_20px_rgba(236,72,153,0.3)]">
                  Complete Chapter → +{chapter.xp} XP
                </button>
              ) : (
                <div className="text-center">
                  <CheckCircle size={24} className="text-emerald-400 mx-auto mb-1" />
                  <div className="text-emerald-400 font-semibold text-sm">Done! +{chapter.xp} XP</div>
                </div>
              )}
            </div>
          </motion.div>

          <TradingSimulator />
        </div>

        {completed.length === chapters.length && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 text-center bg-gradient-to-br from-emerald-500/10 to-yellow-500/10 border border-emerald-500/20 rounded-2xl p-8">
            <div className="text-4xl mb-3">⚡</div>
            <div className="text-white font-bold text-xl mb-1">Trading Master Achieved!</div>
            <div className="text-emerald-400 font-mono">+{totalXP} XP earned</div>
            <Link to="/" className="inline-flex items-center gap-2 mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-bold text-sm shadow-[0_0_30px_rgba(236,72,153,0.4)]">
              Return to Hub <ArrowRight size={15} />
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
