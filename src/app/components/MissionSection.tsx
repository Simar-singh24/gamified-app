import { useMemo, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { useNavigate } from "react-router";
import {
  TrendingUp,
  Target,
  Shield,
  BarChart2,
  Play,
  Lock,
  ChevronRight,
  Zap,
  Star,
} from "lucide-react";

type MissionCardT = {
  id: string;
  icon: React.ReactNode;
  label: string;
  title: string;
  desc: string;
  color: string;
  gradient: string;
  border: string;
  xp: number;
  lessons: number;
  route: string;
  locked: boolean;
  tag: string;
  hoverVideo: string;
};

const videoThumb =
  "https://images.unsplash.com/photo-1771778403262-c76572576352?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";

// ✅ FREE hover videos (mp4) — autoplay works because muted + playsInline
const HOVER_VIDEOS = {
  trading:
    "https://videos.pexels.com/video-files/5849611/5849611-hd_1920_1080_30fps.mp4",
  stocks:
    "https://videos.pexels.com/video-files/13139569/13139569_3840_2160_25fps.mp4",
  sip:
    "https://videos.pexels.com/video-files/5849609/5849609-hd_1920_1080_30fps.mp4",
  funds:
    "https://videos.pexels.com/video-files/5849616/5849616-hd_1920_1080_30fps.mp4",
};

const missionCards: MissionCardT[] = [
  {
    id: "trading",
    icon: <TrendingUp size={24} />,
    label: "Trading Basics",
    title: "Master the Market",
    desc: "Learn order types, chart patterns, candlesticks and real-time trade execution.",
    color: "#EC4899",
    gradient: "from-[#EC4899]/20 to-[#EC4899]/5",
    border: "border-[#EC4899]/30",
    xp: 500,
    lessons: 12,
    route: "/mission/trading",
    locked: false,
    tag: "BEGINNER",
    hoverVideo: HOVER_VIDEOS.trading,
  },
  {
    id: "stocks",
    icon: <BarChart2 size={24} />,
    label: "Stock Analysis",
    title: "Crack the Code",
    desc: "Fundamental & technical analysis, reading balance sheets, and valuation models.",
    color: "#3b82f6",
    gradient: "from-blue-500/20 to-blue-500/5",
    border: "border-blue-500/30",
    xp: 750,
    lessons: 15,
    route: "/mission/stocks",
    locked: false,
    tag: "POPULAR",
    hoverVideo: HOVER_VIDEOS.stocks,
  },
  {
    id: "sip",
    icon: <Target size={24} />,
    label: "SIP & MF",
    title: "Wealth Builder",
    desc: "Systematic investment plans, compounding magic, fund categories and selection.",
    color: "#8b5cf6",
    gradient: "from-purple-500/20 to-purple-500/5",
    border: "border-purple-500/30",
    xp: 600,
    lessons: 10,
    route: "/mission/sip",
    locked: false,
    tag: "INTERMEDIATE",
    hoverVideo: HOVER_VIDEOS.sip,
  },
  {
    id: "funds",
    icon: <Shield size={24} />,
    label: "Advanced Funds",
    title: "Portfolio Pro",
    desc: "Hedge funds, ETFs, international funds, portfolio rebalancing and tax harvesting.",
    color: "#f59e0b",
    gradient: "from-amber-500/20 to-amber-500/5",
    border: "border-amber-500/30",
    xp: 1000,
    lessons: 18,
    route: "/mission/funds",
    locked: true,
    tag: "ADVANCED",
    hoverVideo: HOVER_VIDEOS.funds,
  },
];

function MissionCard({
  card,
  index,
  onOpen,
}: {
  card: MissionCardT;
  index: number;
  onOpen: (route: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleEnter = () => {
    if (card.locked) return;
    const v = videoRef.current;
    if (!v) return;

    // Restart + play (some browsers need a user gesture; hover counts as gesture in many cases)
    try {
      v.currentTime = 0;
      const p = v.play();
      if (p && typeof (p as Promise<void>).catch === "function") {
        (p as Promise<void>).catch(() => {});
      }
    } catch {
      // ignore
    }
  };

  const handleLeave = () => {
    const v = videoRef.current;
    if (!v) return;
    try {
      v.pause();
      v.currentTime = 0;
    } catch {
      // ignore
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      whileHover={card.locked ? {} : { y: -4, scale: 1.01 }}
      onClick={() => !card.locked && onOpen(card.route)}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={[
        "relative overflow-hidden rounded-2xl p-5 transition-all duration-200",
        `bg-gradient-to-br ${card.gradient} border ${card.border}`,
        card.locked
          ? "opacity-50 cursor-not-allowed"
          : "cursor-pointer hover:shadow-lg",
        "group",
      ].join(" ")}
      style={card.locked ? {} : { boxShadow: `0 0 0 0 ${card.color}` }}
    >
      {/* Hover video layer */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <video
          ref={videoRef}
          src={card.hoverVideo}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* soften video */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, rgba(0,0,0,.65), rgba(0,0,0,.15))`,
          }}
        />
        {/* tint */}
        <div
          className="absolute inset-0"
          style={{
            background: `${card.color}12`,
          }}
        />
      </div>

      {/* Tag */}
      <div className="relative z-10 flex items-center justify-between mb-3">
        <span
          className="text-xs font-bold px-2 py-0.5 rounded-full"
          style={{
            background: `${card.color}20`,
            color: card.color,
            border: `1px solid ${card.color}40`,
          }}
        >
          {card.tag}
        </span>

        {card.locked ? (
          <Lock size={14} className="text-slate-500" />
        ) : (
          <ChevronRight size={14} style={{ color: card.color }} />
        )}
      </div>

      {/* Icon */}
      <div
        className="relative z-10 w-10 h-10 rounded-xl flex items-center justify-center mb-3"
        style={{ background: `${card.color}20`, color: card.color }}
      >
        {card.icon}
      </div>

      <div className="relative z-10 text-white font-bold mb-1">
        {card.title}
      </div>
      <div className="relative z-10 text-slate-400 text-xs leading-relaxed mb-3">
        {card.desc}
      </div>

      {/* Meta */}
      <div className="relative z-10 flex items-center gap-3 text-xs">
        <span className="flex items-center gap-1" style={{ color: card.color }}>
          <Zap size={11} />
          {card.xp} XP
        </span>
        <span className="text-slate-500">·</span>
        <span className="text-slate-200/80 flex items-center gap-1">
          <Star size={11} />
          {card.lessons} lessons
        </span>
      </div>

      {/* Glow on hover */}
      {!card.locked && (
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          style={{ boxShadow: `inset 0 0 24px ${card.color}18` }}
        />
      )}
    </motion.div>
  );
}

export function MissionSection() {
  const [playing, setPlaying] = useState(false);
  const navigate = useNavigate();

  // ✅ section opacity effect (dims until you scroll to it)
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, {
    // triggers a bit before it fully enters
    margin: "-20% 0px -20% 0px",
    once: false,
  });

  const sectionAnimate = useMemo(
    () => ({
      opacity: inView ? 1 : 0.25,
      filter: inView ? "blur(0px)" : "blur(0.2px)",
    }),
    [inView]
  );

  return (
    <motion.section
      ref={sectionRef}
      id="missions"
      className="py-24 px-4 relative overflow-hidden"
      initial={{ opacity: 0.25 }}
      animate={sectionAnimate}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, #0f1f3a 0%, #030712 60%)",
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #EC4899 40%, #3B82F6 60%, transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EC4899]/10 border border-[#EC4899]/30 mb-4">
            <Zap size={12} className="text-[#EC4899]" />
            <span className="text-[#EC4899] text-xs font-semibold tracking-widest">
              MISSION CONTROL
            </span>
          </div>
          <h2
            className="text-white mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3rem)",
            }}
          >
            Choose Your{" "}
            <span className="bg-gradient-to-r from-[#EC4899] to-[#3B82F6] bg-clip-text text-transparent">
              Investment Mission
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Story-driven learning paths that turn complex financial concepts
            into epic quests. Complete missions. Earn XP. Build real wealth
            knowledge.
          </p>
        </motion.div>

        {/* Video + Cards Grid */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Video - spans 2 cols */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div
              className="relative rounded-2xl overflow-hidden border border-[#1e293b] h-full min-h-[280px] group cursor-pointer"
              onClick={() => setPlaying(!playing)}
            >
              {playing ? (
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/p7HKvqRI_Bo?autoplay=1&mute=1"
                  title="Investment Introduction"
                  allow="autoplay; encrypted-media"
                  className="absolute inset-0 w-full h-full"
                  style={{ border: "none" }}
                />
              ) : (
                <>
                  <img
                    src={videoThumb}
                    alt="Mission Video"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/60" />
                  {/* Play button */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 rounded-full bg-[#EC4899] flex items-center justify-center shadow-xl shadow-[#EC4899]/40 mb-4"
                    >
                      <Play
                        size={24}
                        className="text-black ml-1"
                        fill="black"
                      />
                    </motion.div>
                    <div
                      className="text-white font-bold text-lg text-center px-4"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Your Investment Journey Starts Here
                    </div>
                    <div className="text-slate-400 text-sm mt-2">
                      7:32 min · Introduction
                    </div>
                  </div>
                  {/* Tag */}
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-white text-xs font-semibold">
                      WATCH FIRST
                    </span>
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* Mission Cards - spans 3 cols */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
            {missionCards.map((card, i) => (
              <MissionCard
                key={card.id}
                card={card}
                index={i}
                onOpen={(route) => navigate(route)}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}