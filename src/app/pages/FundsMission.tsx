import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight, Shield, Zap, CheckCircle } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const allocationData = [
  { name: "Equity", value: 60, color: "#8B4513" },
  { name: "Debt", value: 25, color: "#A0522D" },
  { name: "Gold", value: 10, color: "#CD853F" },
  { name: "REITs", value: 5, color: "#D2691E" },
];

const topFunds = [
  { name: "Mirae Asset Large Cap", cat: "Large Cap", ret1Y: "+18.4%", ret3Y: "+14.2%", risk: "Moderate" },
  { name: "SBI Small Cap Fund", cat: "Small Cap", ret1Y: "+31.8%", ret3Y: "+22.1%", risk: "High" },
  { name: "HDFC Balanced Advantage", cat: "Hybrid", ret1Y: "+15.2%", ret3Y: "+12.8%", risk: "Low-Mod" },
  { name: "Parag Parikh Flexi Cap", cat: "Flexi Cap", ret1Y: "+22.6%", ret3Y: "+17.4%", risk: "Moderate" },
];

const chapters = [
  { title: "Fund Types", xp: 120, color: "#8b5cf6" },
  { title: "NAV & Returns", xp: 160, color: "#10b981" },
  { title: "Portfolio Strategy", xp: 220, color: "#f59e0b" },
];

export function FundsMission() {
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
            <div className="flex justify-between text-xs text-slate-400 mb-1"><span>Funds Mission</span><span>{completed.length}/{chapters.length}</span></div>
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 mb-3">
            <Shield size={12} className="text-purple-400" />
            <span className="text-purple-400 text-xs font-bold tracking-widest">ADVANCED FUNDS MISSION</span>
          </div>
          <h1 className="text-white mb-2" style={{ fontWeight: 800, fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}>
            Portfolio{" "}
            <span className="bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] bg-clip-text text-transparent">Pro Mission</span>
          </h1>
        </motion.div>

        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          {chapters.map((ch, i) => {
            const isCompleted = completed.includes(i);
            const isLocked = i > 0 && !completed.includes(i - 1);
            return (
              <button key={i} onClick={() => !isLocked && setActiveChapter(i)}
                className={`flex-shrink-0 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                  activeChapter === i ? "border-purple-500/50 bg-purple-500/10 text-purple-300" :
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
                  <p>Mutual funds pool money from many investors and invest in a diversified portfolio managed by professionals.</p>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { type: "Equity Funds", desc: "Invest in stocks", risk: "High", icon: "📈" },
                      { type: "Debt Funds", desc: "Bonds & securities", risk: "Low", icon: "🔒" },
                      { type: "Hybrid Funds", desc: "Mix of both", risk: "Medium", icon: "⚖️" },
                      { type: "Index Funds", desc: "Track an index", risk: "Medium", icon: "📊" },
                    ].map(f => (
                      <div key={f.type} className="bg-[#0a1628] border border-[#1e293b] rounded-xl p-3">
                        <div className="text-xl mb-1">{f.icon}</div>
                        <div className="text-white font-semibold text-sm">{f.type}</div>
                        <div className="text-slate-500 text-xs">{f.desc}</div>
                        <div className="text-slate-400 text-xs mt-1">Risk: {f.risk}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {activeChapter === 1 && (
                <div className="space-y-3 text-slate-400 text-sm leading-relaxed">
                  <p>NAV (Net Asset Value) is the per-unit price of a mutual fund. It's calculated daily based on the fund's holdings.</p>
                  <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4">
                    <p className="text-purple-200 font-semibold mb-2">📐 How NAV is Calculated</p>
                    <p className="font-mono text-xs text-slate-300">(Assets - Liabilities) ÷ Total Units = NAV</p>
                  </div>
                  <p>Returns in mutual funds are measured by CAGR (Compounded Annual Growth Rate). A fund with 3-year CAGR of 15% means your money grew 15% per year on average.</p>
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3">
                    <p className="text-emerald-300 text-xs">💡 Always compare fund returns against their benchmark index and category average — not just absolute numbers.</p>
                  </div>
                </div>
              )}
              {activeChapter === 2 && (
                <div className="space-y-3 text-slate-400 text-sm leading-relaxed">
                  <p>A great portfolio isn't just about picking good funds — it's about the right mix of asset classes for your goals and risk tolerance.</p>
                  {[
                    { age: "20-30 yrs", eq: "80%", debt: "15%", gold: "5%" },
                    { age: "30-45 yrs", eq: "65%", debt: "25%", gold: "10%" },
                    { age: "45-60 yrs", eq: "45%", debt: "40%", gold: "15%" },
                  ].map(row => (
                    <div key={row.age} className="bg-[#0a1628] border border-[#1e293b] rounded-lg p-3 flex justify-between items-center text-xs">
                      <span className="text-white font-semibold">{row.age}</span>
                      <span className="text-emerald-400">Equity: {row.eq}</span>
                      <span className="text-blue-400">Debt: {row.debt}</span>
                      <span className="text-yellow-400">Gold: {row.gold}</span>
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
                  <div className="text-emerald-400 font-semibold text-sm">Chapter Complete! +{chapter.xp} XP</div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: Charts + Fund List */}
          <div className="space-y-5">
            <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5">
              <div className="text-white font-semibold text-sm mb-4">Ideal Portfolio Mix</div>
              <div className="flex items-center justify-center">
                <PieChart width={200} height={160}>
                  <Pie data={allocationData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" stroke="none" paddingAngle={3}>
                    {allocationData.map((d, i) => <Cell key={i} fill={d.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px", color: "#fff", fontSize: "11px" }}
                    formatter={(v: number) => [`${v}%`, ""]} />
                </PieChart>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {allocationData.map(d => (
                  <div key={d.name} className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 rounded-sm shrink-0" style={{ background: d.color }} />
                    <span className="text-slate-400">{d.name}</span>
                    <span className="text-white font-mono ml-auto">{d.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5">
              <div className="text-white font-semibold text-sm mb-4">Top Performing Funds</div>
              <div className="space-y-3">
                {topFunds.map((f, i) => (
                  <div key={i} className="bg-[#0a1628] border border-[#1e293b] rounded-xl p-3">
                    <div className="flex justify-between items-start mb-1">
                      <div className="text-white text-xs font-semibold">{f.name}</div>
                      <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "#D2691E20", color: "#D2691E" }}>{f.cat}</span>
                    </div>
                    <div className="flex gap-3 text-xs">
                      <span className="text-emerald-400">1Y: {f.ret1Y}</span>
                      <span className="text-blue-400">3Y: {f.ret3Y}</span>
                      <span className="text-slate-500">Risk: {f.risk}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {completed.length === chapters.length && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 text-center bg-gradient-to-br from-purple-500/10 to-yellow-500/10 border border-purple-500/20 rounded-2xl p-8">
            <div className="text-4xl mb-3">🛡️</div>
            <div className="text-white font-bold text-xl mb-1">Portfolio Pro Achieved!</div>
            <div className="text-purple-400 font-mono">+{totalXP} XP earned</div>
            <Link to="/" className="inline-flex items-center gap-2 mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-bold text-sm shadow-[0_0_30px_rgba(236,72,153,0.4)]">
              Return to Hub <ArrowRight size={15} />
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
