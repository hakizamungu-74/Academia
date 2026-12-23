import { motion } from "framer-motion";
import { BookMarked, BookOpenText, FileText, FileUp, ScrollText } from "lucide-react";
import { useEffect, useState } from "react";

interface Doc {
  title: string;
  meta: string;
  pages: number;
  ingested: number; // %
  note: string;
}

const DOCS: Doc[] = [
  { title: "Being and Time — Heidegger", meta: "PDF · 589 pp · ingested by Kimi K3", pages: 589, ingested: 100, note: "Chapter map built · 41 marginalia" },
  { title: "CRISPR Off-Target Literature Pack", meta: "27 papers · 340 pp · DeepSeek index", pages: 340, ingested: 100, note: "Evidence graph · 9 contradictions flagged" },
  { title: "Q3 Operations Handbook", meta: "DOCX · 88 pp · Qwen index", pages: 88, ingested: 72, note: "Formulas extracted · tables pending" },
  { title: "Probabilistic Reasoning Notes", meta: "MD · 46 pp · shared index", pages: 46, ingested: 100, note: "Bayes seminar linked" },
];

export default function Library() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setTick((t) => t + 1), 900);
    return () => clearInterval(iv);
  }, []);

  const liveDocs = DOCS.map((d, i) =>
    d.ingested < 100 ? { ...d, ingested: Math.min(100, d.ingested + ((tick * (i + 2)) % 29) * 0.4) } : d
  );

  return (
    <div className="h-full overflow-y-auto scroll-thin px-6 py-6">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-[10px] tracking-[0.35em] text-ink-400 mb-1.5">THE STACKS</p>
        <h2 className="font-display text-3xl font-light text-ink-100">Reading Room</h2>
        <p className="mt-1.5 text-[13px] text-ink-300 font-light max-w-lg">
          Everything you feed the vault is indexed inside <span className="text-kimi">Kimi K3's 256K-token memory</span> —
          page-347 arguments still remember page-12 definitions.
        </p>

        {/* dropzone */}
        <div className="group mt-6 border border-dashed border-white/[0.14] bg-ink-900/40 px-6 py-8 text-center hover:border-gold-500/50 hover:bg-gold-500/[0.03] transition-all cursor-pointer">
          <FileUp size={20} className="mx-auto text-ink-400 group-hover:text-gold-400 transition-colors" />
          <p className="mt-2.5 text-[13px] text-ink-200">Drop books, theses, PDFs, codebases — whole shelves at once</p>
          <p className="mt-1 font-mono text-[9.5px] tracking-[0.25em] text-ink-500">
            INGESTION IS 100% ON-DISK · FILES NEVER LEAVE THE VAULT
          </p>
        </div>

        {/* stats */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { n: "1,063", l: "PAGES INDEXED" },
            { n: "256K", l: "TOKEN MEMORY" },
            { n: "0.00 s", l: "CLOUD ROUND-TRIPS" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07 }}
              className="border border-white/[0.08] bg-ink-900/70 px-4 py-4 text-center"
            >
              <p className="font-display text-2xl text-gold-300">{s.n}</p>
              <p className="mt-1 font-mono text-[9px] tracking-[0.3em] text-ink-400">{s.l}</p>
            </motion.div>
          ))}
        </div>

        {/* docs */}
        <div className="mt-6 space-y-2.5">
          {liveDocs.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.06 }}
              className="group flex items-center gap-4 border border-white/[0.07] bg-ink-900/60 px-4 py-3.5 hover:border-white/[0.16] transition-colors"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/[0.08] bg-ink-950">
                {i % 2 ? <ScrollText size={15} className="text-kimi/80" /> : <FileText size={15} className="text-kimi/80" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[13px] text-ink-100 truncate">{d.title}</p>
                  <span className="font-mono text-[9.5px] text-ink-400 shrink-0">{d.ingested.toFixed(0)}%</span>
                </div>
                <p className="mt-0.5 font-mono text-[10px] text-ink-400 truncate">{d.meta}</p>
                <div className="mt-2 h-[2px] bg-ink-700 overflow-hidden">
                  <div
                    className="h-full transition-all duration-700"
                    style={{ width: `${d.ingested}%`, background: d.ingested >= 100 ? "#71d99b" : "#e8a87f" }}
                  />
                </div>
                <p className="mt-1.5 text-[10.5px] italic text-ink-400 font-light">marginalia: {d.note}</p>
              </div>
              <BookMarked size={14} className="shrink-0 text-ink-500 group-hover:text-kimi transition-colors" />
            </motion.div>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3 border border-kimi/25 bg-kimi/[0.05] px-5 py-4">
          <BookOpenText size={16} className="text-kimi shrink-0" />
          <p className="text-[12px] text-ink-300 font-light italic leading-relaxed">
            “Drop a shelf into the vault and ask Kimi for the map. Reading at thousand-page scale is a different sport when
            the librarian never forgets a page.”
          </p>
        </div>
      </div>
    </div>
  );
}
