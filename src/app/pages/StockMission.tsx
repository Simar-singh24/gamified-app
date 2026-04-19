import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  Zap,
  Trophy,
  CheckCircle,
  Lock,
  BookOpen,
  TrendingUp,
  BarChart2,
  Target,
  Star,
  ChevronRight,
  Flame,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const chapters = [
  {
    id: 1,
    title: "What is a Stock?",
    subtitle: "Chapter 1 · Foundations",
    xp: 100,
    color: "#EC4899",
    icon: <BookOpen size={20} />,
    tag: "INTRO",
    content: {
      story: [
        "In the year 2035, the city of Mumbai is the financial hub of the world. You — a rookie investor — just received ₹10,000 from your uncle with one message:",
        "\"Make it grow, or lose it all.\"",
        "You walk into the stock market for the first time. The screens flash numbers. People buy. People sell. Chaos. But you know there's a pattern here.",
      ],
      theory: {
        title: "📚 Stock 101",
        points: [
          { head: "What is a Stock?", body: "A stock represents a small ownership stake in a company. When you buy 1 share of Reliance, you own a tiny piece of Reliance Industries." },
          { head: "Why Companies Issue Stocks?", body: "Companies raise money by selling shares to the public. This money is used for expansion, R&D, or paying off debt." },
          { head: "How You Make Money?", body: "Two ways: 1) Capital gains — the stock price goes up. 2) Dividends — the company pays you from its profits." },
          { head: "Stock Exchanges in India", body: "NSE (National Stock Exchange) and BSE (Bombay Stock Exchange) are where stocks are traded. SEBI regulates them." },
        ],
      },
    },
    quiz: [
      {
        q: "What does buying a stock represent?",
        options: ["Lending money to a company", "Owning a small piece of a company", "Getting a fixed return", "A government bond"],
        correct: 1,
        explanation: "A stock represents ownership in a company. Shareholders are part-owners.",
      },
      {
        q: "Which regulator oversees Indian stock markets?",
        options: ["RBI", "SEBI", "IRDAI", "PFRDA"],
        correct: 1,
        explanation: "SEBI (Securities and Exchange Board of India) is the regulator for Indian capital markets.",
      },
    ],
    chart: "intro",
  },
  {
    id: 2,
    title: "Reading Price Charts",
    subtitle: "Chapter 2 · Technical Basics",
    xp: 150,
    color: "#3b82f6",
    icon: <BarChart2 size={20} />,
    tag: "TECHNICAL",
    content: {
      story: [
        "Armed with your newfound knowledge, you open a chart. Lines move up and down like a wild river. But a veteran trader taps your shoulder:",
        "\"The chart tells you everything. Past, present, and a hint of the future. Learn to read it like a language.\"",
        "You study the patterns. Green candles. Red candles. Support. Resistance. It all starts to click.",
      ],
      theory: {
        title: "📊 Chart Analysis",
        points: [
          { head: "Candlestick Charts", body: "Each candle shows 4 prices: Open, High, Low, Close. A green candle means price went up; red means it went down." },
          { head: "Support & Resistance", body: "Support is a price level where buyers step in. Resistance is where sellers dominate. These are key decision zones." },
          { head: "Volume", body: "Volume confirms moves. A price breakout with high volume is more trustworthy than one with low volume." },
          { head: "Moving Averages", body: "MA smooths out price noise. A 50-day MA crossing above the 200-day MA is called a 'Golden Cross' — a bullish signal." },
        ],
      },
    },
    quiz: [
      {
        q: "What does a green candlestick indicate?",
        options: ["Price fell", "Price rose", "Volume was high", "Market was closed"],
        correct: 1,
        explanation: "A green (bullish) candle means the closing price was higher than the opening price.",
      },
      {
        q: "What is a 'Golden Cross'?",
        options: ["Gold price surge", "50-day MA crosses above 200-day MA", "High volume signal", "SEBI alert"],
        correct: 1,
        explanation: "The Golden Cross is when the 50-day MA crosses above the 200-day MA, signaling a bullish trend.",
      },
    ],
    chart: "candle",
  },
  {
    id: 3,
    title: "Fundamental Analysis",
    subtitle: "Chapter 3 · Deep Dive",
    xp: 200,
    color: "#8b5cf6",
    icon: <Target size={20} />,
    tag: "FUNDAMENTAL",
    content: {
      story: [
        "You've learned to read charts like a pro. But there's another layer — the company itself.",
        "A wise analyst hands you a company's balance sheet. \"This,\" she says, \"is the company's soul. Numbers don't lie.\"",
        "You dive deep into revenues, profits, PE ratios, and debt. This is where real investors separate from gamblers.",
      ],
      theory: {
        title: "🔍 Fundamental Analysis",
        points: [
          { head: "PE Ratio", body: "Price-to-Earnings ratio tells you how much you pay for ₹1 of earnings. A PE of 20 means you pay ₹20 for ₹1 of profit. Compare with sector average." },
          { head: "EPS (Earnings Per Share)", body: "Net profit divided by total shares. Higher EPS = more profitable per share. Look for consistent EPS growth." },
          { head: "Revenue & Profit Growth", body: "Check if revenue and net profit are growing year-over-year. Consistent 15-20% growth is excellent for a mid-cap stock." },
          { head: "Debt-to-Equity Ratio", body: "High debt = higher risk. D/E below 1 is generally safe. Some industries like banking have naturally higher D/E." },
        ],
      },
    },
    quiz: [
      {
        q: "A PE ratio of 15 means you pay ₹15 for...",
        options: ["₹1 of revenue", "₹1 of debt", "₹1 of earnings", "₹1 of assets"],
        correct: 2,
        explanation: "PE (Price to Earnings) = Stock Price / EPS. So PE of 15 means you pay ₹15 for every ₹1 of annual earnings.",
      },
      {
        q: "What does a low Debt-to-Equity ratio typically indicate?",
        options: ["High risk company", "Company is bankrupt", "Lower financial risk", "High revenue growth"],
        correct: 2,
        explanation: "A low D/E ratio means the company relies less on debt financing, which generally means lower financial risk.",
      },
    ],
    chart: "fundamental",
  },
  {
    id: 4,
    title: "Build Your Portfolio",
    subtitle: "Chapter 4 · Strategy",
    xp: 250,
    color: "#f59e0b",
    icon: <TrendingUp size={20} />,
    tag: "STRATEGY",
    content: {
      story: [
        "Three months have passed. Your ₹10,000 is now ₹13,400 — a 34% return.",
        "Your uncle calls: \"Not bad, rookie. But do you have a strategy, or were you just lucky?\"",
        "You smile. You've learned the difference between trading and investing. Now it's time to build a real portfolio.",
      ],
      theory: {
        title: "💼 Portfolio Building",
        points: [
          { head: "Diversification", body: "Don't put all eggs in one basket. Spread across sectors (IT, Banking, FMCG, Pharma) and market caps (large, mid, small)." },
          { head: "Position Sizing", body: "Never put more than 5-10% in a single stock. This limits your downside if one investment goes wrong." },
          { head: "Asset Allocation", body: "As a rule: 100 minus your age = equity %. At 25: 75% equity, 25% debt. Adjust based on risk appetite." },
          { head: "Rebalancing", body: "Review your portfolio every 6 months. Sell winners that have grown too large, and buy underperformers at a discount." },
        ],
      },
    },
    quiz: [
      {
        q: "What is the maximum recommended allocation to a single stock?",
        options: ["50%", "25%", "5-10%", "No limit"],
        correct: 2,
        explanation: "Financial advisors typically recommend limiting any single stock to 5-10% of your portfolio to manage concentration risk.",
      },
      {
        q: "What is portfolio rebalancing?",
        options: ["Selling all stocks", "Adjusting portfolio back to target allocation", "Only buying new stocks", "Paying dividends"],
        correct: 1,
        explanation: "Rebalancing means periodically adjusting your portfolio to maintain your desired asset allocation as prices change.",
      },
    ],
    chart: "portfolio",
  },
];

