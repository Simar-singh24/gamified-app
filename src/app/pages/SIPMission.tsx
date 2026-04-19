import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight, Zap, Target, CheckCircle, Flame } from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";

function SIPCalculator() {
  const [monthly, setMonthly] = useState(5000);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(12);

  const data = Array.from({ length: years }, (_, i) => {
    const months = (i + 1) * 12;
    const invested = monthly * months;
    const value = monthly * (((Math.pow(1 + rate / 12 / 100, months) - 1) / (rate / 12 / 100)) * (1 + rate / 12 / 100));
    return { year: `Y${i + 1}`, invested: Math.round(invested / 1000), returns: Math.round((value - invested) / 1000) };
  });

  const last = data[data.length - 1];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-[#0a1628] border border-[#1e293b] rounded-xl p-3 text-center">
          <div className="text-slate-400 text-xs">Invested</div>
          <div className="text-white font-bold text-sm font-mono">₹{last.invested}K</div>
        </div>
        <div className="bg-[#0a1628] border border-emerald-500/20 rounded-xl p-3 text-center">
          <div className="text-slate-400 text-xs">Returns</div>
          <div className="text-emerald-400 font-bold text-sm font-mono">+₹{last.returns}K</div>
        </div>
        <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl p-3 text-center">
          <div className="text-slate-400 text-xs">Total</div>
          <div className="text-blue-300 font-bold text-sm font-mono">₹{last.invested + last.returns}K</div>
        </div>
      </div>
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Monthly SIP</span><span className="text-blue-400 font-mono">₹{monthly.toLocaleString()}</span></div>
          <input type="range" min={500} max={50000} step={500} value={monthly} onChange={e => setMonthly(+e.target.value)} className="w-full accent-blue-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Duration</span><span className="text-blue-400 font-mono">{years} Years</span></div>
          <input type="range" min={1} max={30} step={1} value={years} onChange={e => setYears(+e.target.value)} className="w-full accent-blue-500 cursor-pointer" />
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Expected Returns</span><span className="text-blue-400 font-mono">{rate}% p.a.</span></div>
          <input type="range" min={6} max={24} step={1} value={rate} onChange={e => setRate(+e.target.value)} className="w-full accent-blue-500 cursor-pointer" />
        </div>
      </div>
      <ResponsiveContainer width="100%" height={140}>
        <BarChart data={data} barCategoryGap="30%">
          <XAxis dataKey="year" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis hide />
          <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px", color: "#fff", fontSize: "11px" }}
            formatter={(v: number) => [`₹${v}K`, ""]} />
          <Bar dataKey="invested" stackId="a" fill="#1e3a5f" radius={[0, 0, 4, 4]} />
          <Bar dataKey="returns" stackId="a" fill="#A0522D" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

const chapters = [
  { title: "What is SIP?", xp: 100, color: "#3b82f6" },
  { title: "Power of Compounding", xp: 150, color: "#8b5cf6" },
  { title: "Choosing the Right Fund", xp: 200, color: "#10b981" },
];

export function SIPMission() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [totalXP, setTotalXP] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  const chapter = chapters[activeChapter];
  const progress = (completed.length / chapters.length) * 100;

  function completeChapter() {
    if (!completed.includes(activeChapter)) {
      setCompleted(p => [...p, activeChapter]);
      setTotalXP(p => p + chapter.xp);
    }
    setQuizAnswer(null);
  }

  return (
    <div className="min-h-screen" style={{ background: "#050505", fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* Header */}
      <div className="sticky top-16 z-40 border-b border-[#1e293b] bg-[#030712]/95 backdrop-blur">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-white text-sm"><ArrowLeft size={16} /> Back</Link>
          <div className="flex-1 max-w-sm">
            <div className="flex justify-between text-xs text-slate-400 mb-1"><span>SIP Mission</span><span>{completed.length}/{chapters.length}</span></div>
            <div className="h-2 bg-[#1e293b] rounded-full overflow-hidden">
              <motion.div animate={{ width: `${progress}%` }} className="h-full rounded-full bg-gradient-to-r from-[#EC4899] to-[#8B5CF6]" />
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 mb-3">
            <Target size={12} className="text-blue-400" />
            <span className="text-blue-400 text-xs font-bold tracking-widest">SIP & MUTUAL FUNDS MISSION</span>
          </div>
          <h1 className="text-white mb-2" style={{ fontWeight: 800, fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}>
            Wealth Builder{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Mission</span>
          </h1>
          <p className="text-slate-400 max-w-md mx-auto text-sm">Master the art of systematic investing and let compounding do the heavy lifting.</p>
        </motion.div>

        {/* Chapter tabs */}
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          {chapters.map((ch, i) => {
            const isCompleted = completed.includes(i);
            const isLocked = i > 0 && !completed.includes(i - 1);
            return (
              <button key={i} onClick={() => !isLocked && setActiveChapter(i)}
                className={`flex-shrink-0 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                  activeChapter === i ? "border-blue-500/50 bg-blue-500/10 text-blue-300" :
                  isCompleted ? "border-emerald-500/30 text-emerald-400" :
                  isLocked ? "border-[#1e293b] text-slate-600 cursor-not-allowed opacity-40" :
                  "border-[#1e293b] text-slate-400 hover:text-white"
                }`}>
                {isCompleted && <CheckCircle size={13} className="inline mr-1.5" />}
                {ch.title}
                <span className="ml-2 text-xs opacity-60">+{ch.xp}XP</span>
              </button>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Content */}
          <motion.div key={activeChapter} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
            <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-6">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full mb-4 text-xs font-bold"
                style={{ background: `${chapter.color}20`, color: chapter.color }}>
                Chapter {activeChapter + 1}
              </div>
              <h2 className="text-white font-bold text-xl mb-4">{chapter.title}</h2>
              {activeChapter === 0 && (
                <div className="space-y-3 text-slate-400 text-sm leading-relaxed">
                  <p>SIP (Systematic Investment Plan) is a disciplined approach to investing a fixed amount regularly — weekly, monthly, or quarterly — in mutual funds.</p>
                  <p>Instead of investing a lump sum, you spread your investment over time. This reduces the impact of market volatility through <strong className="text-white">Rupee Cost Averaging</strong>.</p>
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                    <p className="text-blue-200 font-semibold mb-1">💡 Key Insight</p>
                    <p>When markets fall, your SIP buys more units. When markets rise, your value grows. Over time, average cost tends to be lower than average NAV.</p>
                  </div>
                </div>
              )}
              {activeChapter === 1 && (
                <div className="space-y-3 text-slate-400 text-sm leading-relaxed">
                  <p>Compounding is earning returns on your returns. It's the 8th wonder of the world — the longer you stay invested, the more dramatic the effect.</p>
                  <p>₹5,000/month for 30 years at 12% p.a. = <span className="text-emerald-400 font-bold">₹1.76 Crore</span>, from just ₹18 Lakh invested!</p>
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
                    <p className="text-emerald-200 font-semibold mb-1">🧮 The Rule of 72</p>
                    <p>Divide 72 by your annual return rate to find how many years it takes to double your money. At 12%: 72/12 = <strong className="text-white">6 years</strong> to double!</p>
                  </div>
                </div>
              )}
              {activeChapter === 2 && (
                <div className="space-y-3 text-slate-400 text-sm leading-relaxed">
                  <p>Not all mutual funds are the same. They vary by risk, return potential, and investment objective. Here's how to choose:</p>
                  {[
                    { type: "Large Cap", risk: "Low", ret: "10-14%", forWho: "Conservative investors" },
                    { type: "Mid Cap", risk: "Medium", ret: "14-18%", forWho: "Balanced risk-takers" },
                    { type: "Small Cap", risk: "High", ret: "18-25%", forWho: "Aggressive investors" },
                  ].map(f => (
                    <div key={f.type} className="bg-[#0a1628] border border-[#1e293b] rounded-lg p-3 flex justify-between items-center">
                      <div>
                        <div className="text-white font-semibold text-sm">{f.type}</div>
                        <div className="text-slate-500 text-xs">{f.forWho}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-emerald-400 text-sm font-mono">{f.ret}</div>
                        <div className="text-slate-500 text-xs">Risk: {f.risk}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quiz */}
            <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5">
              <div className="text-white font-semibold text-sm mb-4">Quick Check ✓</div>
              {activeChapter === 0 && (
                <div>
                  <p className="text-slate-300 text-sm mb-3">What is Rupee Cost Averaging?</p>
                  {["Buying only when prices are low", "Investing fixed amounts regularly regardless of price", "A government scheme", "Dollar-denominated investing"].map((opt, i) => (
                    <button key={i} onClick={() => setQuizAnswer(i)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm mb-2 border transition-all ${
                        quizAnswer === null ? "bg-[#0a1628] border-[#1e293b] text-slate-300 hover:border-blue-500/50" :
                        i === 1 ? "bg-emerald-500/10 border-emerald-500 text-emerald-300" :
                        i === quizAnswer && i !== 1 ? "bg-red-500/10 border-red-500 text-red-300" :
                        "bg-[#0a1628] border-[#1e293b] text-slate-500 opacity-50"
                      }`}>
                      {opt}
                    </button>
                  ))}
                  {quizAnswer !== null && !completed.includes(activeChapter) && (
                    <button onClick={completeChapter} className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-bold text-sm">
                      Complete Chapter → +{chapter.xp} XP
                    </button>
                  )}
                  {completed.includes(activeChapter) && <div className="text-center text-emerald-400 font-semibold mt-2">✓ Chapter Complete!</div>}
                </div>
              )}
              {activeChapter !== 0 && !completed.includes(activeChapter) && (
                <button onClick={completeChapter} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold text-sm">
                  Mark Complete → +{chapter.xp} XP
                </button>
              )}
              {completed.includes(activeChapter) && activeChapter !== 0 && (
                <div className="text-center text-emerald-400 font-semibold">✓ Chapter Complete! +{chapter.xp} XP</div>
              )}
            </div>
          </motion.div>

          {/* SIP Calculator */}
          <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5">
            <div className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
              <Target size={15} className="text-blue-400" />
              Interactive SIP Calculator
            </div>
            <SIPCalculator />
          </div>
        </div>

        {totalXP > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 text-center bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-8">
            <div className="text-4xl mb-3">🎯</div>
            <div className="text-white font-bold text-xl mb-1">Great Progress!</div>
            <div className="text-blue-400 font-mono text-lg">+{totalXP} XP earned</div>
            {completed.length === chapters.length && (
              <Link to="/" className="inline-flex items-center gap-2 mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold text-sm">
                Return to Hub <ArrowRight size={15} />
              </Link>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
