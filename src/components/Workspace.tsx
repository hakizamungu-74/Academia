import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Boxes, Command, CornerDownLeft, LibraryBig, MessagesSquare, Minus,
  Power, ShieldCheck, SlidersHorizontal, Square, Trash2, X, Download,
} from "lucide-react";
import Crest from "./Crest";
import Constellation from "./Constellation";
import Chat from "./Chat";
import Engines from "./Engines";
import Library from "./Library";
import Security from "./Security";
import Settings from "./Settings";
import { ENGINES, CORE_BINARY_MB, VAULT_TOTAL_GB, type RealEngineId } from "../data/models";
import { initialPacks, type PackActions, type Packs, type Toast } from "../lib/packs";

type Panel = "chat" | "engines" | "library" | "security" | "settings";
type WinMode = "max" | "win";

const NAV: { id: Panel; label: string; sub: string; icon: typeof MessagesSquare }[] = [
  { id: "chat", label: "Seminar Floor", sub: "chat & route", icon: MessagesSquare },
  { id: "engines", label: "Engine Vault", sub: "weights & packs", icon: Boxes },
  { id: "library", label: "Reading Room", sub: "ingest & recall", icon: LibraryBig },
  { id: "security", label: "The Charter", sub: "threat surface", icon: ShieldCheck },
  { id: "settings", label: "Preferences", sub: "the registrar", icon: SlidersHorizontal },
];

/* ——————————————— title bar ——————————————— */