function generateChartData(type: string) {
  if (type === "intro") {
    let p = 1000;
    return Array.from({ length: 24 }, (_, i) => {
      p += (Math.random() - 0.42) * 80;
      return { month: `M${i + 1}`, price: Math.max(800, Math.round(p)) };
    });
  }
  if (type === "candle") {
    return Array.from({ length: 20 }, (_, i) => ({
      day: `D${i + 1}`,
      close: 500 + Math.sin(i / 2) * 80 + i * 5,
      ma50: 500 + i * 4,
    }));
  }
  if (type === "fundamental") {
    return ["FY21", "FY22", "FY23", "FY24", "FY25"].map((y, i) => ({
      year: y,
      revenue: 4000 + i * 800,
      profit: 600 + i * 180,
    }));
  }
  if (type === "portfolio") {
    return [
      { sector: "IT", alloc: 25 },
      { sector: "BFSI", alloc: 20 },
      { sector: "FMCG", alloc: 15 },
      { sector: "Pharma", alloc: 15 },
      { sector: "Auto", alloc: 10 },
      { sector: "Others", alloc: 15 },
    ];
  }
  return [];
}

function ChapterChart({ type }: { type: string }) {
  const data = generateChartData(type);
  if (type === "intro") {
    return (
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#EC4899" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#EC4899" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis hide domain={["auto", "auto"]} />
          <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px", color: "#fff", fontSize: "11px" }} />
          <Area type="monotone" dataKey="price" stroke="#EC4899" strokeWidth={2} fill="url(#cg)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    );
  }
  if (type === "candle") {
    return (
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="cg2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis hide domain={["auto", "auto"]} />
          <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px", color: "#fff", fontSize: "11px" }} />
          <Area type="monotone" dataKey="close" stroke="#3b82f6" strokeWidth={2} fill="url(#cg2)" dot={false} />
          <Area type="monotone" dataKey="ma50" stroke="#f59e0b" strokeWidth={1.5} fill="none" dot={false} strokeDasharray="4 2" />
        </AreaChart>
      </ResponsiveContainer>
    );
  }
  if (type === "fundamental") {
    return (
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} barCategoryGap="30%">
          <XAxis dataKey="year" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis hide />
          <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px", color: "#fff", fontSize: "11px" }}
            formatter={(v: number) => [`₹${v}Cr`, ""]} />
          <Bar dataKey="revenue" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
          <Bar dataKey="profit" fill="#EC4899" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    );
  }
  if (type === "portfolio") {
    const colors = ["#EC4899", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"];
    return (
      <div className="space-y-2">
        {data.map((d: { sector: string; alloc: number }, i: number) => (
          <div key={d.sector} className="flex items-center gap-3">
            <span className="text-slate-400 text-xs w-14">{d.sector}</span>
            <div className="flex-1 h-2 bg-[#1e293b] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(d.alloc / 40) * 100}%` }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="h-full rounded-full"
                style={{ background: colors[i] }}
              />
            </div>
            <span className="text-white text-xs font-mono w-8">{d.alloc}%</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
}

function QuizCard({ quiz, onComplete }: { quiz: typeof chapters[0]["quiz"]; onComplete: (correct: number) => void }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExpl, setShowExpl] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = quiz[current];

  function handleSelect(i: number) {
    if (selected !== null) return;
    setSelected(i);
    setShowExpl(true);
    if (i === q.correct) setScore((s) => s + 1);
  }

  function next() {
    if (current < quiz.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setShowExpl(false);
    } else {
      setDone(true);
      onComplete(score + (selected === q.correct ? 1 : 0));
    }
  }

  if (done) {
    const finalScore = score + (selected === q.correct ? 1 : 0);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className="text-4xl mb-3">{finalScore === quiz.length ? "🏆" : finalScore >= 1 ? "⭐" : "📚"}</div>
        <div className="text-white font-bold text-xl mb-1">
          {finalScore}/{quiz.length} Correct!
        </div>
        <div className="text-[#EC4899] font-semibold">+{finalScore * 50} XP Earned</div>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <span className="text-slate-400 text-sm">Question {current + 1}/{quiz.length}</span>
        <div className="flex gap-1">
          {quiz.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${i < current ? "bg-emerald-400" : i === current ? "bg-blue-400" : "bg-[#1e293b]"}`} />
          ))}
        </div>
      </div>
      <p className="text-white font-semibold mb-4 text-sm leading-relaxed">{q.q}</p>
      <div className="space-y-2 mb-4">
        {q.options.map((opt, i) => {
          let cls = "bg-[#0f172a] border border-[#1e293b] text-slate-300 hover:border-blue-500/50 hover:text-white";
          if (selected !== null) {
            if (i === q.correct) cls = "bg-emerald-500/10 border-emerald-500 text-emerald-300";
            else if (i === selected && i !== q.correct) cls = "bg-red-500/10 border-red-500 text-red-300";
            else cls = "bg-[#0f172a] border border-[#1e293b] text-slate-500 opacity-50";
          }
          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all duration-200 border ${cls}`}
            >
              <span className="font-mono text-slate-500 mr-2">{String.fromCharCode(65 + i)}.</span>
              {opt}
            </button>
          );
        })}
      </div>
      {showExpl && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3 mb-4 text-blue-200 text-xs leading-relaxed"
        >
          💡 {q.explanation}
        </motion.div>
      )}
      {selected !== null && (
        <button
          onClick={next}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(236,72,153,0.3)]"
        >
          {current < quiz.length - 1 ? "Next Question" : "Complete Chapter"}
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
}

export function StockMission() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [completedChapters, setCompletedChapters] = useState<number[]>([]);
  const [totalXP, setTotalXP] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [streak] = useState(14);

  const chapter = chapters[activeChapter];
  const progress = (completedChapters.length / chapters.length) * 100;

  function handleChapterComplete(score: number) {
    if (!completedChapters.includes(chapter.id)) {
      const xpEarned = chapter.xp + score * 50;
      setCompletedChapters((prev) => [...prev, chapter.id]);
      setTotalXP((prev) => prev + xpEarned);
    }
    setShowQuiz(false);
  }

  return (
    <div className="min-h-screen" style={{ background: "#050505", fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* Top bar */}
      <div className="sticky top-16 z-40 border-b border-[#1e293b] bg-[#030712]/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
            <ArrowLeft size={16} />
            Back to Hub
          </Link>

          {/* Progress */}
          <div className="flex-1 max-w-sm">
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Mission Progress</span>
              <span>{completedChapters.length}/{chapters.length} chapters</span>
            </div>
            <div className="h-2 bg-[#1e293b] rounded-full overflow-hidden">
                <motion.div
                  animate={{ width: `${progress}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#EC4899] to-[#3B82F6]"
                  transition={{ duration: 0.5 }}
                />
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-orange-400 text-sm font-semibold">
              <Flame size={14} />
              {streak}d
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20">
              <Zap size={13} className="text-yellow-400" />
              <span className="text-yellow-400 text-sm font-bold" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                {(2450 + totalXP).toLocaleString()} XP
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Mission header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 mb-3">
            <BarChart2 size={12} className="text-blue-400" />
            <span className="text-blue-400 text-xs font-bold tracking-widest">STOCK ANALYSIS MISSION</span>
          </div>
          <h1 className="text-white mb-3" style={{ fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Crack the{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Stock Code
            </span>
          </h1>
          <p className="text-slate-400 max-w-lg mx-auto">
            A 4-chapter storyline that takes you from knowing nothing about stocks to building a real portfolio strategy.
          </p>
        </motion.div>

        {/* Chapter selector */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {chapters.map((ch, i) => {
            const isCompleted = completedChapters.includes(ch.id);
            const isLocked = i > 0 && !completedChapters.includes(chapters[i - 1].id);
            const isActive = activeChapter === i;
            return (
              <motion.button
                key={ch.id}
                whileHover={isLocked ? {} : { scale: 1.02 }}
                onClick={() => !isLocked && setActiveChapter(i)}
                className={`flex-shrink-0 flex flex-col items-start p-4 rounded-2xl border transition-all duration-200 min-w-[160px] text-left ${
                  isActive
                    ? "border-blue-500/50 bg-blue-500/10"
                    : isCompleted
                    ? "border-emerald-500/30 bg-emerald-500/5"
                    : isLocked
                    ? "border-[#1e293b] bg-[#0f172a] opacity-40 cursor-not-allowed"
                    : "border-[#1e293b] bg-[#0f172a] hover:border-[#2a3a55] cursor-pointer"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: `${ch.color}20`, color: ch.color }}>
                    {isCompleted ? <CheckCircle size={14} /> : isLocked ? <Lock size={14} /> : ch.icon}
                  </div>
                  <span className="text-xs px-1.5 py-0.5 rounded font-bold"
                    style={{ background: `${ch.color}15`, color: ch.color }}>
                    {ch.tag}
                  </span>
                </div>
                <div className="text-white text-sm font-semibold">{ch.title}</div>
                <div className="text-slate-500 text-xs mt-0.5">{ch.xp} XP</div>
              </motion.button>
            );
          })}
        </div>

        {/* Main Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeChapter}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-5 gap-6"
          >
            {/* Story + Theory */}
            <div className="lg:col-span-3 space-y-5">
              {/* Story Panel */}
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl overflow-hidden">
                <div className="px-5 py-3 border-b border-[#1e293b] flex items-center gap-2"
                  style={{ background: `${chapter.color}10` }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: chapter.color }} />
                  <span className="text-sm font-semibold" style={{ color: chapter.color }}>Story · {chapter.subtitle}</span>
                </div>
                <div className="p-5 space-y-4">
                  {chapter.content.story.map((para, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.15 }}
                      className={`leading-relaxed text-sm ${i === 0 ? "text-slate-300 italic" : "text-slate-400"}`}
                    >
                      {i === 0 ? `"${para}"` : para}
                    </motion.p>
                  ))}
                </div>
              </div>

              {/* Theory Panel */}
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl overflow-hidden">
                <div className="px-5 py-3 border-b border-[#1e293b]">
                  <span className="text-white font-semibold text-sm">{chapter.content.theory.title}</span>
                </div>
                <div className="p-5 space-y-4">
                  {chapter.content.theory.points.map((pt, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-3"
                    >
                      <div className="w-1 rounded-full shrink-0 mt-1" style={{ minHeight: "40px", background: chapter.color }} />
                      <div>
                        <div className="text-white font-semibold text-sm mb-0.5">{pt.head}</div>
                        <div className="text-slate-400 text-sm leading-relaxed">{pt.body}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-5">
              {/* Chart */}
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl overflow-hidden">
                <div className="px-5 py-3 border-b border-[#1e293b] flex items-center justify-between">
                  <span className="text-white font-semibold text-sm">Live Simulation</span>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-400 text-xs">LIVE</span>
                  </div>
                </div>
                <div className="p-5">
                  <ChapterChart type={chapter.chart} />
                </div>
              </div>

              {/* Quiz Panel */}
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl overflow-hidden">
                <div className="px-5 py-3 border-b border-[#1e293b] flex items-center justify-between">
                  <span className="text-white font-semibold text-sm">Knowledge Check</span>
                  <div className="flex items-center gap-1.5 text-yellow-400 text-xs font-semibold">
                    <Zap size={12} />
                    +{chapter.xp} XP
                  </div>
                </div>
                <div className="p-5">
                  {!showQuiz && !completedChapters.includes(chapter.id) ? (
                    <div className="text-center py-4">
                      <div className="text-3xl mb-3">🎯</div>
                      <div className="text-white font-semibold mb-1">Ready for the Quiz?</div>
                      <div className="text-slate-400 text-sm mb-4">Test your knowledge from this chapter</div>
                      <button
                        onClick={() => setShowQuiz(true)}
                        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold text-sm"
                      >
                        Take Quiz
                      </button>
                    </div>
                  ) : completedChapters.includes(chapter.id) ? (
                    <div className="text-center py-4">
                      <CheckCircle size={32} className="text-emerald-400 mx-auto mb-2" />
                      <div className="text-emerald-400 font-bold mb-1">Chapter Complete!</div>
                      <div className="text-slate-400 text-sm">+{chapter.xp} XP earned</div>
                    </div>
                  ) : (
                    <QuizCard quiz={chapter.quiz} onComplete={handleChapterComplete} />
                  )}
                </div>
              </div>

              {/* XP Summary */}
              {totalXP > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-br from-yellow-500/10 to-orange-500/5 border border-yellow-500/20 rounded-2xl p-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Trophy size={16} className="text-yellow-400" />
                    <span className="text-yellow-300 font-semibold text-sm">Mission XP Earned</span>
                  </div>
                  <div className="text-yellow-400 font-bold text-2xl" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                    +{totalXP} XP
                  </div>
                  <div className="text-slate-500 text-xs mt-1">{completedChapters.length} chapters completed</div>
                </motion.div>
              )}

              {/* Navigation */}
              <div className="flex gap-3">
                {activeChapter > 0 && (
                  <button
                    onClick={() => { setActiveChapter(a => a - 1); setShowQuiz(false); }}
                    className="flex-1 py-2.5 rounded-xl border border-[#1e293b] text-slate-400 hover:text-white hover:border-[#2a3a55] text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <ArrowLeft size={15} /> Prev
                  </button>
                )}
                {activeChapter < chapters.length - 1 && completedChapters.includes(chapter.id) && (
                  <button
                    onClick={() => { setActiveChapter(a => a + 1); setShowQuiz(false); }}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] text-white text-sm font-bold flex items-center justify-center gap-2"
                  >
                    Next Chapter <ArrowRight size={15} />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Completion celebration */}
        {completedChapters.length === chapters.length && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 text-center bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-2xl p-10"
          >
            <div className="text-6xl mb-4">🏆</div>
            <h2 className="text-white mb-2" style={{ fontWeight: 800, fontSize: "1.8rem" }}>Mission Complete!</h2>
            <p className="text-slate-400 mb-6">You've mastered Stock Analysis. Total XP earned: <span className="text-yellow-400 font-bold">{totalXP}</span></p>
            <div className="flex flex-wrap gap-3 justify-center mb-6">
              {["Stock Analyst", "Chart Reader", "Fundamental Pro", "Portfolio Builder"].map((b) => (
                <span key={b} className="px-4 py-2 rounded-full bg-yellow-500/20 border border-yellow-500/40 text-yellow-300 text-sm font-semibold">
                  🏅 {b}
                </span>
              ))}
            </div>
            <Link to="/" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#3B82F6] text-white font-bold shadow-[0_0_30px_rgba(236,72,153,0.4)]">
              Return to Mission Hub <ArrowRight size={16} />
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}