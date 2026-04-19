import { useState } from "react";
import { motion } from "motion/react";
import { Trophy, Flame, Zap, Star, ChevronUp, ChevronDown, Minus } from "lucide-react";

const leaderboardData = [
  { rank: 1, name: "Aryan_Bull", avatar: "A", xp: 48200, streak: 67, badge: "🏆", change: "up", missions: 84, pnl: "+34.2%", tier: "Legend" },
  { rank: 2, name: "QuantKing_V", avatar: "Q", xp: 41750, streak: 54, badge: "⚡", change: "same", missions: 71, pnl: "+28.9%", tier: "Diamond" },
  { rank: 3, name: "DeepakInvests", avatar: "D", xp: 38400, streak: 42, badge: "🔥", change: "up", missions: 65, pnl: "+26.1%", tier: "Diamond" },
  { rank: 4, name: "StockWizard_R", avatar: "S", xp: 33120, streak: 38, badge: "⭐", change: "down", missions: 58, pnl: "+22.7%", tier: "Platinum" },
  { rank: 5, name: "NiftyStar99", avatar: "N", xp: 29800, streak: 31, badge: "💎", change: "up", missions: 51, pnl: "+19.4%", tier: "Platinum" },
  { rank: 6, name: "PriyaTrader", avatar: "P", xp: 26400, streak: 28, badge: "🎯", change: "same", missions: 47, pnl: "+17.2%", tier: "Gold" },
  { rank: 7, name: "AlgoBot_K", avatar: "A", xp: 23100, streak: 21, badge: "🚀", change: "up", missions: 42, pnl: "+15.8%", tier: "Gold" },
  { rank: 8, name: "MFMaster_T", avatar: "M", xp: 19750, streak: 18, badge: "📈", change: "down", missions: 37, pnl: "+13.5%", tier: "Silver" },
  { rank: 9, name: "IndexFund_Y", avatar: "I", xp: 16200, streak: 14, badge: "💰", change: "up", missions: 31, pnl: "+11.2%", tier: "Silver" },
  { rank: 10, name: "ZeroToHero_L", avatar: "Z", xp: 12800, streak: 9, badge: "🌟", change: "same", missions: 25, pnl: "+8.9%", tier: "Bronze" },
];

const tierColors: Record<string, string> = {
  Legend: "#f59e0b",
  Diamond: "#3b82f6",
  Platinum: "#a78bfa",
  Gold: "#fbbf24",
  Silver: "#94a3b8",
  Bronze: "#b45309",
};

const weeklyChallenge = [
  { label: "Best PnL of the week", user: "Aryan_Bull", value: "+34.2%", icon: "📈" },
  { label: "Longest streak", user: "Aryan_Bull", value: "67 days", icon: "🔥" },
  { label: "Most missions", user: "Aryan_Bull", value: "84 done", icon: "🎯" },
];

