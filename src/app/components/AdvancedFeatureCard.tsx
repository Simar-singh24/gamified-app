import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

interface AdvancedCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  accentColor: string;
  glowColor: string;
  stats: { label: string; value: string }[];
  delay: number;
  index: number;
}

export function AdvancedFeatureCard({
    
  title,
  description,
  icon,
  accentColor,
  glowColor,
  stats,
  delay,
}: AdvancedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !isHovered) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distance = Math.sqrt((e.clientX - centerX) ** 2 + (e.clientY - centerY) ** 2);
      const maxDistance = 150;

      if (distance < maxDistance) {
        const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
        const pull = (maxDistance - distance) / maxDistance;

        gsap.to(card, {
          x: Math.cos(angle) * pull * 20,
          y: Math.sin(angle) * pull * 20,
          duration: 0.3,
          ease: "power2.out",
        });
      }

      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isHovered]);

  useEffect(() => {
    if (!isHovered && cardRef.current) {
      gsap.to(cardRef.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
    }
  }, [isHovered]);

  const handleClick = () => {
    const newParticles = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i,
      x: mousePos.x,
      y: mousePos.y,
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 1000);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, rotateX: -20 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true, margin: "-50px" }}
      className="group relative h-full cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, ${glowColor}, transparent)`,
        }}
        animate={isHovered ? { scale: 1.2 } : { scale: 1 }}
        transition={{ duration: 0.3 }}
      />

      <div
        className="relative h-full p-8 rounded-2xl backdrop-blur-xl border border-white/10 bg-gradient-to-br from-white/8 to-white/3 hover:from-white/12 hover:to-white/8 transition-all duration-500 overflow-hidden"
        style={{
          boxShadow: isHovered
            ? `0 0 60px ${glowColor}, inset 0 1px 1px rgba(255,255,255,0.2)`
            : "inset 0 1px 1px rgba(255,255,255,0.05)",
        }}
      >
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
          style={{ background: `linear-gradient(135deg, ${accentColor}30, transparent)` }}
          animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.3 }}
        />

        <div className="relative z-10 h-full flex flex-col">
          <motion.div
            className="w-16 h-16 rounded-xl mb-6 flex items-center justify-center backdrop-blur-md border border-white/20 bg-white/5"
            style={{ color: accentColor, boxShadow: isHovered ? `0 0 30px ${glowColor}` : "none" }}
            animate={isHovered ? { scale: 1.15, rotate: 15 } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.3 }}
          >
            {icon}
          </motion.div>

          <h3 className="text-2xl font-bold mb-3 text-white">{title}</h3>
          <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-grow">{description}</p>

          <div className="grid grid-cols-2 gap-4 mb-6 py-4 border-t border-white/10">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: delay + idx * 0.1 }}
                viewport={{ once: true }}
              >
                <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
                <p className="text-lg font-bold" style={{ color: accentColor }}>
                  {stat.value}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="flex items-center gap-2 text-sm font-semibold"
            animate={isHovered ? { x: 5 } : { x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span style={{ color: accentColor }}>Explore Now</span>
            <motion.svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              style={{ color: accentColor }}
              animate={isHovered ? { x: 3 } : { x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </motion.svg>
          </motion.div>
        </div>

        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute w-2 h-2 rounded-full pointer-events-none"
            style={{ background: accentColor, left: p.x, top: p.y }}
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 0, scale: 0, x: (Math.random() - 0.5) * 100, y: (Math.random() - 0.5) * 100 }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        ))}

        {isHovered && (
          <motion.div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.1), transparent 80%)`,
            }}
          />
        )}
      </div>
    </motion.div>
  );
}