import { motion } from "motion/react";
import { Target, Star } from "lucide-react";

export function SIPSlide() {
  return (
    <div className="w-screen h-full flex items-center justify-center bg-[#020617] text-white">

      <div className="max-w-6xl px-10 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <h1 className="text-5xl font-bold mb-6">
            Master the Power of <span className="text-blue-400">SIP</span>
          </h1>

          <p className="text-slate-400 text-lg mb-8">
            Understand compounding and build wealth step-by-step using
            Systematic Investment Plans.
          </p>

          <div className="flex gap-6">
            <div className="flex items-center gap-3">
              <Target className="text-blue-400"/>
              <span>Goal Based Investing</span>
            </div>

            <div className="flex items-center gap-3">
              <Star className="text-yellow-400"/>
              <span>Compound Growth</span>
            </div>
          </div>
        </div>

        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="bg-slate-900 p-8 rounded-xl border border-slate-800"
        >
          <h3 className="text-xl mb-3">Monthly SIP</h3>
          <p className="text-4xl text-blue-400 font-bold">₹5,000</p>
          <p className="text-green-400 mt-2">Projected: ₹8.4L</p>
        </motion.div>

      </div>
    </div>
  );
}