export function Leaderboard() {
  const [tab, setTab] = useState<"global" | "weekly" | "friends">("global");
  const [hover, setHover] = useState<number | null>(null);

  const tabs = [
    { key: "global", label: "Global" },
    { key: "weekly", label: "Weekly" },
    { key: "friends", label: "Friends" },
  ];

  return (
    <section id="leaderboard" className="py-24 px-4 relative overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 50% 100%, #ffffff 0%, #f5f5dc 60%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #8B4513 40%, #A0522D 60%, transparent)" }} />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-4">
            <Trophy size={12} className="text-yellow-400" />
            <span className="text-yellow-400 text-xs font-semibold tracking-widest">HALL OF FAME</span>
          </div>
          <h2 className="text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Global{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Leaderboard
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Compete with investors worldwide. Maintain streaks, complete missions and climb to the top.
          </p>
        </motion.div>

        {/* Weekly Challenges */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {weeklyChallenge.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gradient-to-br from-yellow-500/10 to-orange-500/5 border border-yellow-500/20 rounded-2xl p-4 flex items-center gap-3"
            >
              <span className="text-2xl">{c.icon}</span>
              <div>
                <div className="text-slate-400 text-xs">{c.label}</div>
                <div className="text-white font-semibold text-sm">{c.user}</div>
                <div className="text-yellow-400 text-xs font-mono">{c.value}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Leaderboard */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-1 mb-4 bg-[#0f172a] border border-[#1e293b] rounded-xl p-1 w-fit">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key as typeof tab)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    tab === t.key ? "bg-gradient-to-r from-yellow-500/30 to-orange-500/30 text-yellow-300 border border-yellow-500/30" : "text-slate-500 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Table */}
            <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="grid grid-cols-12 px-5 py-3 border-b border-[#1e293b] text-slate-500 text-xs font-semibold">
                <span className="col-span-1">#</span>
                <span className="col-span-4">Investor</span>
                <span className="col-span-2 text-right">XP</span>
                <span className="col-span-2 text-right">Streak</span>
                <span className="col-span-2 text-right">P&L</span>
                <span className="col-span-1"></span>
              </div>

              {leaderboardData.map((user, i) => (
                <motion.div
                  key={user.rank}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  onHoverStart={() => setHover(user.rank)}
                  onHoverEnd={() => setHover(null)}
                  className={`grid grid-cols-12 items-center px-5 py-3 border-b border-[#1e293b]/50 transition-colors duration-150 cursor-default ${
                    hover === user.rank ? "bg-white/3" : ""
                  } ${user.rank <= 3 ? "bg-gradient-to-r from-yellow-500/5 to-transparent" : ""}`}
                >
                  {/* Rank */}
                  <div className="col-span-1">
                    {user.rank === 1 ? (
                      <span className="text-lg">🥇</span>
                    ) : user.rank === 2 ? (
                      <span className="text-lg">🥈</span>
                    ) : user.rank === 3 ? (
                      <span className="text-lg">🥉</span>
                    ) : (
                      <span className="text-slate-500 text-sm font-mono">{user.rank}</span>
                    )}
                  </div>

                  {/* User */}
                  <div className="col-span-4 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-black shrink-0"
                      style={{ background: tierColors[user.tier] }}>
                      {user.avatar}
                    </div>
                    <div>
                      <div className="text-white text-sm font-semibold">{user.name}</div>
                      <div className="text-xs" style={{ color: tierColors[user.tier] }}>{user.tier}</div>
                    </div>
                  </div>

                  {/* XP */}
                  <div className="col-span-2 text-right">
                    <div className="text-yellow-400 text-sm font-bold font-mono">{user.xp.toLocaleString()}</div>
                    <div className="text-slate-500 text-xs">XP</div>
                  </div>

                  {/* Streak */}
                  <div className="col-span-2 flex items-center justify-end gap-1">
                    <Flame size={13} className="text-orange-400" />
                    <span className="text-orange-300 text-sm font-semibold">{user.streak}d</span>
                  </div>

                  {/* PnL */}
                  <div className="col-span-2 text-right">
                    <span className="text-emerald-400 text-sm font-mono">{user.pnl}</span>
                  </div>

                  {/* Change */}
                  <div className="col-span-1 flex justify-end">
                    {user.change === "up" ? (
                      <ChevronUp size={14} className="text-emerald-400" />
                    ) : user.change === "down" ? (
                      <ChevronDown size={14} className="text-red-400" />
                    ) : (
                      <Minus size={14} className="text-slate-500" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-4">
            {/* Your stats card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 border border-emerald-500/20 rounded-2xl p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-white font-semibold">Your Stats</span>
                <span className="text-emerald-400 text-xs bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">Rank #247</span>
              </div>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-lg font-bold text-black">
                  Y
                </div>
                <div>
                  <div className="text-white font-semibold">You</div>
                  <div className="text-slate-400 text-xs">Silver Tier</div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">XP Progress</span>
                    <span className="text-yellow-400 font-mono">2,450 / 5,000</span>
                  </div>
                  <div className="h-2 bg-[#1e293b] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "49%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-yellow-500 to-orange-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "Streak", val: "14d", icon: <Flame size={12} />, color: "#ef4444" },
                    { label: "XP", val: "2,450", icon: <Zap size={12} />, color: "#f59e0b" },
                    { label: "Missions", val: "18", icon: <Star size={12} />, color: "#10b981" },
                    { label: "P&L", val: "+9.2%", icon: <Trophy size={12} />, color: "#3b82f6" },
                  ].map((s) => (
                    <div key={s.label} className="bg-black/30 rounded-lg p-2.5 flex flex-col gap-1">
                      <div className="flex items-center gap-1" style={{ color: s.color }}>
                        {s.icon}
                        <span className="text-xs">{s.label}</span>
                      </div>
                      <div className="text-white font-bold text-sm font-mono">{s.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Rewards unlockable */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5"
            >
              <div className="text-white font-semibold mb-4 flex items-center gap-2">
                <Trophy size={16} className="text-yellow-400" />
                Reward Milestones
              </div>
              <div className="space-y-3">
                {[
                  { xp: "5,000", reward: "Free Trading Course", done: false },
                  { xp: "10,000", reward: "₹500 Amazon Gift", done: false },
                  { xp: "25,000", reward: "Demat Account Premium", done: false },
                ].map((r, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-1 h-8 rounded-full bg-gradient-to-b from-yellow-500 to-orange-500 shrink-0" />
                    <div className="flex-1">
                      <div className="text-slate-400 text-xs font-mono">{r.xp} XP</div>
                      <div className="text-white text-sm font-medium">{r.reward}</div>
                    </div>
                    <div className="text-xs text-slate-500 bg-[#1e293b] px-2 py-0.5 rounded-full">Locked</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
