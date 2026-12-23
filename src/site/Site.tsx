import { motion } from "framer-motion";
import { ArrowRight, Boxes, Command, Download, LibraryBig, MessagesSquare, ShieldCheck, Terminal } from "lucide-react";
import Crest from "../components/Crest";
import Constellation from "../components/Constellation";
import RouterLab from "./RouterLab";
import DemoFrame from "./DemoFrame";
import { ENGINES, CORE_BINARY_MB } from "../data/models";

const TICKER = [
  "ZERO TELEMETRY", "184 MB CORE", "TAURI · RUST", "DEEPSEEK-V3 / R1",
  "QWEN-2.5-72B-INSTRUCT", "KIMI K3 · 256K", "CAPABILITY SANDBOX",
  "OPEN WEIGHTS · OPEN LICENSES", "YOUR MACHINE. YOUR MODELS.",
];

const NAVLINKS = [
  { href: "#faculty", label: "Faculty" },
  { href: "#router", label: "Router" },
  { href: "#charter", label: "Charter" },
  { href: "#demo", label: "Live app" },
  { href: "#install", label: "Install" },
];

const reveal = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
};

function SectionTag({ num, label }: { num: string; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="font-display text-[13px] italic text-gold-500">{num}</span>
      <span className="h-px w-8 bg-gold-700/70" />
      <span className="font-mono text-[9.5px] tracking-[0.42em] text-ink-400">{label}</span>
    </div>
  );
}

