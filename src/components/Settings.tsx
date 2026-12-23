import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Gauge, MessageSquareWarning, Trash2 } from "lucide-react";
import { ALL_ENGINES } from "../data/models";
import type { Toast } from "../lib/packs";

interface Props {
  onPurge: () => void;
  pushToast: (t: Omit<Toast, "id">) => void;
}

function Slider({ label, value, min, max, unit, onChange }: { label: string; value: number; min: number; max: number; unit: string; onChange: (v: number) => void }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-[12px] text-ink-200">{label}</span>
        <span className="font-mono text-[11px] text-gold-300">{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="academia-range"
        style={{ ["--fill" as string]: `${pct}%` }}
      />
    </div>
  );
}

function Toggle({ label, sub, initial = false, onFlip }: { label: string; sub: string; initial?: boolean; onFlip?: (v: boolean) => void }) {
  const [on, setOn] = useState(initial);
  return (
    <button
      onClick={() => { setOn(!on); onFlip?.(!on); }}
      className="flex w-full items-center justify-between border border-white/[0.08] bg-ink-900/70 px-5 py-3.5 text-left hover:border-white/[0.16] transition-colors"
    >
      <div>
        <p className="text-[12.5px] text-ink-100">{label}</p>
        <p className="font-mono text-[9px] tracking-[0.2em] text-ink-400 mt-0.5">{sub}</p>
      </div>
      <div className={`h-5 w-9 relative transition-colors ${on ? "bg-gold-500/40" : "bg-ink-700"}`}>
        <div className={`absolute top-0.5 h-4 w-4 transition-all ${on ? "right-0.5 bg-gold-400" : "left-0.5 bg-ink-400"}`} />
      </div>
    </button>
  );
}

export default function Settings({ onPurge, pushToast }: Props) {
  const [gpu, setGpu] = useState(35);
  const [threads, setThreads] = useState(8);
  const [ctx, setCtx] = useState(128);
  const [defEngine, setDefEngine] = useState("auto");

  return (
    <div className="h-full overflow-y-auto scroll-thin px-6 py-6">
      <div className="max-w-3xl mx-auto">
        <p className="font-mono text-[10px] tracking-[0.35em] text-ink-400 mb-1.5">THE REGISTRAR'S OFFICE</p>
        <h2 className="font-display text-3xl font-light text-ink-100">Preferences</h2>

        {/* default engine */}
        <div className="mt-6 border border-white/[0.08] bg-ink-900/70 p-5">
          <p className="font-mono text-[9px] tracking-[0.3em] text-ink-400 mb-3">DEFAULT SEAT ON THE FLOOR</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {ALL_ENGINES.map((e) => (
              <button
                key={e.id}
                onClick={() => setDefEngine(e.id)}
                className={`flex items-center gap-2 border px-3 py-2.5 transition-all active:scale-[0.97] ${
                  defEngine === e.id ? "border-gold-500/70 bg-gold-500/[0.07]" : "border-white/[0.07] hover:border-white/[0.18]"
                }`}
              >
                <e.icon size={13} style={{ color: e.color }} />
                <span className="font-mono text-[10px] text-ink-200">{e.short}</span>
              </button>
            ))}
          </div>
        </div>

        {/* compute */}
        <div className="mt-4 border border-white/[0.08] bg-ink-900/70 p-5">
          <p className="flex items-center gap-2 font-mono text-[9px] tracking-[0.3em] text-ink-400 mb-5">
            <Gauge size={11} className="text-gold-400" /> COMPUTE ALLOCATION
          </p>
          <div className="space-y-5">
            <Slider label="GPU layers offloaded" value={gpu} min={0} max={48} unit="" onChange={setGpu} />
            <Slider label="CPU threads" value={threads} min={1} max={16} unit="" onChange={setThreads} />
            <Slider label="Context window" value={ctx} min={8} max={256} unit="K" onChange={setCtx} />
          </div>
          <p className="mt-4 flex items-center gap-2 font-mono text-[9px] tracking-[0.15em] text-ink-500">
            <Cpu size={10} className="text-jade" /> RUNTIME: LLAMA.CPP EQUIVALENT · METAL/VULKAN AUTO
          </p>
        </div>

        {/* behavior */}
        <div className="mt-4 space-y-2.5">
          <Toggle label="Boot straight to the workspace" sub="SKIP THE POWER-ON CEREMONY" initial={false} />
          <Toggle label="Minimize to tray instead of quitting" sub="THE INSTITUTION NEVER SLEEPS" initial />
          <Toggle
            label="Word-wrap in code blocks"
            sub="POETRY RULES FOR PROSE ONLY"
            initial={false}
            onFlip={(v) => pushToast({ msg: v ? "Code will wrap. The compilers forgive you." : "Code unwrapped. Horizontal purity restored.", tone: "gold" })}
          />
        </div>

        {/* accent */}
        <div className="mt-4 border border-white/[0.08] bg-ink-900/70 p-5">
          <p className="font-mono text-[9px] tracking-[0.3em] text-ink-400 mb-3">ACCENT</p>
          <div className="flex gap-2.5">
            {[
              ["Institution Gold", "#c9a96b", true],
              ["Archive Jade", "#71d99b", false],
              ["Vellum Ice", "#8ab4f8", false],
            ].map(([name, hex, locked]) => (
              <button
                key={name as string}
                onClick={() =>
                  locked
                    ? pushToast({ msg: "Institution Gold is the charter accent.", tone: "jade" })
                    : pushToast({ msg: `${name} is sealed until v1.1 — the gold endures.`, tone: "gold" })
                }
                className={`flex items-center gap-2 border px-3 py-2 transition-all active:scale-[0.97] ${
                  locked ? "border-gold-500/60 bg-gold-500/[0.06]" : "border-white/[0.08] hover:border-white/[0.18]"
                }`}
              >
                <span className="h-3 w-3 rounded-full" style={{ background: hex as string }} />
                <span className="text-[10.5px] text-ink-300">{name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* danger zone */}
        <motion.div className="mt-6 border border-red-400/25 bg-red-400/[0.03] p-5">
          <p className="flex items-center gap-2 font-mono text-[9px] tracking-[0.3em] text-red-300/80 mb-3">
            <MessageSquareWarning size={11} /> DANGER ZONE
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[12px] text-ink-300 font-light max-w-sm">
              Purge the vault — removes all downloaded weight packs and indices. The 184 MB core and this charter survive.
            </p>
            <button
              onClick={onPurge}
              className="flex items-center gap-2 border border-red-400/50 px-4 py-2 font-mono text-[10px] tracking-[0.25em] text-red-300 hover:bg-red-400/10 transition-all active:scale-[0.97]"
            >
              <Trash2 size={12} /> PURGE VAULT
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
