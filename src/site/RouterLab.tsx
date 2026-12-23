import { useState } from "react";
import { motion } from "framer-motion";
import { route } from "../lib/responders";
import { ENGINES, type EngineDef } from "../data/models";

const SAMPLES = [
  "Derive why CRISPR-Cas9 off-target effects cluster at PAM-proximal mismatches",
  "Write a Rust struct for a sandboxed model vault with capability tokens",
  "Build me a 7-day reading plan for Being and Time",
  "Draft a polite email declining a meeting, offering an async memo instead",
  "Is the evidence for dark matter compatible with modified gravity?",
  "Teach me Bayes' theorem like a seminar, in 4 short lessons",
];

const WHY: Record<string, string> = {
  deepseek: "Analytical intent detected — falsifiable claims, derivation verbs and scientific entities. Handed to the reasoning faculty, which exposes its chain of thought before it commits to a claim.",
  qwen: "Production intent detected — imperative verbs, tooling and artifact nouns. Handed to the work faculty, which ships drafts, code and tables rather than meditations.",
  kimi: "Long-form intent detected — reading, pedagogy and source material. Handed to the librarian, who keeps a quarter-million tokens of context in working memory.",
};

export default function RouterLab() {
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<{ text: string; engine: EngineDef; score: number } | null>(null);

  const fire = (text: string) => {
    const t = text.trim();
    if (!t) return;
    setQ(t);
    const r = route(t);
    const engine = ENGINES.find((e) => e.id === r.engine)!;
    const score = parseFloat(r.note.split(" ").pop() ?? "0.87");
    setPicked({ text: t, engine, score });
  };

  return (
    <div>
      <div className="border border-white/[0.09] bg-ink-900/70 backdrop-blur-sm">
        <div className="flex items-center gap-3 px-5 py-3.5 hairline-b">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-pulse-dot" />
          <span className="font-mono text-[9.5px] tracking-[0.32em] text-gold-300">THE FUSION CORE · LIVE ROUTER</span>
          <span className="ml-auto font-mono text-[9px] tracking-[0.2em] text-ink-500">42-AXIS INTENT SCORING</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 p-4">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fire(q)}
            placeholder="Ask anything — watch the router seat the right mind…"
            className="flex-1 bg-ink-950 border border-white/[0.08] px-4 py-3 text-[13.5px] text-ink-100 placeholder:text-ink-500 focus:outline-none focus:border-gold-600/70 transition-colors"
          />
          <button
            onClick={() => fire(q)}
            className="shrink-0 bg-gold-500 px-6 py-3 font-mono text-[10.5px] tracking-[0.3em] text-ink-950 hover:bg-gold-400 active:scale-[0.98] transition-all"
          >
            DISPATCH
          </button>
        </div>

        {picked ? (
          <motion.div key={picked.text} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="px-5 pb-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-[9px] tracking-[0.25em] text-ink-400">ROUTED TO</span>
              <span className="h-px flex-1" style={{ background: `linear-gradient(to right, ${picked.engine.color}55, transparent)` }} />
            </div>
            <div className="flex flex-wrap items-center gap-4 border border-white/[0.09] bg-ink-950/70 px-5 py-4">
              <picked.engine.icon size={20} style={{ color: picked.engine.color }} strokeWidth={1.5} />
              <div>
                <p className="font-display text-xl text-ink-100 leading-tight">{picked.engine.name}</p>
                <p className="font-mono text-[9.5px] tracking-[0.22em]" style={{ color: picked.engine.color }}>
                  {picked.engine.codename} · {picked.engine.role}
                </p>
              </div>
              <div className="ml-auto min-w-[150px]">
                <div className="flex justify-between font-mono text-[9px] tracking-[0.15em] text-ink-400 mb-1.5">
                  <span>ROUTE CONFIDENCE</span>
                  <span style={{ color: picked.engine.color }}>{(picked.score * 100).toFixed(0)}%</span>
                </div>
                <div className="h-[3px] bg-ink-700">
                  <motion.div
                    className="h-full"
                    style={{ background: picked.engine.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${picked.score * 100}%` }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-ink-300 font-light max-w-2xl">{WHY[picked.engine.id]}</p>
          </motion.div>
        ) : (
          <div className="px-5 pb-5">
            <p className="font-mono text-[9px] tracking-[0.3em] text-ink-500 mb-3">TRY A PROMPT — THE ROUTER IS REAL CODE, NOT A MOCKUP</p>
            <div className="flex flex-wrap gap-2">
              {SAMPLES.map((s) => (
                <button
                  key={s}
                  onClick={() => fire(s)}
                  className="border border-white/[0.08] bg-ink-950/60 px-3.5 py-2 text-[11.5px] text-ink-300 hover:border-gold-600/60 hover:text-ink-100 transition-colors"
                >
                  {s.length > 52 ? s.slice(0, 52) + "…" : s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
