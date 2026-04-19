import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TrendingUp, Zap, DollarSign, PieChart } from "lucide-react";
import { AdvancedFeatureCard } from "./AdvancedFeatureCard";
import { TradingTicker } from "./TradingTicker";
import { PerformanceChart } from "./PerformanceChart";

gsap.registerPlugin(ScrollTrigger);

interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  accentColor: string;
  glowColor: string;
  stats: { label: string; value: string }[];
  delay: number;
}

const features: Feature[] = [
  {
    id: "funding",
    title: "Smart Funding",
    description:
      "Access diverse funding opportunities with AI-powered recommendations tailored to your investment goals and risk profile.",
    icon: <DollarSign className="w-8 h-8" />,
    accentColor: "#00D9FF",
    glowColor: "rgba(0, 217, 255, 0.4)",
    stats: [
      { label: "Opportunities", value: "10K+" },
      { label: "Success Rate", value: "94.2%" },
    ],
    delay: 0,
  },
  {
    id: "sips",
    title: "SIP Management",
    description:
      "Automate your systematic investment plans with intelligent scheduling, performance tracking, and rebalancing algorithms.",
    icon: <TrendingUp className="w-8 h-8" />,
    accentColor: "#A855F7",
    glowColor: "rgba(168, 85, 247, 0.4)",
    stats: [
      { label: "Active Plans", value: "2.5M" },
      { label: "Avg Return", value: "18.5%" },
    ],
    delay: 0.15,
  },
  {
    id: "trading",
    title: "Real-Time Trading",
    description:
      "Execute trades with ultra-low latency, advanced charting tools, and AI-powered market insights for active traders.",
    icon: <Zap className="w-8 h-8" />,
    accentColor: "#BFFF00",
    glowColor: "rgba(191, 255, 0, 0.4)",
    stats: [
      { label: "Daily Volume", value: "₹50B+" },
      { label: "Latency", value: "<10ms" },
    ],
    delay: 0.3,
  },
  {
    id: "stocks",
    title: "Stock Analytics",
    description:
      "Deep dive into market data with professional-grade analytics, predictive insights, and institutional-level research.",
    icon: <PieChart className="w-8 h-8" />,
    accentColor: "#00D9FF",
    glowColor: "rgba(0, 217, 255, 0.4)",
    stats: [
      { label: "Stocks Tracked", value: "5K+" },
      { label: "Accuracy", value: "87.3%" },
    ],
    delay: 0.45,
  },
];

function AnimatedOrb({
  color,
  size = "w-96",
  duration = 12,
  className = "",
}: {
  color: string;
  size?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // subtle GSAP loop (optional)
  // (works even without cleanup issues)
  if (ref.current) {
    gsap.to(ref.current, {
      y: 40,
      x: 20,
      scale: 1.1,
      duration,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }

  return (
    <div
      ref={ref}
      className={`absolute ${size} ${size} rounded-full blur-3xl opacity-30 pointer-events-none ${className}`}
      style={{
        background: `radial-gradient(circle, ${color}, transparent)`,
        filter: `blur(60px) drop-shadow(0 0 40px ${color})`,
      }}
    />
  );
}

function AnimatedBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-5 pointer-events-none"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
        </pattern>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#A855F7" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#BFFF00" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#grid)" />
      <rect width="1200" height="800" fill="url(#gradient)" />
    </svg>
  );
}

export default function FeaturesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-black py-24"
    >
      <AnimatedBackground />

      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none overflow-hidden">
        <AnimatedOrb color="#00D9FF" size="w-96" duration={12} className="top-10 left-10" />
        <AnimatedOrb color="#A855F7" size="w-80" duration={14} className="top-40 right-10" />
        <AnimatedOrb color="#BFFF00" size="w-72" duration={16} className="bottom-24 left-20" />
        <AnimatedOrb color="#00D9FF" size="w-64" duration={18} className="bottom-10 right-20" />
      </motion.div>

      <motion.div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, 0.05) 25%, rgba(255, 255, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, 0.05) 75%, rgba(255, 255, 255, 0.05) 76%, transparent 77%, transparent),
                          linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, 0.05) 25%, rgba(255, 255, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, 0.05) 75%, rgba(255, 255, 255, 0.05) 76%, transparent 77%, transparent)`,
          backgroundSize: "50px 50px",
        }}
        animate={{ backgroundPosition: ["0px 0px", "50px 50px"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div style={{ y: titleY }} className="mb-24 text-center">
          <motion.span
            className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 text-sm font-bold text-cyan-300 mb-8 backdrop-blur-sm"
            animate={{
              boxShadow: [
                "0 0 20px rgba(0, 217, 255, 0.3)",
                "0 0 40px rgba(168, 85, 247, 0.3)",
                "0 0 20px rgba(0, 217, 255, 0.3)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            ✨ Enterprise-Grade Features
          </motion.span>

          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Redefine Your Financial
            <br />
            <span
              className="bg-gradient-to-r from-cyan-400 via-purple-400 to-lime-400 bg-clip-text text-transparent"
              style={{ backgroundSize: "200% 200%" }}
            >
              Mastery
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Experience next-gen finance tools with real-time analytics and AI insights designed for modern investors.
          </p>
        </motion.div>

        <div className="mb-20">
          <TradingTicker />
        </div>

        <motion.div style={{ y: cardsY }} className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mb-20">
          {features.map((feature, index) => (
            <AdvancedFeatureCard key={feature.id} {...feature} index={index} />
          ))}
        </motion.div>

        <div className="mb-20">
          <PerformanceChart />
        </div>

        <div className="text-center py-12">
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of investors transforming their financial future
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.08, boxShadow: "0 0 40px rgba(0, 217, 255, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold text-lg shadow-2xl"
            >
              Start Free Trial
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 rounded-xl border-2 border-cyan-400 text-cyan-400 font-bold text-lg hover:bg-cyan-400/10 transition-all duration-300"
            >
              Watch Demo
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}