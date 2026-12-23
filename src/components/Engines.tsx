import { motion } from "framer-motion";
import { Check, Download, HardDrive, Pause, Play, ShieldCheck } from "lucide-react";
import { ENGINES } from "../data/models";
import type { Packs, PackActions } from "../lib/packs";

export default function Engines({ packs, actions }: { packs: Packs; actions: PackActions }) {
  return (
    <div className="h-full overflow-y-auto scroll-thin px-6 py-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.35em] text-ink-400 mb-1.5">FACULTY & WEIGHTS</p>
            <h2 className="font-display text-3xl font-light text-ink-100">The Engine Vault</h2>
            <p className="mt-1.5 text-[13px] text-ink-300 font-light max-w-lg">
              The Academia core ships at <span className="text-gold-300">184 MB</span>. Weight packs download on demand
              into your sealed local vault — like literature for the shelves, never sent anywhere.
            </p>
          </div>
          <button
            onClick={actions.downloadAll}
            className="hidden md:flex items-center gap-2 border border-gold-600/60 bg-gold-500/[0.07] px-4 py-2.5 font-mono text-[10px] tracking-[0.25em] text-gold-300 hover:bg-gold-500/[0.14] transition-all active:scale-[0.97]"
          >
            <Download size={13} /> FETCH ALL PACKS
          </button>
        </div>

        <div className="space-y-4">
          {ENGINES.map((e, idx) => {
            const pack = packs[e.id];
            const busy = pack.status === "downloading";
            return (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="relative border border-white/[0.08] bg-ink-900/70 overflow-hidden"
              >
                {/* colored spine */}
                <div className="absolute inset-y-0 left-0 w-[3px]" style={{ background: e.color }} />

                <div className="pl-7 pr-6 py-5">
                  <div className="flex flex-wrap items-start gap-5">
                    {/* identity */}
                    <div className="flex items-center gap-4 min-w-[240px]">
                      <div className="flex h-12 w-12 items-center justify-center border border-white/[0.1] bg-ink-950">
                        <e.icon size={20} style={{ color: e.color }} strokeWidth={1.4} />
                      </div>
                      <div>
                        <p className="font-mono text-[9px] tracking-[0.3em]" style={{ color: e.color }}>{e.codename}</p>
                        <h3 className="font-display text-xl text-ink-100 leading-tight">{e.name}</h3>
                        <p className="text-[11.5px] text-ink-400 italic font-light">“{e.motto}”</p>
                      </div>
                    </div>

                    {/* specs */}
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-x-5 gap-y-2 flex-1 min-w-[260px] items-center">
                      {[
                        ["WEIGHTS", e.params],
                        ["CONTEXT", e.context],
                        ["QUANT", e.quant],
                        ["SPEED", e.tokSec],
                        ["LICENSE", e.license],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <p className="font-mono text-[8.5px] tracking-[0.25em] text-ink-500">{k}</p>
                          <p className="font-mono text-[11px] text-ink-200 mt-0.5">{v}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="mt-3.5 text-[12.5px] text-ink-300 font-light leading-relaxed max-w-2xl">{e.description}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {e.capabilities.map((c) => (
                      <span key={c} className="border border-white/[0.08] bg-ink-850 px-2.5 py-1 text-[10.5px] text-ink-300 tracking-wide">
                        {c}
                      </span>
                    ))}
                  </div>

                  {/* download control */}
                  <div className="mt-5 hairline-t pt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-ink-400">
                      <HardDrive size={12} className="text-gold-500" />
                      PACK · {e.diskGB.toFixed(1)} GB
                    </div>

                    {pack.status === "idle" && (
                      <button
                        onClick={() => actions.download(e.id)}
                        className="flex items-center gap-2 border border-white/[0.15] px-4 py-2 font-mono text-[10px] tracking-[0.25em] text-ink-200 hover:border-gold-400 hover:text-gold-300 transition-all active:scale-[0.97]"
                      >
                        <Download size={12} /> DOWNLOAD TO VAULT
                      </button>
                    )}

                    {(busy || pack.status === "paused") && (
                      <div className="flex-1 min-w-[240px] flex items-center gap-3">
                        <div className="flex-1">
                          <div className="h-[3px] bg-ink-700 relative overflow-hidden">
                            <motion.div
                              className="absolute inset-y-0 left-0"
                              style={{ background: e.color }}
                              animate={{ width: `${pack.pct}%` }}
                              transition={{ ease: "easeOut", duration: 0.4 }}
                            />
                          </div>
                          <div className="mt-1.5 flex justify-between font-mono text-[9px] tracking-[0.15em] text-ink-400">
                            <span>{busy ? `FETCHING · ${(pack.pct * 14.2).toFixed(0)} MB/s` : "PAUSED — resume anytime"}</span>
                            <span style={{ color: e.color }}>{pack.pct.toFixed(1)}%</span>
                          </div>
                        </div>
                        <button
                          onClick={() => (busy ? actions.pause(e.id) : actions.resume(e.id))}
                          className="flex h-8 w-8 items-center justify-center border border-white/[0.15] text-ink-200 hover:border-gold-400 hover:text-gold-300 transition-all active:scale-90"
                          aria-label={busy ? "Pause" : "Resume"}
                        >
                          {busy ? <Pause size={12} /> : <Play size={12} />}
                        </button>
                      </div>
                    )}

                    {pack.status === "verifying" && (
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] tracking-[0.2em] text-gold-300 text-shimmer">
                          VERIFYING SHA-256 · 9f3c…e71a
                        </span>
                      </div>
                    )}

                    {pack.status === "ready" && (
                      <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-jade">
                        <span className="h-1.5 w-1.5 rounded-full bg-jade animate-pulse-dot" />
                        <Check size={12} /> SEALED IN VAULT · CHECKSUM VERIFIED
                      </span>
                    )}

                    <span className="ml-auto flex items-center gap-1.5 font-mono text-[9px] tracking-[0.2em] text-ink-500">
                      <ShieldCheck size={11} className="text-jade/70" /> {e.license} · WEIGHTS STAY LOCAL
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