function TitleBar({
  panel, onMode, onMin, onClose,
}: { panel: string; onMode: () => void; onMin: () => void; onClose: () => void }) {
  const [clock, setClock] = useState("");
  useEffect(() => {
    const f = () => setClock(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    f();
    const iv = setInterval(f, 1000);
    return () => clearInterval(iv);
  }, []);

  const btn = "flex h-full w-11 items-center justify-center text-ink-300 transition-colors";
  return (
    // data-tauri-drag-region: in the native .exe build this bar drags the frameless window
    <div
      data-tauri-drag-region
      className="relative z-30 flex h-9 shrink-0 items-center justify-between hairline-b bg-ink-900/80 select-none"
    >
      <div className="flex items-center gap-2.5 pl-3">
        <Crest size={16} />
        <span className="font-mono text-[10px] tracking-[0.3em] text-ink-200">ACADEMIA</span>
        <span className="hidden md:inline font-mono text-[9px] tracking-[0.2em] text-ink-500">— {panel} · v1.0.0 · academia.exe</span>
      </div>
      <div className="hidden sm:flex items-center gap-2 absolute left-1/2 -translate-x-1/2">
        <span className="h-1.5 w-1.5 rounded-full bg-jade animate-pulse-dot" />
        <span className="font-mono text-[9px] tracking-[0.25em] text-jade/90">VAULT SEALED</span>
        <span className="font-mono text-[9px] tracking-[0.15em] text-ink-500 ml-3">{clock}</span>
      </div>
      <div className="flex h-full">
        <button onClick={onMin} className={`${btn} hover:bg-white/[0.06]`} aria-label="Minimize"><Minus size={13} /></button>
        <button onClick={onMode} className={`${btn} hover:bg-white/[0.06]`} aria-label="Maximize / restore"><Square size={10} /></button>
        <button onClick={onClose} className={`${btn} hover:bg-red-500/80 hover:text-white`} aria-label="Close"><X size={14} /></button>
      </div>
    </div>
  );
}

/* ——————————————— command palette ——————————————— */

interface Cmd { label: string; hint: string; icon: typeof Command; run: () => void }

function Palette({ open, cmds, onClose }: { open: boolean; cmds: Cmd[]; onClose: () => void }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (open) { setQ(""); setTimeout(() => inputRef.current?.focus(), 60); }
  }, [open]);

  const filtered = cmds.filter((c) => (c.label + c.hint).toLowerCase().includes(q.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="absolute inset-0 z-50 flex items-start justify-center pt-[14vh] bg-ink-950/70 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -14, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="w-[min(520px,90vw)] border border-gold-600/40 bg-ink-900 shadow-2xl shadow-black/60 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 hairline-b">
              <Command size={13} className="text-gold-400" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") onClose();
                  if (e.key === "Enter" && filtered[0]) { filtered[0].run(); onClose(); }
                }}
                placeholder="Summon an action…"
                className="flex-1 bg-transparent text-[13px] text-ink-100 placeholder:text-ink-500 focus:outline-none"
              />
              <kbd className="font-mono text-[9px] text-ink-400 border hairline px-1.5 py-0.5">ESC</kbd>
            </div>
            <div className="max-h-72 overflow-y-auto scroll-thin py-1.5">
              {filtered.length === 0 && <p className="px-4 py-4 font-mono text-[11px] text-ink-500">Nothing in the charter matches that.</p>}
              {filtered.map((c, i) => (
                <button
                  key={c.label}
                  onClick={() => { c.run(); onClose(); }}
                  className={`group flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-gold-500/[0.07] transition-colors ${i === 0 ? "bg-gold-500/[0.05]" : ""}`}
                >
                  <c.icon size={13} className="text-gold-400/80" />
                  <span className="text-[12.5px] text-ink-100">{c.label}</span>
                  <span className="ml-auto font-mono text-[9px] tracking-[0.15em] text-ink-500">{c.hint}</span>
                  {i === 0 && <CornerDownLeft size={11} className="text-ink-400" />}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ——————————————— workspace ——————————————— */

export default function Workspace({ onQuit }: { onQuit: () => void }) {
  const [panel, setPanel] = useState<Panel>("chat");
  const [mode, setMode] = useState<WinMode>("max");
  const [minimized, setMinimized] = useState(false);
  const [confirmQuit, setConfirmQuit] = useState(false);
  const [palette, setPalette] = useState(false);
  const [packs, setPacks] = useState<Packs>(initialPacks);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const packsRef = useRef(packs);
  packsRef.current = packs;
  const toastId = useRef(0);

  const pushToast = useCallback((t: Omit<Toast, "id">) => {
    const id = ++toastId.current;
    setToasts((ts) => [...ts, { ...t, id }]);
    setTimeout(() => setToasts((ts) => ts.filter((x) => x.id !== id)), 3800);
  }, []);

  /* download simulation */
  useEffect(() => {
    const iv = setInterval(() => {
      const cur = packsRef.current;
      const next = { ...cur };
      let changed = false;
      (Object.keys(cur) as RealEngineId[]).forEach((k) => {
        const p = cur[k];
        if (p.status === "downloading") {
          const pct = Math.min(100, p.pct + 1.6 + Math.random() * 4.2);
          next[k] = { status: pct >= 100 ? "verifying" : "downloading", pct };
          changed = true;
          if (pct >= 100) {
            const eng = ENGINES.find((e) => e.id === k)!;
            setTimeout(() => {
              setPacks((prev) => (prev[k].status === "verifying" ? { ...prev, [k]: { status: "ready", pct: 100 } } : prev));
              pushToast({ msg: `${eng.short} sealed in vault · checksum verified`, tone: "jade" });
            }, 2300 + Math.random() * 900);
          }
        }
      });
      if (changed) setPacks(next);
    }, 460);
    return () => clearInterval(iv);
  }, [pushToast]);

  const actions: PackActions = useMemo(
    () => ({
      download: (id) => setPacks((p) => ({ ...p, [id]: { status: "downloading", pct: p[id].pct } })),
      pause: (id) => setPacks((p) => ({ ...p, [id]: { ...p[id], status: "paused" } })),
      resume: (id) => setPacks((p) => ({ ...p, [id]: { ...p[id], status: "downloading" } })),
      downloadAll: () =>
        setPacks((p) => {
          const n = { ...p };
          (Object.keys(n) as RealEngineId[]).forEach((k) => {
            if (n[k].status === "idle" || n[k].status === "paused") n[k] = { ...n[k], status: "downloading" };
          });
          return n;
        }),
      purge: () => {
        setPacks(initialPacks());
        pushToast({ msg: "Vault purged. The charter survives.", tone: "gold" });
      },
    }),
    [pushToast]
  );

  /* storage */
  const usedGB = useMemo(() => {
    let s = CORE_BINARY_MB / 1024;
    ENGINES.forEach((e) => {
      const p = packs[e.id];
      if (p.status === "ready") s += e.diskGB;
      else if (p.status === "downloading" || p.status === "paused" || p.status === "verifying") s += (e.diskGB * p.pct) / 100;
    });
    return s;
  }, [packs]);

  /* hotkeys */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette((o) => !o); }
      if (e.key === "Escape") { setPalette(false); setConfirmQuit(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const cmds: Cmd[] = [
    ...NAV.map((n) => ({ label: `Open ${n.label}`, hint: n.sub, icon: n.icon, run: () => setPanel(n.id) })),
    { label: "Fetch all weight packs", hint: "52 GB total", icon: Download, run: () => { actions.downloadAll(); pushToast({ msg: "Fetching all packs into the vault…", tone: "gold" }); } },
    { label: "Purge the vault", hint: "danger", icon: Trash2, run: actions.purge },
    { label: "Power off Academia", hint: "quit", icon: Power, run: () => setConfirmQuit(true) },
  ];

  const activeNav = NAV.find((n) => n.id === panel)!;

  return (
    <div className="relative h-full w-full bg-ink-950 grain overflow-hidden">
      {/* ambient backdrop for windowed mode */}
      <motion.img
        src="images/hero.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        animate={{ opacity: mode === "win" ? 0.4 : 0.16 }}
        transition={{ duration: 0.8 }}
      />
      <div className="absolute inset-0 bg-ink-950/60" />
      <Constellation className="absolute inset-0 h-full w-full" density={0.00005} />

      {/* the window */}
      <AnimatePresence>
        {!minimized && (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{
              opacity: 1,
              scale: 1,
              borderRadius: mode === "win" ? 14 : 0,
              top: mode === "win" ? "4%" : 0,
              bottom: mode === "win" ? "4%" : 0,
              left: mode === "win" ? "5%" : 0,
              right: mode === "win" ? "5%" : 0,
            }}
            exit={{ opacity: 0, scale: 0.96, y: 24 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className={`absolute z-20 flex flex-col overflow-hidden bg-ink-950/95 backdrop-blur-md border hairline ${
              mode === "win" ? "shadow-[0_40px_120px_rgba(0,0,0,0.8)]" : ""
            }`}
          >
            <TitleBar
              panel={activeNav.label}
              onMode={() => setMode((m) => (m === "max" ? "win" : "max"))}
              onMin={() => setMinimized(true)}
              onClose={() => setConfirmQuit(true)}
            />

            <div className="flex flex-1 min-h-0">
              {/* sidebar */}
              <aside className="w-14 lg:w-52 shrink-0 flex flex-col hairline-x border-l-0 bg-ink-900/60">
                <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto scroll-thin">
                  {NAV.map((n) => {
                    const on = panel === n.id;
                    return (
                      <button
                        key={n.id}
                        onClick={() => setPanel(n.id)}
                        className={`group relative flex w-full items-center gap-3 px-2.5 py-2.5 transition-all active:scale-[0.98] ${
                          on ? "bg-gold-500/[0.08]" : "hover:bg-white/[0.04]"
                        }`}
                        title={n.label}
                      >
                        <span className={`absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[2px] transition-all ${on ? "bg-gold-400" : "bg-transparent group-hover:bg-ink-500"}`} />
                        <n.icon size={16} className={`shrink-0 ${on ? "text-gold-300" : "text-ink-400 group-hover:text-ink-200"}`} strokeWidth={1.6} />
                        <span className={`hidden lg:block text-[11.5px] tracking-wide ${on ? "text-ink-100" : "text-ink-400 group-hover:text-ink-200"}`}>
                          {n.label}
                        </span>
                        {n.id === "engines" && Object.values(packs).some((p) => p.status === "downloading") && (
                          <span className="hidden lg:block ml-auto h-1.5 w-1.5 rounded-full bg-gold-400 animate-pulse-dot" />
                        )}
                      </button>
                    );
                  })}
                </nav>

                {/* engine vitals */}
                <div className="hidden lg:block px-4 py-3 hairline-t space-y-2">
                  {ENGINES.map((e) => {
                    const st = packs[e.id].status;
                    return (
                      <div key={e.id} className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            background: st === "ready" ? "#71d99b" : st === "idle" ? "#32323c" : e.color,
                            boxShadow: st !== "idle" && st !== "ready" ? `0 0 6px ${e.color}` : undefined,
                          }}
                        />
                        <span className="font-mono text-[9px] tracking-[0.15em] text-ink-400">{e.short}</span>
                        <span className="ml-auto font-mono text-[8.5px] text-ink-500 uppercase tracking-[0.1em]">
                          {st === "downloading" || st === "paused" ? `${packs[e.id].pct.toFixed(0)}%` : st}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* storage */}
                <div className="px-3 lg:px-4 py-3 hairline-t">
                  <div className="hidden lg:flex justify-between font-mono text-[8.5px] tracking-[0.2em] text-ink-500 mb-1.5">
                    <span>LOCAL VAULT</span>
                    <span className="text-gold-400">{usedGB.toFixed(1)} / {VAULT_TOTAL_GB} GB</span>
                  </div>
                  <div className="h-[3px] bg-ink-700 overflow-hidden">
                    <motion.div className="h-full bg-gold-500" animate={{ width: `${(usedGB / VAULT_TOTAL_GB) * 100}%` }} transition={{ duration: 0.6 }} />
                  </div>
                  <p className="hidden lg:block mt-1.5 font-mono text-[8px] tracking-[0.15em] text-ink-500">CORE 184 MB · PACKS ON DEMAND</p>
                </div>

                <button
                  onClick={() => setPalette(true)}
                  className="m-2 flex items-center justify-center lg:justify-between gap-2 border border-white/[0.08] px-3 py-2 text-ink-400 hover:border-gold-600/50 hover:text-gold-300 transition-all"
                >
                  <span className="hidden lg:flex items-center gap-2 font-mono text-[9px] tracking-[0.25em]"><Command size={10} /> SUMMON</span>
                  <Command size={13} className="lg:hidden" />
                  <kbd className="hidden lg:block font-mono text-[9px] text-ink-500">⌘K</kbd>
                </button>
              </aside>

              {/* main panel */}
              <main className="flex-1 min-w-0 min-h-0 bg-ink-950/40 relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={panel}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full"
                  >
                    {panel === "chat" && <Chat />}
                    {panel === "engines" && <Engines packs={packs} actions={actions} />}
                    {panel === "library" && <Library />}
                    {panel === "security" && <Security />}
                    {panel === "settings" && <Settings onPurge={actions.purge} pushToast={pushToast} />}
                  </motion.div>
                </AnimatePresence>
              </main>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* minimized dock pill */}
      <AnimatePresence>
        {minimized && (
          <motion.button
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            onClick={() => setMinimized(false)}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 border border-gold-600/50 bg-ink-900/90 backdrop-blur px-5 py-3 shadow-2xl shadow-black/70 hover:border-gold-400 transition-colors group"
          >
            <Crest size={18} />
            <span className="font-mono text-[10px] tracking-[0.3em] text-gold-300">ACADEMIA</span>
            <span className="font-mono text-[8.5px] tracking-[0.2em] text-ink-400 group-hover:text-ink-200">MINIMIZED · CLICK TO RESTORE</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* quit dialog */}
      <AnimatePresence>
        {confirmQuit && (
          <motion.div
            className="absolute inset-0 z-50 flex items-center justify-center bg-ink-950/75 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setConfirmQuit(false)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 14 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-[min(420px,90vw)] border border-gold-600/40 bg-ink-900 p-7 text-center shadow-2xl shadow-black/70"
            >
              <Crest size={44} className="mx-auto" />
              <h3 className="mt-4 font-display text-2xl text-ink-100 font-light">Power off the institution?</h3>
              <p className="mt-2 text-[12.5px] text-ink-300 font-light leading-relaxed">
                Every session is local and unrecorded — quitting forgets this conversation. The vault, packs and charter
                stay sealed on disk.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => setConfirmQuit(false)}
                  className="border border-white/[0.12] px-4 py-2.5 font-mono text-[10px] tracking-[0.25em] text-ink-200 hover:border-white/[0.3] transition-all active:scale-[0.97]"
                >
                  STAY
                </button>
                <button
                  onClick={onQuit}
                  className="border border-gold-500/60 bg-gold-500/[0.1] px-4 py-2.5 font-mono text-[10px] tracking-[0.25em] text-gold-300 hover:bg-gold-500/[0.2] transition-all active:scale-[0.97]"
                >
                  POWER OFF
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* toasts */}
      <div className="absolute bottom-5 right-5 z-[60] space-y-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ x: 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 60, opacity: 0 }}
              className={`flex items-center gap-2.5 border px-4 py-2.5 backdrop-blur bg-ink-900/90 shadow-lg shadow-black/50 ${
                t.tone === "jade" ? "border-jade/40" : "border-gold-600/40"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${t.tone === "jade" ? "bg-jade" : "bg-gold-400"} animate-pulse-dot`} />
              <span className="font-mono text-[10px] tracking-[0.12em] text-ink-200">{t.msg}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Palette open={palette} cmds={cmds} onClose={() => setPalette(false)} />
    </div>
  );
}
