import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import {
  Users,
  Globe,
  Award,
  Rocket,
  Heart,
  Sparkles,
  Gamepad2,
  Brain,
  BarChart2,
  Shield,
  BookOpen,
  Target,
  TrendingUp,
  Trophy,
} from "lucide-react";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const start = performance.now();
    const dur = 2000;

    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      setDisplay(Math.floor(value * p));
      if (p < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [value]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

function TimelineItem({
  step,
  title,
  desc,
  icon,
  color,
  index,
}: any) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 ? 40 : -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      className="flex items-start gap-4"
    >
      <div className="w-10 h-10 flex items-center justify-center rounded-xl"
        style={{ background: color + "20", color }}
      >
        {icon}
      </div>

      <div>
        <div className="text-xs text-slate-400">{step}</div>
        <h4 className="text-white font-bold">{title}</h4>
        <p className="text-slate-400 text-sm">{desc}</p>
      </div>
    </motion.div>
  );
}

export function AboutMissionAISection() {

  const timeline = [
    {
      step: "STEP 01",
      title: "Choose Your Mission",
      desc: "Select trading, SIP, or stock missions based on your level.",
      icon: <Target size={18} />,
      color: "#10b981",
    },
    {
      step: "STEP 02",
      title: "Learn Through Stories",
      desc: "Interactive storytelling simplifies complex finance topics.",
      icon: <BookOpen size={18} />,
      color: "#3b82f6",
    },
    {
      step: "STEP 03",
      title: "Practice Simulations",
      desc: "Apply knowledge with realistic stock market simulations.",
      icon: <TrendingUp size={18} />,
      color: "#8b5cf6",
    },
    {
      step: "STEP 04",
      title: "Level Up",
      desc: "Earn XP, unlock achievements and master investing.",
      icon: <Trophy size={18} />,
      color: "#f59e0b",
    },
  ];

  return (
    <section className="py-28 px-4 relative">

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
            <Sparkles size={14} className="text-cyan-400"/>
            <span className="text-cyan-400 text-xs font-bold tracking-widest">
              AI + MISSIONS
            </span>
          </div>

          <h2 className="text-white text-4xl font-extrabold mb-4">
            Learn Investing Like a Game
          </h2>

          <p className="text-slate-400 max-w-xl mx-auto">
            AI mentor + gamified missions help you master investing through simulations.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center mb-16">

          <div>
            <Users className="mx-auto text-emerald-400"/>
            <div className="text-white text-xl font-bold">
              <Counter value={12000} suffix="+"/>
            </div>
            <div className="text-xs text-slate-500">Learners</div>
          </div>

          <div>
            <Globe className="mx-auto text-blue-400"/>
            <div className="text-white text-xl font-bold">
              <Counter value={45} suffix="+"/>
            </div>
            <div className="text-xs text-slate-500">Countries</div>
          </div>

          <div>
            <Award className="mx-auto text-purple-400"/>
            <div className="text-white text-xl font-bold">
              <Counter value={98} suffix="%"/>
            </div>
            <div className="text-xs text-slate-500">Completion</div>
          </div>

          <div>
            <Rocket className="mx-auto text-yellow-400"/>
            <div className="text-white text-xl font-bold">
              <Counter value={500} suffix="K+"/>
            </div>
            <div className="text-xs text-slate-500">Missions</div>
          </div>

          <div>
            <Heart className="mx-auto text-pink-400"/>
            <div className="text-white text-xl font-bold">
              <Counter value={4.9} suffix="/5"/>
            </div>
            <div className="text-xs text-slate-500">Rating</div>
          </div>

        </div>

        <div className="max-w-xl mx-auto space-y-10">
          {timeline.map((t, i) => (
            <TimelineItem key={t.step} {...t} index={i}/>
          ))}
        </div>

      </div>

    </section>
  );
}