export default function Site({ onLaunch }: { onLaunch: () => void }) {
  return (
    <div className="relative min-h-full bg-ink-950 grain overflow-x-hidden">
      {/* ————— left spine (the book edge) ————— */}
      <div className="hidden lg:flex fixed left-0 top-0 bottom-0 z-40 w-14 flex-col items-center justify-between border-r border-white/[0.07] bg-ink-950/85 backdrop-blur-sm py-5">
        <Crest size={24} />
        <p className="rotate-180 font-mono text-[9px] tracking-[0.5em] text-ink-500 [writing-mode:vertical-rl]">
          ACADEMIA · AIR-GAPPED INTELLIGENCE · EST. MMXXVI
        </p>
        <span className="h-2 w-2 rounded-full bg-jade animate-pulse-dot" />
      </div>

      <div className="lg:pl-14">
        {/* ————— nav ————— */}
        <header className="fixed top-0 left-0 lg:left-14 right-0 z-30 hairline-b bg-ink-950/80 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-6 px-5 sm:px-8">
            <a href="#top" className="flex items-center gap-2.5 shrink-0">
              <Crest size={19} className="lg:hidden" />
              <span className="font-display text-[17px] tracking-[0.16em] text-ink-100">ACADEMIA</span>
            </a>
            <nav className="hidden md:flex items-center gap-7 ml-6">
              {NAVLINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="font-mono text-[10px] tracking-[0.24em] text-ink-400 hover:text-gold-300 transition-colors"
                >
                  {l.label.toUpperCase()}
                </a>
              ))}
            </nav>
            <button
              onClick={onLaunch}
              className="ml-auto flex items-center gap-2 border border-gold-600/60 bg-gold-500/[0.08] px-4 py-2 font-mono text-[10px] tracking-[0.24em] text-gold-300 hover:bg-gold-500/[0.18] transition-all active:scale-[0.97]"
            >
              <Command size={11} /> OPEN WORKSTATION
            </button>
          </div>
        </header>

        {/* ————— hero ————— */}
        <section id="top" className="relative min-h-[100svh] flex items-end overflow-hidden pt-24 pb-16">
          <motion.img
            src="images/hero.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.4 }}
            transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,#08080a_6%,rgba(8,8,10,0.55)_55%,rgba(8,8,10,0.8)_100%)]" />
          <Constellation className="absolute inset-0 h-full w-full" />

          <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-12 gap-y-12 gap-x-8 px-5 sm:px-8">
            {/* left: the headline */}
            <div className="col-span-12 lg:col-span-7">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.9 }}
                className="font-mono text-[9.5px] tracking-[0.5em] text-gold-500"
              >
                EST. MMXXVI · A PRIVATE AI WORKSTATION
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 font-display font-light text-[clamp(3rem,8.5vw,7rem)] leading-[0.92] tracking-[-0.01em] text-ink-100"
              >
                Three open minds,
                <br />
                <span className="italic text-shimmer">one sealed core.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75, duration: 0.9 }}
                className="mt-7 max-w-xl text-[15.5px] leading-[1.8] text-ink-300 font-light"
              >
                <strong className="text-ink-100 font-medium">DeepSeek-V3/R1</strong> for scientific research.{" "}
                <strong className="text-ink-100 font-medium">Qwen-2.5-72B</strong> for the office and the codebase.{" "}
                <strong className="text-ink-100 font-medium">Kimi K3</strong> for a thousand pages at a time. Fused
                into one desktop application that runs entirely on your machine — and never phones home.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.95, duration: 0.8 }}
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                <button
                  onClick={onLaunch}
                  className="group flex items-center gap-3 bg-gold-500 px-7 py-3.5 font-mono text-[11px] tracking-[0.32em] text-ink-950 hover:bg-gold-400 active:scale-[0.98] transition-all"
                >
                  ENTER THE WORKSTATION
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="#install"
                  className="flex items-center gap-2 border border-white/[0.15] px-7 py-3.5 font-mono text-[11px] tracking-[0.32em] text-ink-200 hover:border-gold-400 hover:text-gold-300 transition-all"
                >
                  <Download size={13} /> GET THE .EXE
                </a>
              </motion.div>
            </div>

            {/* right: faculty index */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.05, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-12 lg:col-span-5 lg:pl-6 flex flex-col justify-end gap-2"
            >
              <p className="font-mono text-[9px] tracking-[0.42em] text-ink-500 mb-2">THE FACULTY, SEATED</p>
              {ENGINES.map((e, i) => (
                <div
                  key={e.id}
                  className="group flex items-center gap-4 border-l-2 border-white/[0.08] bg-ink-950/40 backdrop-blur-[2px] px-4 py-3.5 hover:bg-ink-900/60 transition-colors"
                  style={{ borderLeftColor: e.color }}
                >
                  <span className="font-display italic text-[15px] text-ink-500 w-6">0{i + 1}</span>
                  <e.icon size={16} style={{ color: e.color }} strokeWidth={1.5} className="shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[13.5px] text-ink-100 truncate">{e.name}</p>
                    <p className="font-mono text-[9px] tracking-[0.22em] text-ink-400 truncate">{e.role}</p>
                  </div>
                  <span className="ml-auto font-mono text-[9px] text-ink-500 shrink-0">{e.context}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ticker */}
          <div className="absolute bottom-0 inset-x-0 z-10 hairline-t bg-ink-950/70 backdrop-blur-sm overflow-hidden">
            <div className="flex whitespace-nowrap animate-ticker py-2.5">
              {[...TICKER, ...TICKER].map((t, i) => (
                <span key={i} className="font-mono text-[9.5px] tracking-[0.3em] text-ink-400 mx-6 flex items-center gap-6">
                  {t} <span className="text-gold-600">◆</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ————— pull-quote band ————— */}
        <section className="relative h-[42vh] min-h-[280px] overflow-hidden border-y border-white/[0.07]">
          <img src="images/shelf.jpg" alt="Three volumes on a dark oak shelf" className="absolute inset-0 h-full w-full object-cover opacity-55" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(8,8,10,0.94)_28%,rgba(8,8,10,0.4)_100%)]" />
          <div className="relative z-10 mx-auto flex h-full max-w-[1400px] items-center px-5 sm:px-8">
            <motion.blockquote {...reveal} className="max-w-2xl">
              <p className="font-display font-light italic text-[clamp(1.5rem,3.4vw,2.7rem)] leading-[1.25] text-ink-100">
                “Weight packs are books. The core is the building. You own the building, and the books never leave the
                shelf.”
              </p>
              <footer className="mt-5 font-mono text-[9.5px] tracking-[0.35em] text-gold-500">
                THE CHARTER OF ACADEMIA · ARTICLE I
              </footer>
            </motion.blockquote>
          </div>
        </section>

        {/* ————— faculty ————— */}
        <section id="faculty" className="scroll-mt-20 mx-auto max-w-[1400px] px-5 sm:px-8 py-24 sm:py-32">
          <div className="grid grid-cols-12 gap-x-8 gap-y-10">
            <div className="col-span-12 lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <SectionTag num="I" label="THE FACULTY" />
                <h2 className="font-display font-light text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.05] text-ink-100">
                  One building,
                  <br />
                  <span className="italic">three professors.</span>
                </h2>
                <p className="mt-6 max-w-sm text-[14px] leading-[1.8] text-ink-300 font-light">
                  Every generalist model is a mediocre colleague at everything. Academia seats three specialists behind
                  one door and lets you pick which one is listening — or lets the router pick for you.
                </p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-8 lg:pl-10 lg:border-l lg:border-white/[0.07] space-y-16">
              {ENGINES.map((e, i) => (
                <motion.article key={e.id} {...reveal} className="group">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-[clamp(3rem,6vw,5rem)] font-light leading-none" style={{ color: `${e.color}22` }}>
                      0{i + 1}
                    </span>
                    <div>
                      <p className="font-mono text-[9px] tracking-[0.35em]" style={{ color: e.color }}>{e.codename}</p>
                      <h3 className="font-display text-[clamp(1.6rem,3vw,2.3rem)] font-light text-ink-100 leading-tight">{e.name}</h3>
                      <p className="font-display italic text-[15px] text-ink-400 mt-1">“{e.motto}”</p>
                    </div>
                  </div>

                  <p className="mt-5 max-w-2xl text-[14.5px] leading-[1.85] text-ink-300 font-light">{e.description}</p>

                  <div className="mt-6 grid sm:grid-cols-2 gap-6">
                    <div>
                      <p className="font-mono text-[8.5px] tracking-[0.32em] text-ink-500 mb-2.5">WHAT IT DOES BEST</p>
                      <ul className="space-y-1.5">
                        {e.capabilities.map((c) => (
                          <li key={c} className="flex items-baseline gap-2.5 text-[12.5px] text-ink-200">
                            <span className="h-1 w-1 rotate-45 border shrink-0" style={{ borderColor: e.color }} />
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-mono text-[8.5px] tracking-[0.32em] text-ink-500 mb-2.5">SPECIMEN PROMPT</p>
                      <p className="border-l-2 pl-4 py-1 text-[12.5px] italic leading-relaxed text-ink-300 font-light" style={{ borderLeftColor: `${e.color}66` }}>
                        “{e.prompts[0]}”
                      </p>
                      <p className="mt-3 font-mono text-[9.5px] tracking-[0.15em] text-ink-500">
                        {e.params} · {e.context} · {e.quant} · {e.tokSec} · {e.license}
                      </p>
                    </div>
                  </div>
                  {i < ENGINES.length - 1 && <div className="mt-10 h-px bg-white/[0.07]" />}
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ————— router ————— */}
        <section id="router" className="scroll-mt-20 border-y border-white/[0.07] bg-ink-900/40">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 sm:py-28">
            <div className="grid grid-cols-12 gap-x-8 gap-y-10 items-start">
              <div className="col-span-12 lg:col-span-5">
                <SectionTag num="II" label="THE FUSION CORE" />
                <h2 className="font-display font-light text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.05] text-ink-100">
                  One question.
                  <br />
                  <span className="italic">The right faculty.</span>
                </h2>
                <p className="mt-6 max-w-md text-[14px] leading-[1.8] text-ink-300 font-light">
                  The router scores every prompt against analytical, production and long-form intent, then dispatches it
                  — and shows you the routing line in the transcript, so you always know which mind is answering.
                </p>
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {([
                    { Icon: MessagesSquare, n: "42", l: "INTENT AXES" },
                    { Icon: Boxes, n: "3", l: "MINDS SEATED" },
                    { Icon: ShieldCheck, n: "0", l: "PACKETS SENT" },
                  ] as const).map(({ Icon, n, l }) => (
                    <div key={l} className="border border-white/[0.08] bg-ink-950/60 px-3 py-4">
                      <Icon size={13} className="text-gold-400 mb-2" strokeWidth={1.6} />
                      <p className="font-display text-2xl text-ink-100">{n}</p>
                      <p className="font-mono text-[8.5px] tracking-[0.28em] text-ink-500 mt-1">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-span-12 lg:col-span-7">
                <RouterLab />
              </div>
            </div>
          </div>
        </section>

        {/* ————— charter / security ————— */}
        <section id="charter" className="scroll-mt-20 mx-auto max-w-[1400px] px-5 sm:px-8 py-24 sm:py-32">
          <SectionTag num="III" label="THE CHARTER" />
          <div className="grid grid-cols-12 gap-x-8 gap-y-10">
            <div className="col-span-12 lg:col-span-7">
              <h2 className="font-display font-light text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.05] text-ink-100">
                What it <span className="italic">cannot</span> do
                <br />
                is the security model.
              </h2>
              <p className="mt-6 max-w-xl text-[14.5px] leading-[1.85] text-ink-300 font-light">
                Academia is not "encrypted with a privacy policy". It is written in Rust around a capability sandbox
                where network egress is not a permission you can grant — the type simply doesn't exist. The inference
                process runs in a destroyed network namespace. Nothing leaves, because nothing can.
              </p>

              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  ["0", "OPEN SOCKETS"],
                  ["184 MB", "CORE BINARY"],
                  ["AES-256", "AT REST"],
                  ["0", "TELEMETRY"],
                ].map(([n, l], i) => (
                  <motion.div key={l} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className="border-t border-gold-700/50 pt-4">
                    <p className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-light text-gold-300 leading-none">{n}</p>
                    <p className="mt-2 font-mono text-[8.5px] tracking-[0.28em] text-ink-500">{l}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12 space-y-4">
                {[
                  ["Rust core, zero unsafe outside the FFI boundary", "Memory-safety bugs that plague C++ runtimes simply do not compile here."],
                  ["Capability manifest: fs:vault · infer:local · audit:append", "Three grants, each named in one manifest, each auditable in one grep."],
                  ["Tamper-evident audit log", "Every grant, denial and checksum verification is written to an append-only log you can read."],
                  ["Telemetry compiled out", "There is no flag to enable, because the code that would send it was never written."],
                ].map(([t, d]) => (
                  <div key={t} className="flex gap-4 border-l border-white/[0.09] pl-5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-jade/80 shrink-0" />
                    <div>
                      <p className="text-[13.5px] text-ink-100">{t}</p>
                      <p className="mt-1 text-[12.5px] text-ink-400 font-light leading-relaxed">{d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* footprint */}
            <div className="col-span-12 lg:col-span-5 lg:pl-8">
              <div className="lg:sticky lg:top-24 border border-white/[0.08] bg-ink-900/60 p-6">
                <p className="font-mono text-[9px] tracking-[0.32em] text-ink-400">ON-DISK FOOTPRINT</p>
                <p className="mt-4 font-display text-[2.6rem] font-light leading-none text-gold-300">{CORE_BINARY_MB} MB</p>
                <p className="mt-2 text-[12.5px] text-ink-400 font-light">the core, before any weights</p>

                <div className="mt-7 space-y-5">
                  <div>
                    <div className="flex justify-between font-mono text-[10px] mb-2">
                      <span className="text-gold-300">ACADEMIA CORE</span>
                      <span className="text-gold-300">184 MB</span>
                    </div>
                    <div className="h-2 bg-ink-700"><div className="h-full bg-gold-500" style={{ width: "15%" }} /></div>
                  </div>
                  <div>
                    <div className="flex justify-between font-mono text-[10px] mb-2">
                      <span className="text-ink-400">TYPICAL ELECTRON AI APP</span>
                      <span className="text-ink-400">1.2 GB</span>
                    </div>
                    <div className="h-2 bg-ink-700"><div className="h-full bg-ink-500" style={{ width: "100%" }} /></div>
                  </div>
                </div>

                <p className="mt-5 text-[12px] leading-relaxed text-ink-400 font-light">
                  No bundled Chromium — the Rust core renders through the WebView2 that already ships with Windows.
                  Roughly 6.5× smaller than the Electron default. Weight packs are optional downloads, like volumes for
                  the shelves: DeepSeek distill 22.6 GB · Qwen 19.9 GB · Kimi 9.8 GB.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ————— live demo ————— */}
        <section id="demo" className="scroll-mt-20 border-y border-white/[0.07] bg-ink-900/30">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 sm:py-28">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
              <div>
                <SectionTag num="IV" label="THE WORKSTATION" />
                <h2 className="font-display font-light text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.05] text-ink-100">
                  Not a screenshot.
                  <br />
                  <span className="italic">The actual app.</span>
                </h2>
              </div>
              <div className="max-w-md">
                <p className="text-[13.5px] leading-[1.8] text-ink-300 font-light">
                  Everything below is live: power it on, pick a mind, stream a chain-of-thought trace, download weight
                  packs, read the audit log. The same interface ships in the Windows build.
                </p>
                <button
                  onClick={onLaunch}
                  className="mt-5 flex items-center gap-2 font-mono text-[10px] tracking-[0.28em] text-gold-300 hover:text-gold-200 transition-colors"
                >
                  <LibraryBig size={12} /> LAUNCH FULL SCREEN <ArrowRight size={12} />
                </button>
              </div>
            </div>

            <motion.div {...reveal}>
              <DemoFrame onFullscreen={onLaunch} />
            </motion.div>
          </div>
        </section>

        {/* ————— install ————— */}
        <section id="install" className="scroll-mt-20 relative overflow-hidden">
          <img src="images/desk.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#08080a_0%,rgba(8,8,10,0.86)_35%,rgba(8,8,10,0.92)_100%)]" />
          <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 py-24 sm:py-32">
            <SectionTag num="V" label="INSTALLATION" />
            <h2 className="font-display font-light text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.05] text-ink-100 max-w-3xl">
              Put it on your machine
              <span className="italic"> in two commands.</span>
            </h2>

            <div className="mt-14 grid grid-cols-12 gap-x-8 gap-y-12">
              {/* path A */}
              <div className="col-span-12 lg:col-span-6">
                <div className="flex items-center gap-3 mb-5">
                  <Terminal size={15} className="text-gold-400" />
                  <p className="font-mono text-[9.5px] tracking-[0.35em] text-gold-300">PATH A · RUN IT NOW</p>
                </div>
                <h3 className="font-display text-2xl font-light text-ink-100">The one-file build</h3>
                <p className="mt-3 text-[13.5px] leading-[1.8] text-ink-300 font-light max-w-md">
                  Two commands produce a single self-contained page you can double-click, copy to a USB stick, or pin to
                  your taskbar. Roughly 1.5 MB.
                </p>
                <ol className="mt-6 space-y-4">
                  {[
                    ["npm install", "downloads what the project needs (once)"],
                    ["npm run build", "packs everything into dist/"],
                    ["double-click dist/index.html", "Academia opens — fully offline"],
                  ].map(([cmd, note], i) => (
                    <li key={cmd} className="flex gap-4">
                      <span className="font-display italic text-[14px] text-gold-500 w-5 shrink-0">{i + 1}</span>
                      <div className="min-w-0 flex-1">
                        <pre className="font-mono text-[12px] text-jade/90 bg-ink-950 border border-white/[0.08] px-4 py-2.5 overflow-x-auto scroll-thin">{cmd}</pre>
                        <p className="mt-1.5 text-[11.5px] text-ink-400 font-light">{note}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* path B */}
              <div className="col-span-12 lg:col-span-6 lg:pl-8 lg:border-l lg:border-white/[0.07]">
                <div className="flex items-center gap-3 mb-5">
                  <Download size={15} className="text-gold-400" />
                  <p className="font-mono text-[9.5px] tracking-[0.35em] text-gold-300">PATH B · THE REAL .EXE</p>
                </div>
                <h3 className="font-display text-2xl font-light text-ink-100">Windows, start to shortcut</h3>
                <p className="mt-3 text-[13.5px] leading-[1.8] text-ink-300 font-light max-w-md">
                  Install Node.js LTS, Rust and the free MSVC Build Tools once. Then three commands give you{" "}
                  <code className="font-mono text-[12px] text-gold-300">academia.exe</code> and a proper installer —
                  about 10 MB, no dependencies on the target machine.
                </p>
                <ol className="mt-6 space-y-4">
                  {[
                    ["npm install -D @tauri-apps/cli @tauri-apps/api", "adds the Rust app shell"],
                    ["npx tauri init", "answer: dist as the build folder"],
                    ["npx tauri build", "compiles academia.exe + installer"],
                  ].map(([cmd, note], i) => (
                    <li key={cmd} className="flex gap-4">
                      <span className="font-display italic text-[14px] text-gold-500 w-5 shrink-0">{i + 1}</span>
                      <div className="min-w-0 flex-1">
                        <pre className="font-mono text-[11.5px] text-jade/90 bg-ink-950 border border-white/[0.08] px-4 py-2.5 overflow-x-auto scroll-thin">{cmd}</pre>
                        <p className="mt-1.5 text-[11.5px] text-ink-400 font-light">{note}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 border border-white/[0.08] bg-ink-950/60 px-4 py-3 text-[11.5px] leading-relaxed text-ink-400 font-light">
                  The step-by-step version, written for someone who has never opened a terminal, ships with the project
                  as <span className="text-gold-300 font-mono text-[11px]">TAURI-BUILD.md</span> — exact clicks, exact
                  answers to every prompt, and what to do if something breaks.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ————— footer ————— */}
        <footer className="border-t border-white/[0.07] bg-ink-950">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-14">
            <div className="flex flex-wrap items-start justify-between gap-10">
              <div className="max-w-sm">
                <div className="flex items-center gap-3">
                  <Crest size={38} />
                  <div>
                    <p className="font-display text-[22px] tracking-[0.18em] text-ink-100">ACADEMIA</p>
                    <p className="font-mono text-[8.5px] tracking-[0.35em] text-ink-500">PRIVATE AI WORKSTATION</p>
                  </div>
                </div>
                <p className="mt-5 text-[12.5px] leading-relaxed text-ink-400 font-light">
                  Three open-weight minds — DeepSeek-V3/R1, Qwen-2.5-72B-Instruct and Kimi K3 — fused behind one sealed
                  Rust core. Your machine. Your models. Your reading.
                </p>
              </div>

              <div className="flex gap-14">
                <div>
                  <p className="font-mono text-[8.5px] tracking-[0.32em] text-ink-500 mb-3">THE BUILDING</p>
                  <ul className="space-y-2">
                    {NAVLINKS.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} className="text-[12.5px] text-ink-300 hover:text-gold-300 transition-colors">{l.label}</a>
                      </li>
                    ))}
                    <li>
                      <button onClick={onLaunch} className="text-[12.5px] text-ink-300 hover:text-gold-300 transition-colors">
                        Open workstation
                      </button>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[8.5px] tracking-[0.32em] text-ink-500 mb-3">THE SHELVES</p>
                  <ul className="space-y-2">
                    {ENGINES.map((e) => (
                      <li key={e.id} className="text-[12.5px] text-ink-300">{e.name}</li>
                    ))}
                  </ul>
                  <p className="mt-4 font-mono text-[9px] leading-5 tracking-[0.12em] text-ink-500">
                    MIT · APACHE 2.0 · MODIFIED MIT
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-6">
              <p className="font-mono text-[9px] tracking-[0.25em] text-ink-500">© MMXXVI ACADEMIA · THE CHARTER HOLDS</p>
              <p className="font-mono text-[9px] tracking-[0.25em] text-jade/70">0 TELEMETRY · 0 EGRESS · 0 EXCEPTIONS</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
