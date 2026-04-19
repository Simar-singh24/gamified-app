import { motion } from "motion/react";
import { ArrowRight, Trophy } from "lucide-react";

export function AppHeroSlide() {
  return (
    <div className="w-screen h-full flex items-center justify-center bg-[#020617] text-white">

      <div className="text-center max-w-4xl">

        <h1 className="text-6xl font-bold mb-6">
          Gamify Your <span className="text-emerald-400">Financial Learning</span>
        </h1>

        <p className="text-slate-400 text-lg mb-10">
          Missions. Simulations. Leaderboards.
          Become industry-ready before investing real money.
        </p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          className="bg-emerald-500 px-8 py-4 rounded-lg flex items-center gap-3 mx-auto"
        >
          Start Learning <ArrowRight size={20}/>
        </motion.button>

        <div className="flex justify-center gap-8 mt-10 text-slate-400">
          <div className="flex items-center gap-2">
            <Trophy size={18}/>
            Leaderboards
          </div>

          <div className="flex items-center gap-2">
            <Trophy size={18}/>
            XP System
          </div>
        </div>

      </div>
    </div>
  );
}