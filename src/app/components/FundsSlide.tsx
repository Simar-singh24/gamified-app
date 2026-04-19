import { motion } from "motion/react";
import { Shield, Trophy } from "lucide-react";

export function FundsSlide() {
  return (
    <div className="w-screen h-full flex items-center justify-center bg-[#020617] text-white">

      <div className="max-w-6xl px-10 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <h1 className="text-5xl font-bold mb-6">
            Explore <span className="text-purple-400">Mutual Funds</span>
          </h1>

          <p className="text-slate-400 text-lg mb-8">
            Learn how professional fund managers invest your money
            across diversified portfolios.
          </p>

          <div className="flex gap-6">
            <div className="flex items-center gap-3">
              <Shield className="text-purple-400"/>
              <span>Diversified Investments</span>
            </div>

            <div className="flex items-center gap-3">
              <Trophy className="text-yellow-400"/>
              <span>Top Performing Funds</span>
            </div>
          </div>
        </div>

        <motion.div
          animate={{ rotate: [0, 2, -2, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="bg-slate-900 p-8 rounded-xl border border-slate-800"
        >
          <h3 className="text-xl mb-3">Equity Fund</h3>
          <p className="text-4xl text-purple-400 font-bold">18.2%</p>
          <p className="text-slate-400 mt-2">Annual Return</p>
        </motion.div>

      </div>
    </div>
  );
}