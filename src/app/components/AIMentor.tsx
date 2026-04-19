import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { Bot, Send, X, User, Sparkles, Cpu, ShieldCheck } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

function AILogo3D() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute -top-20 -right-20 w-[26rem] h-[26rem] rounded-full blur-3xl opacity-55 orb orbA"
        style={{ background: "radial-gradient(circle at 30% 30%, rgba(16,185,129,.55), transparent 62%)" }}
      />
      <div className="absolute -bottom-24 -left-28 w-[30rem] h-[30rem] rounded-full blur-3xl opacity-45 orb orbB"
        style={{ background: "radial-gradient(circle at 35% 35%, rgba(59,130,246,.50), transparent 62%)" }}
      />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[22rem] h-[22rem] rounded-full blur-3xl opacity-35 orb orbC"
        style={{ background: "radial-gradient(circle at 40% 40%, rgba(139,92,246,.45), transparent 62%)" }}
      />

      <motion.div
        className="absolute inset-0 gridMask opacity-70"
        animate={{ backgroundPosition: ["0px 0px", "60px 60px"] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        animate={{ rotateY: [0, 360], rotateX: [12, -12, 12] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="relative w-[240px] h-[240px] rounded-[2.2rem] border border-white/10 bg-white/[0.04] backdrop-blur"
          style={{
            transform: "perspective(900px) rotateX(18deg)",
            boxShadow: "0 0 0 1px rgba(255,255,255,.08), 0 40px 140px rgba(0,0,0,.75)",
          }}
        >
          <div className="absolute inset-0 rounded-[2.2rem] vignette opacity-70" />
          <div className="absolute inset-0 rounded-[2.2rem] noise opacity-40" />

          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.08, 1], opacity: [0.9, 1, 0.9] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
              style={{ transform: "translateZ(40px)" }}
            >
              <div className="w-20 h-20 rounded-2xl bg-emerald-500/20 border border-emerald-400/25 flex items-center justify-center">
                <Bot className="text-emerald-300" />
              </div>

              <div
                className="absolute -inset-10 rounded-full blur-3xl opacity-60"
                style={{
                  background:
                    "radial-gradient(circle at 40% 40%, rgba(16,185,129,.45), transparent 60%)",
                }}
              />
            </motion.div>
          </div>

          <motion.div
            className="absolute left-6 top-6 text-[11px] font-semibold tracking-[0.22em] text-white/70 flex items-center gap-2"
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: "translateZ(22px)" }}
          >
            <Sparkles size={12} className="text-cyan-300" />
            AI CORE
          </motion.div>

          <motion.div
            className="absolute right-6 bottom-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-white/10 text-xs text-white/70"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: "translateZ(26px)" }}
          >
            <Cpu size={14} className="text-purple-300" />
            live reasoning
          </motion.div>

          <div
            className="absolute -inset-2 rounded-[2.6rem] opacity-40"
            style={{
              background:
                "conic-gradient(from 180deg, rgba(16,185,129,.45), rgba(59,130,246,.35), rgba(139,92,246,.35), rgba(245,158,11,.28), rgba(16,185,129,.45))",
              filter: "blur(18px)",
            }}
          />
        </div>
      </motion.div>

      <div className="absolute inset-0 scanline opacity-45" />
      <div className="absolute inset-0 spotlight opacity-80" />
    </div>
  );
}

