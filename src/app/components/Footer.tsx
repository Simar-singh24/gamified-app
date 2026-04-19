import { TrendingUp, Zap, Github, Twitter, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router";

export function Footer() {
  const links = {
    Product: ["Markets", "Missions", "Leaderboard", "Rewards", "Portfolio"],
    Learn: ["Stocks 101", "SIP Guide", "Mutual Funds", "Trading Basics", "Tax Guide"],
    Company: ["About Us", "Blog", "Careers", "Press", "Contact"],
    Legal: ["Privacy Policy", "Terms of Use", "Disclaimer", "SEBI Info"],
  };

  return (
    <footer className="relative overflow-hidden border-t border-gray-300"
      style={{ background: "#ffffff" }}>
      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 rounded-full blur-3xl opacity-10"
        style={{ background: "#8B4513" }} />

      <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
                <TrendingUp size={16} className="text-black" />
              </div>
              <span className="text-black font-bold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Level<span className="text-emerald-400">Up</span>
              </span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed mb-5 max-w-xs">
              The gamified investment learning platform for the next generation of wealth builders.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: <Twitter size={16} />, label: "Twitter" },
                { icon: <Github size={16} />, label: "GitHub" },
                { icon: <Linkedin size={16} />, label: "LinkedIn" },
                { icon: <Youtube size={16} />, label: "YouTube" },
              ].map((s) => (
                <button
                  key={s.label}
                  className="w-8 h-8 rounded-lg bg-gray-100 border border-gray-300 flex items-center justify-center text-gray-600 hover:text-black hover:border-emerald-500/50 transition-all duration-200"
                >
                  {s.icon}
                </button>
              ))}
            </div>

            {/* Badges */}
            <div className="mt-6 flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 w-fit">
                <Zap size={12} className="text-emerald-400" />
                <span className="text-emerald-400 text-xs font-semibold">SEBI Compliant</span>
              </div>
              <div className="text-gray-500 text-xs">
                *Simulations only. Not financial advice.
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-black font-semibold text-sm mb-3">{category}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-600 text-sm hover:text-black transition-colors duration-150">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-300 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © 2026 LevelUp Invest. All rights reserved. Built for educational purposes only.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-xs" style={{ fontFamily: "JetBrains Mono, monospace" }}>
              v2.4.1 · Prod
            </span>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-xs">All systems operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
