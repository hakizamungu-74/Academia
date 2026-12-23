import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Ban, Cpu, DatabaseZap, Fingerprint, Globe, LockKeyhole, ScrollText, ShieldCheck } from "lucide-react";

const STATUS_CARDS = [
  {
    icon: Globe,
    title: "Network namespace",
    value: "0 sockets",
    detail: "The inference process runs in a destroyed network namespace. Weight packs enter through one audited fetcher — then the door is welded shut.",
    tone: "#8ab4f8",
  },
  {
    icon: LockKeyhole,
    title: "Capability sandbox",
    value: "3 grants",
    detail: "Tauri-style manifest grants exactly: fs:vault, infer:local, audit:append. Everything else fails closed — the capability cannot even be named.",
    tone: "#c9a96b",
  },
  {
    icon: Cpu,
    title: "Memory safety",
    value: "Rust core",
    detail: "No garbage collector, no buffer overflows — the core is safe Rust with 0 unsafe blocks outside the FFI boundary. Whole classes of attack simply don't compile.",
    tone: "#9be3b0",
  },
  {
    icon: DatabaseZap,
    title: "Vault encryption",
    value: "AES-256-GCM",
    detail: "Weights, indices and chat history are encrypted at rest with a key derived on-device and never written to disk.",
    tone: "#e8a87f",
  },
];

const LOG_SEED = [
  ["BOOT", "core mounted · 184 MB · integrity OK"],
  ["GRANT", "fs:vault → vault.d · scope sealed"],
  ["DENY", "net:egress requested by indexer · policy"],
  ["VERIFY", "pack qwen-2.5 sha-256 9f3c…e71a match"],
  ["ROUTE", "router dispatched q=0.87 → QW-2.5"],
  ["SEAL", "session key rotated · epoch 41"],
];

const LIVE_LINES = [
  ["AUDIT", "vault snapshot · 0 anomalies"],
  ["DENY", "net:egress from renderer · policy"],
  ["SCAN", "checksum sweep · 3/3 packs OK"],
  ["ROUTE", "intent rescored · cache warm"],
  ["IDLE", "no listeners · no beacons"],
];

