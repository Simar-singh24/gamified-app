import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { motion } from "motion/react";
import {
  TrendingUp,
  Zap,
  Trophy,
  BookOpen,
  BarChart2,
  Menu,
  X,
} from "lucide-react";

interface NavbarProps {
  transparent?: boolean;
}

export function Navbar({ transparent = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Markets", href: "#markets", icon: <BarChart2 size={15} /> },
    { label: "Missions", href: "#missions", icon: <BookOpen size={15} /> },
    { label: "Features", href: "#features", icon: <Zap size={15} /> },
    { label: "Leaderboard", href: "#leaderboard", icon: <Trophy size={15} /> },
  ];

  const bg =
    transparent && !scrolled
      ? "bg-transparent"
      : "bg-[#030712]/90 backdrop-blur-xl border-b border-[#1e293b]";

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#ec4899] to-[#8b5cf6] flex items-center justify-center shadow-lg shadow-[#ec4899]/30">
                <TrendingUp size={16} className="text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-yellow-400 border-2 border-[#030712] flex items-center justify-center">
                <Zap size={6} className="text-black" />
              </div>
            </div>
            <span
              className="text-white tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1.2rem" }}
            >
              Level<span className="text-[#ec4899]">Up</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => {
                  if (location.pathname !== "/") {
                    window.location.href = `/${link.href}`;
                  }
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200 text-sm"
              >
                {link.icon}
                {link.label}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {/* XP Badge */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30">
              <Zap size={13} className="text-yellow-400" />
              <span className="text-yellow-400 text-xs font-semibold" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                2,450 XP
              </span>
            </div>
            {/* Streak */}
            <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30">
              <span className="text-base">🔥</span>
              <span className="text-orange-400 text-xs font-semibold">14d</span>
            </div>
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#ec4899] to-[#8b5cf6] text-white text-sm font-semibold hover:shadow-lg hover:shadow-[#ec4899]/30 transition-all duration-200">
              Start Quest
            </button>
          </div>

          {/* Mobile menu */}
          <button
            className="md:hidden text-slate-400 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#0f172a] border-t border-[#1e293b] px-4 py-4 flex flex-col gap-2"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 text-sm"
              onClick={() => setMenuOpen(false)}
            >
              {link.icon}
              {link.label}
            </a>
          ))}
          <button className="mt-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#ec4899] to-[#8b5cf6] text-white text-sm font-semibold">
            Start Quest
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
}
