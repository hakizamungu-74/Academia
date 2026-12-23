import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Power, ShieldCheck, Cpu, LockKeyhole, ChevronRight } from "lucide-react";
import Constellation from "./Constellation";
import Crest from "./Crest";
import { ENGINES, BOOT_LINES } from "../data/models";

const TICKER = [
  "ZERO TELEMETRY", "AES-256 AT REST", "184 MB CORE — IT BEHAVES", "TAURI · RUST CORE",
  "DEEPSEEK-V3 / R1", "QWEN-2.5-72B-INSTRUCT", "KIMI K3 · 256K CONTEXT",
  "CAPABILITY SANDBOX", "OPEN WEIGHTS · OPEN LICENSES", "YOUR MACHINE. YOUR MODELS.",
];

function BootOverlay({ onDone }: { onDone: () => void }) {
  const [lines, setLines] = useState<string[]>([]);
  const [pct, setPct] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      if (i < BOOT_LINES.length) {
        setLines((l) => [...l, BOOT_LINES[i]]);
        setPct(Math.round(((i + 1) / BOOT_LINES.length) * 100));
        i++;
      } else if (!done.current) {
        done.current = true;
        clearInterval(iv);
        setTimeout(onDone, 650);
      }
    }, 340);
    return () => clearInterval(iv);
  }, [onDone]);

  return (
    <motion.div
      className="absolute inset-0 z-40 bg-ink-950 flex items-center justify-center grain"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      <div className="w-[min(560px,90vw)]">
        <div className="flex items-center gap-3 mb-6">
          <Crest size={34} />
          <div>
            <p className="font-mono text-[11px] tracking-[0.35em] text-gold-400">ACADEMIA CORE</p>
            <p className="font-mono text-[10px] tracking-[0.2em] text-ink-400">COLD BOOT SEQUENCE · v1.0.0</p>
          </div>
        </div>
        <div className="min-h-[236px] font-mono text-[12px] leading-6">
          {lines.map((l, i) => (
            <motion.p key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="text-ink-300">
              <span className="text-jade mr-2">✓</span>
              {l}
            </motion.p>
          ))}
          {lines.length < BOOT_LINES.length && <p className="stream-caret text-transparent">.</p>}
        </div>
        <div className="mt-6 h-px bg-ink-700 relative overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gold-500"
            animate={{ width: `${pct}%` }}
            transition={{ ease: "easeOut", duration: 0.3 }}
          />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[10px] tracking-[0.2em] text-ink-400">
          <span>MOUNTING WEIGHTS</span>
          <span className="text-gold-400">{pct}%</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Landing({ onEnter }: { onEnter: () => void }) {
  const [booting, setBooting] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-ink-950 grain">
      {/* backdrop */}
      <motion.img
        src="images/hero.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-45"
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.45 }}
        transition={{ duration: 3.2, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,8,10,0.1)_0%,rgba(8,8,10,0.88)_72%,#08080a_100%)]" />
      <Constellation className="absolute inset-0 h-full w-full" />

      {/* frame hairlines */}
      <div className="pointer-events-none absolute inset-4 md:inset-6 border border-white/[0.06] z-10" />
      <div className="pointer-events-none absolute top-4 md:top-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3 bg-ink-950/70 px-4 py-1.5 backdrop-blur-sm">
        <ShieldCheck size={12} className="text-jade" />
        <span className="font-mono text-[10px] tracking-[0.4em] text-ink-300">AIR-GAPPED INTELLIGENCE</span>
      </div>

      {/* content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Crest size={104} className="drop-shadow-[0_0_28px_rgba(201,169,107,0.25)]" />
        </motion.div>

        <motion.p
          className="mt-8 font-mono text-[11px] tracking-[0.55em] text-gold-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.9 }}
        >
          EST. MMXXVI · PRIVATE AI WORKSTATION
        </motion.p>

        <motion.h1
          className="font-display font-light text-[clamp(3.4rem,10vw,7.5rem)] leading-none tracking-[0.08em] text-ink-100 mt-3"
          initial={{ opacity: 0, y: 30, letterSpacing: "0.3em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.08em" }}
          transition={{ duration: 1.4, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          ACADEM<span className="text-shimmer">I</span>A
        </motion.h1>

        <motion.p
          className="mt-5 max-w-xl text-center text-[15px] leading-relaxed text-ink-300 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95, duration: 0.9 }}
        >
          Three open-weight minds — <em className="text-deepseek not-italic">DeepSeek-V3/R1</em> for research,{" "}
          <em className="text-qwen not-italic">Qwen-2.5-72B</em> for office & code,{" "}
          <em className="text-kimi not-italic">Kimi K3</em> for deep reading — fused into one sealed desktop core
          that never phones home.
        </motion.p>

        {/* engine chips */}
        <motion.div
          className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-[min(760px,92vw)]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {ENGINES.map((e) => (
            <div
              key={e.id}
              className="group flex items-center gap-3 border border-white/[0.07] bg-ink-900/60 backdrop-blur-sm px-4 py-3 hover:border-white/[0.16] transition-colors"
            >
              <e.icon size={16} style={{ color: e.color }} strokeWidth={1.6} />
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-ink-100 tracking-wide truncate">{e.short} · {e.params.split(" ")[0]}</p>
                <p className="text-[11px] text-ink-400 truncate">{e.role}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.button
          onClick={() => setBooting(true)}
          className="group relative mt-10 flex items-center gap-3 overflow-hidden border border-gold-600/60 bg-gold-500/[0.06] px-9 py-3.5 font-mono text-[12px] tracking-[0.35em] text-gold-300 transition-all hover:border-gold-400 hover:bg-gold-500/[0.14] active:scale-[0.98]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          whileHover={{ letterSpacing: "0.45em" }}
        >
          <Power size={14} className="text-gold-400 group-hover:drop-shadow-[0_0_8px_rgba(210,182,120,0.9)]" />
          POWER ON
          <ChevronRight size={13} className="opacity-50 group-hover:translate-x-1 transition-transform" />
        </motion.button>

        <motion.div
          className="mt-6 flex items-center gap-5 font-mono text-[10px] tracking-[0.2em] text-ink-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          <span className="flex items-center gap-1.5"><LockKeyhole size={11} className="text-jade" /> SEALED VAULT</span>
          <span className="flex items-center gap-1.5"><Cpu size={11} className="text-gold-500" /> LOCAL INFERENCE ONLY</span>
        </motion.div>
      </div>

      {/* ticker */}
      <div className="absolute bottom-4 md:bottom-6 inset-x-4 md:inset-x-6 z-10 hairline-t bg-ink-950/80 backdrop-blur-sm overflow-hidden">
        <div className="flex whitespace-nowrap animate-ticker py-2.5">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="font-mono text-[10px] tracking-[0.3em] text-ink-400 mx-6 flex items-center gap-6">
              {t} <span className="text-gold-600">◆</span>
            </span>
          ))}
        </div>
      </div>

      <AnimatePresence>{booting && <BootOverlay onDone={onEnter} />}</AnimatePresence>
    </div>
  );
}