export default function Security() {
  const [log, setLog] = useState<[string, string, string][]>(
    LOG_SEED.map((l, i) => [`12:0${i}:1${i}`, l[0], l[1]])
  );
  const iRef = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const iv = setInterval(() => {
      const [tag, msg] = LIVE_LINES[iRef.current % LIVE_LINES.length];
      iRef.current++;
      const t = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      setLog((l) => [...l.slice(-13), [t, tag, msg] as [string, string, string]]);
    }, 2600);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [log]);

  return (
    <div className="h-full overflow-y-auto scroll-thin px-6 py-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.35em] text-ink-400 mb-1.5">THE CHARTER</p>
            <h2 className="font-display text-3xl font-light text-ink-100">Threat Surface: None Left On</h2>
            <p className="mt-1.5 text-[13px] text-ink-300 font-light max-w-lg">
              Security here isn't a setting — it's the architecture. What Academia can't do is more important than what
              it can.
            </p>
          </div>
          <div className="flex items-center gap-3 border border-jade/30 bg-jade/[0.05] px-4 py-3">
            <span className="h-2 w-2 rounded-full bg-jade animate-pulse-dot" />
            <div>
              <p className="font-mono text-[10px] tracking-[0.3em] text-jade">SEALED</p>
              <p className="font-mono text-[9px] tracking-[0.15em] text-ink-400">INTEGRITY 7e41…b09f</p>
            </div>
          </div>
        </div>

        {/* status grid */}
        <div className="mt-6 grid sm:grid-cols-2 gap-3">
          {STATUS_CARDS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="group relative border border-white/[0.08] bg-ink-900/70 p-5 overflow-hidden hover:border-white/[0.16] transition-colors"
            >
              <div className="absolute right-3 top-3 opacity-[0.07] group-hover:opacity-[0.14] transition-opacity">
                <c.icon size={52} style={{ color: c.tone }} strokeWidth={1} />
              </div>
              <c.icon size={16} style={{ color: c.tone }} strokeWidth={1.6} />
              <p className="mt-3 font-mono text-[9px] tracking-[0.3em] text-ink-400 uppercase">{c.title}</p>
              <p className="mt-1 font-display text-2xl" style={{ color: c.tone }}>{c.value}</p>
              <p className="mt-2 text-[11.5px] text-ink-300 font-light leading-relaxed max-w-[92%]">{c.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* locked toggles */}
        <div className="mt-5 grid sm:grid-cols-2 gap-3">
          <div className="flex items-center justify-between border border-white/[0.08] bg-ink-900/70 px-5 py-4">
            <div className="flex items-center gap-3">
              <Ban size={14} className="text-jade" />
              <div>
                <p className="text-[12.5px] text-ink-100">Telemetry & analytics</p>
                <p className="font-mono text-[9px] tracking-[0.2em] text-ink-400">COMPILED OUT — NO FLAG EXISTS</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] tracking-[0.2em] text-jade">OFF · LOCKED</span>
              <div className="h-5 w-9 bg-ink-700 relative opacity-60">
                <div className="absolute left-0.5 top-0.5 h-4 w-4 bg-ink-400" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between border border-white/[0.08] bg-ink-900/70 px-5 py-4">
            <div className="flex items-center gap-3">
              <Fingerprint size={14} className="text-jade" />
              <div>
                <p className="text-[12.5px] text-ink-100">Vault encryption at rest</p>
                <p className="font-mono text-[9px] tracking-[0.2em] text-ink-400">AES-256-GCM · KEY NEVER PERSISTED</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] tracking-[0.2em] text-jade">ON · LOCKED</span>
              <div className="h-5 w-9 bg-jade/30 relative opacity-80">
                <div className="absolute right-0.5 top-0.5 h-4 w-4 bg-jade" />
              </div>
            </div>
          </div>
        </div>

        {/* footprint comparison */}
        <div className="mt-5 border border-white/[0.08] bg-ink-900/70 p-5">
          <p className="font-mono text-[9px] tracking-[0.3em] text-ink-400 mb-4">BINARY FOOTPRINT — IT BEHAVES LIKE A NORMAL APP</p>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between font-mono text-[10px] mb-1.5">
                <span className="text-gold-300">ACADEMIA CORE</span>
                <span className="text-gold-300">184 MB</span>
              </div>
              <div className="h-2 bg-ink-700"><div className="h-full bg-gold-500" style={{ width: "15%" }} /></div>
            </div>
            <div>
              <div className="flex justify-between font-mono text-[10px] mb-1.5">
                <span className="text-ink-400">TYPICAL ELECTRON AI APP</span>
                <span className="text-ink-400">1.2 GB</span>
              </div>
              <div className="h-2 bg-ink-700"><div className="h-full bg-ink-500" style={{ width: "100%" }} /></div>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-ink-400 font-light">
            No Chromium, no bundled browser — the Rust core renders through your OS webview. ~6.5× smaller; weight packs
            download separately and only if you want them.
          </p>
        </div>

        {/* audit log */}
        <div className="mt-5 border border-white/[0.08] bg-ink-950 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 hairline-b bg-ink-900/60">
            <span className="flex items-center gap-2 font-mono text-[9px] tracking-[0.3em] text-ink-300">
              <ScrollText size={11} className="text-gold-400" /> TAMPER-EVIDENT AUDIT LOG · LIVE
            </span>
            <ShieldCheck size={12} className="text-jade" />
          </div>
          <div ref={logRef} className="h-44 overflow-y-auto scroll-thin px-4 py-3 font-mono text-[10.5px] leading-5">
            {log.map(([t, tag, msg], i) => (
              <motion.p key={`${t}-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                <span className="text-ink-500 shrink-0">{t}</span>
                <span className={`shrink-0 w-14 ${tag === "DENY" ? "text-red-400/80" : tag === "VERIFY" || tag === "SEAL" ? "text-jade/90" : "text-gold-400/90"}`}>
                  {tag}
                </span>
                <span className="text-ink-300 truncate">{msg}</span>
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