export function AIMentor() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm your AI Investment Mentor. Ask about trading, SIPs or stocks.",
    },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);

  const quick = useMemo(
    () => [
      "What is SIP and how compounding works?",
      "How to set stop-loss in trading?",
      "Difference between ETF and Mutual Fund?",
    ],
    []
  );

  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, open]);

  function send(text?: string) {
    const q = (text ?? input).trim();
    if (!q) return;

    setMessages((prev) => [...prev, { role: "user", content: q }]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Got it. In your real app this will be powered by an AI model — for now this is a demo reply with the same UI/flow.",
        },
      ]);
    }, 700);

    setInput("");
  }

  return (
    <>
      {!open && (
        <motion.button
          onClick={() => setOpen(true)}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center shadow-xl z-[60]"
          style={{ boxShadow: "0 18px 60px rgba(16,185,129,.35)" }}
        >
          <Bot className="text-black" />
          <div
            className="absolute -inset-2 rounded-full blur-xl opacity-70"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, rgba(16,185,129,.55), transparent 60%)",
            }}
          />
        </motion.button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed bottom-6 right-6 w-[22.5rem] rounded-2xl border border-white/10 overflow-hidden z-[60]"
            style={{
              background:
                "radial-gradient(120% 120% at 20% 0%, rgba(30,58,138,0.06), transparent 55%), radial-gradient(120% 120% at 90% 20%, rgba(15,23,42,0.08), transparent 55%), rgba(5,5,5,.94)",
              boxShadow: "0 28px 140px rgba(0,0,0,.85)",
              backdropFilter: "blur(20px)",
            }}
          >
            <style>{`
              .scanline{background:linear-gradient(to bottom,transparent 0%,rgba(255,255,255,.08) 45%,rgba(255,255,255,.16) 50%,rgba(255,255,255,.08) 55%,transparent 100%);transform:translateY(-120%);animation:scan 2.1s linear infinite;mix-blend-mode:overlay}
              @keyframes scan{0%{transform:translateY(-120%)}100%{transform:translateY(120%)}}
              .vignette{background:radial-gradient(120% 80% at 50% 35%,transparent 0%,rgba(0,0,0,.22) 55%,rgba(0,0,0,.55) 100%)}
              .noise:before{content:"";position:absolute;inset:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='.18'/%3E%3C/svg%3E");mix-blend-mode:overlay;opacity:.35;pointer-events:none}
              .spotlight{background:radial-gradient(70% 55% at 50% 20%, rgba(56,189,248,.12) 0%, rgba(16,185,129,.10) 18%, rgba(139,92,246,.08) 38%, transparent 62%)}
              .gridMask{mask-image:radial-gradient(60% 55% at 45% 35%, #000 0%, transparent 70%)}
              .orbA{animation:orbA 9s ease-in-out infinite alternate}
              .orbB{animation:orbB 10s ease-in-out infinite alternate}
              .orbC{animation:orbC 11s ease-in-out infinite alternate}
              @keyframes orbA{0%{transform:translate3d(-10%, -6%, 0) scale(1)}100%{transform:translate3d(12%, 8%, 0) scale(1.08)}}
              @keyframes orbB{0%{transform:translate3d(8%, -10%, 0) scale(1)}100%{transform:translate3d(-10%, 14%, 0) scale(1.12)}}
              @keyframes orbC{0%{transform:translate3d(-6%, 10%, 0) scale(1)}100%{transform:translate3d(10%, -8%, 0) scale(1.06)}}
            `}</style>

            <AILogo3D />

            <div className="relative z-10">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-400/20 flex items-center justify-center">
                    <Bot size={16} className="text-emerald-300" />
                  </div>
                  <div>
                    <div className="text-white text-sm font-extrabold">AI Mentor</div>
                    <div className="text-[11px] text-white/60 flex items-center gap-1.5">
                      <ShieldCheck size={12} className="text-cyan-300" />
                      finance Q&A · demo
                    </div>
                  </div>
                </div>

                <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-white/5 transition">
                  <X size={16} className="text-slate-300" />
                </button>
              </div>

              <div className="px-4 pt-3 pb-2">
                <div className="flex flex-wrap gap-2">
                  {quick.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="text-[11px] px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.05] text-white/70 hover:text-white hover:bg-white/10 transition"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <div ref={listRef} className="px-4 pb-3 h-60 overflow-y-auto space-y-3">
                {messages.map((m, i) => (
                  <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : ""}`}>
                    {m.role === "assistant" && (
                      <div className="mt-0.5 w-6 h-6 rounded-lg bg-emerald-500/15 border border-emerald-400/20 flex items-center justify-center">
                        <Bot size={14} className="text-emerald-300" />
                      </div>
                    )}

                    <div
                      className={[
                        "px-3 py-2 rounded-2xl text-xs leading-relaxed max-w-[74%] border",
                        m.role === "user"
                          ? "bg-blue-500/10 border-blue-400/20 text-white"
                          : "bg-white/5 border-white/10 text-white/90",
                      ].join(" ")}
                    >
                      {m.content}
                    </div>

                    {m.role === "user" && (
                      <div className="mt-0.5 w-6 h-6 rounded-lg bg-blue-500/15 border border-blue-400/20 flex items-center justify-center">
                        <User size={14} className="text-blue-300" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="px-4 pb-4">
                <div className="flex items-center gap-2 border border-white/10 bg-white/[0.05] rounded-2xl px-3 py-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") send();
                    }}
                    className="flex-1 bg-transparent text-white text-xs outline-none placeholder:text-white/40"
                    placeholder="Ask about SIP, stocks, trading..."
                  />

                  <button
                    onClick={() => send()}
                    className="p-2 rounded-xl bg-emerald-500 hover:brightness-110 transition"
                    style={{ boxShadow: "0 14px 40px rgba(16,185,129,.25)" }}
                  >
                    <Send size={14} className="text-black" />
                  </button>
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px] text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles size={12} className="text-cyan-300" />
                    AI answers in your style
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Cpu size={12} className="text-purple-300" />
                    low-latency demo
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}