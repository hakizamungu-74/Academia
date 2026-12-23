import { createElement, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Brain, Paperclip, Sparkles, User } from "lucide-react";
import { ALL_ENGINES, ENGINES, type EngineDef, type EngineId } from "../data/models";
import { respond, type EngineReply } from "../lib/responders";

/* ————————————————— markdown-lite renderer ————————————————— */

function inlineFormat(text: string, keyBase: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*)|(`[^`]+`)|(\*[^*]+\*)/g;
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = regex.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("**")) out.push(<strong key={`${keyBase}${k++}`}>{tok.slice(2, -2)}</strong>);
    else if (tok.startsWith("`")) out.push(<code key={`${keyBase}${k++}`} className="inline">{tok.slice(1, -1)}</code>);
    else out.push(<em key={`${keyBase}${k++}`}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function renderMarkdown(md: string): React.ReactNode {
  const blocks: React.ReactNode[] = [];
  const segments = md.split(/```/);
  segments.forEach((seg, si) => {
    if (si % 2 === 1) {
      const nl = seg.indexOf("\n");
      const lang = nl > -1 ? seg.slice(0, nl).trim() : "";
      const code = nl > -1 ? seg.slice(nl + 1) : seg;
      blocks.push(
        <div key={`code${si}`} className="relative group/code">
          {lang && (
            <span className="absolute -top-2 left-3 font-mono text-[9px] tracking-[0.2em] uppercase bg-ink-950 px-2 text-ink-400 border hairline rounded">
              {lang}
            </span>
          )}
          <pre className="scroll-thin">{code.replace(/^\n+|\n+$/g, "")}</pre>
        </div>
      );
      return;
    }
    const lines = seg.split("\n");
    let i = 0;
    let key = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      if (line.startsWith("### ")) {
        blocks.push(<h3 key={`h${si}-${key++}`}>{inlineFormat(line.slice(4), `h${si}${key}`)}</h3>);
        i++;
      } else if (line.startsWith("---")) {
        blocks.push(<hr key={`hr${si}-${key++}`} />);
        i++;
      } else if (/^- /.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^- /.test(lines[i])) { items.push(lines[i].slice(2)); i++; }
        blocks.push(
          <ul key={`ul${si}-${key++}`}>
            {items.map((it, j) => <li key={j}>{inlineFormat(it, `li${si}${key}${j}`)}</li>)}
          </ul>
        );
      } else if (/^\d+\. /.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^\d+\. /.test(lines[i])) { items.push(lines[i].replace(/^\d+\. /, "")); i++; }
        blocks.push(
          <ol key={`ol${si}-${key++}`}>
            {items.map((it, j) => <li key={j}>{inlineFormat(it, `li${si}${key}${j}`)}</li>)}
          </ol>
        );
      } else {
        const para: string[] = [line];
        while (i + 1 < lines.length && lines[i + 1].trim() && !/^(### |---|- |\d+\. )/.test(lines[i + 1])) {
          para.push(lines[i + 1]);
          i++;
        }
        i++;
        blocks.push(<p key={`p${si}-${key++}`}>{inlineFormat(para.join(" "), `p${si}${key}`)}</p>);
      }
    }
  });
  return <>{blocks}</>;
}

/* ————————————————— types & helpers ————————————————— */

interface Msg {
  id: number;
  role: "user" | "ai";
  engine?: EngineDef;
  reply?: EngineReply;
  shown: number; // chars of content revealed
  thinkShown: number; // thinking lines revealed
  streaming: boolean;
  time: string;
  promptPreview?: string;
}

const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const engineById = (id: EngineId) => ALL_ENGINES.find((e) => e.id === id)!;

/* ————————————————— component ————————————————— */

export default function Chat() {
  const [engine, setEngine] = useState<EngineId>("auto");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const idRef = useRef(1);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);

  const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const update = (id: number, patch: Partial<Msg>) =>
    setMessages((ms) => ms.map((m) => (m.id === id ? { ...m, ...patch } : m)));

  const send = (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text) return;
    setInput("");
    if (taRef.current) taRef.current.style.height = "auto";

    const uid = idRef.current++;
    const reply = respond(engine, text);
    const eng = engineById(reply.engine);
    const aid = idRef.current++;

    setMessages((ms) => [
      ...ms,
      { id: uid, role: "user", shown: text.length, thinkShown: 0, streaming: false, time: now(), promptPreview: text },
      { id: aid, role: "ai", engine: eng, reply, shown: 0, thinkShown: 0, streaming: true, time: now(), promptPreview: text },
    ]);

    // chain-of-thought reveal, then content stream
    const thinkLines = reply.thinking ?? [];
    const startStreaming = () => {
      const full = reply.content;
      let pos = 0;
      const step = () => {
        pos += 5 + Math.floor(Math.random() * 13);
        if (pos >= full.length) {
          update(aid, { shown: full.length, streaming: false });
        } else {
          update(aid, { shown: pos });
          later(step, 16 + Math.random() * 26);
        }
      };
      later(step, 260);
    };

    later(() => {
      if (thinkLines.length === 0) { startStreaming(); return; }
      thinkLines.forEach((_, i) => {
        later(() => {
          update(aid, { thinkShown: i + 1 });
          if (i === thinkLines.length - 1) later(startStreaming, 500);
        }, i * 640);
      });
    }, 420);
  };

  const active = engineById(engine);
  const suggestions = useMemo(() => {
    if (engine === "auto") return ENGINES.map((e) => ({ e, p: e.prompts[Math.floor(Math.random() * e.prompts.length)] }));
    return active.prompts.map((p) => ({ e: active, p }));
  }, [engine, active]);

  const sessionTokens = useMemo(
    () =>
      messages.reduce((acc, m) => {
        const t = m.role === "user" ? (m.promptPreview?.length ?? 0) : (m.reply?.content.length ?? 0);
        return acc + Math.round(t / 4);
      }, 0),
    [messages]
  );

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* engine selector */}
      <div className="px-6 pt-5 pb-4 hairline-b shrink-0">
        <div className="flex items-center justify-between mb-3">
          <p className="font-mono text-[10px] tracking-[0.35em] text-ink-400">THE SEMINAR FLOOR</p>
          <p className="font-mono text-[10px] tracking-[0.2em] text-ink-400">
            SESSION <span className="text-gold-400">{sessionTokens.toLocaleString()}</span> TOK · ALL LOCAL
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {ALL_ENGINES.map((e) => {
            const on = engine === e.id;
            return (
              <button
                key={e.id}
                onClick={() => setEngine(e.id)}
                className={`group relative flex items-center gap-2.5 border px-3 py-2 text-left transition-all active:scale-[0.98] ${
                  on ? "border-gold-500/70 bg-gold-500/[0.07]" : "border-white/[0.07] bg-ink-850 hover:border-white/[0.18]"
                }`}
              >
                <e.icon size={15} style={{ color: e.color }} strokeWidth={1.6} className="shrink-0" />
                <div className="min-w-0">
                  <p className={`font-mono text-[10.5px] tracking-wide truncate ${on ? "text-ink-100" : "text-ink-300"}`}>{e.name}</p>
                  <p className="text-[9.5px] text-ink-400 truncate tracking-wide">{e.codename}</p>
                </div>
                <span
                  className={`absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full transition-all ${
                    on ? "bg-jade animate-pulse-dot" : "bg-ink-600"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* messages */}
      <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto scroll-thin px-6 py-6">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <active.icon size={30} style={{ color: active.color }} strokeWidth={1.2} className="mx-auto mb-4 opacity-70" />
              <h2 className="font-display text-2xl md:text-3xl text-ink-100 font-light italic">“{active.motto}”</h2>
              <p className="mt-3 text-[13px] text-ink-300 font-light leading-relaxed max-w-md mx-auto">{active.description}</p>
            </motion.div>
            <div className="mt-8 grid gap-2 w-full">
              {suggestions.map(({ e, p }) => (
                <button
                  key={p}
                  onClick={() => send(p)}
                  className="group flex items-center gap-3 border border-white/[0.07] bg-ink-900/60 px-4 py-3 text-left hover:border-gold-600/50 hover:bg-gold-500/[0.04] transition-all active:scale-[0.99]"
                >
                  <Sparkles size={13} style={{ color: e.color }} className="shrink-0 opacity-60 group-hover:opacity-100" />
                  <span className="text-[13px] text-ink-300 group-hover:text-ink-100 transition-colors">{p}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-7 pb-4">
            <AnimatePresence initial={false}>
              {messages.map((m) =>
                m.role === "user" ? (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-end"
                  >
                    <div className="max-w-[80%] border border-white/[0.09] bg-ink-800 px-4 py-3">
                      <div className="flex items-center gap-2 mb-1.5 justify-end">
                        <span className="font-mono text-[9px] tracking-[0.25em] text-ink-400">YOU · {m.time}</span>
                        <User size={11} className="text-ink-400" />
                      </div>
                      <p className="text-[13.5px] leading-relaxed text-ink-100">{m.promptPreview}</p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border-l-2 pl-5 py-1"
                    style={{ borderColor: m.engine!.color }}
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
                      {createElement(m.engine!.icon, { size: 13, style: { color: m.engine!.color } })}
                      <span className="font-mono text-[10px] tracking-[0.25em]" style={{ color: m.engine!.color }}>
                        {m.engine!.name.toUpperCase()}
                      </span>
                      {m.reply?.routed && (
                        <span className="font-mono text-[9px] tracking-[0.12em] text-ink-400 border border-white/[0.08] px-2 py-0.5">
                          {m.reply.routeNote}
                        </span>
                      )}
                      <span className="font-mono text-[9px] text-ink-500 ml-auto">
                        {m.time} · {Math.round((m.reply?.content.length ?? 0) / 4)} tok · {m.engine!.tokSec}
                      </span>
                    </div>

                    {/* chain of thought */}
                    {(m.reply?.thinking?.length ?? 0) > 0 && (
                      <div className="mb-4 border border-dashed border-white/[0.1] bg-ink-900/50 px-4 py-3">
                        <p className="flex items-center gap-2 font-mono text-[9px] tracking-[0.3em] text-deepseek/80 mb-2">
                          <Brain size={11} /> CHAIN OF THOUGHT · R1 TRACE
                        </p>
                        {m.reply!.thinking!.slice(0, m.thinkShown).map((t, i) => (
                          <motion.p key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-mono text-[11px] italic text-ink-400 leading-6">
                            › {t}
                          </motion.p>
                        ))}
                        {m.thinkShown < m.reply!.thinking!.length && <span className="stream-caret font-mono text-[11px] text-transparent">·</span>}
                      </div>
                    )}

                    <div className={`prose-academia text-[13.5px] text-ink-200 font-light ${m.streaming ? "stream-caret" : ""}`}>
                      {renderMarkdown(m.reply!.content.slice(0, m.shown))}
                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* composer */}
      <div className="shrink-0 px-6 pb-5 pt-2">
        <div className="max-w-3xl mx-auto">
          <div className="border border-white/[0.09] bg-ink-850 focus-within:border-gold-600/60 transition-colors">
            <div className="flex items-end gap-2 px-4 pt-3 pb-2">
              <Paperclip size={15} className="text-ink-400 mb-2 hover:text-gold-400 transition-colors cursor-pointer" />
              <textarea
                ref={taRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  e.target.style.height = "auto";
                  e.target.style.height = Math.min(e.target.scrollHeight, 128) + "px";
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
                }}
                rows={1}
                placeholder={
                  engine === "auto"
                    ? "Ask anything — the router will seat the right mind…"
                    : `Ask ${active.name} · ${active.role.toLowerCase()}…`
                }
                className="flex-1 resize-none bg-transparent text-[13.5px] text-ink-100 placeholder:text-ink-500 focus:outline-none leading-relaxed scroll-thin"
              />
              <button
                onClick={() => send()}
                disabled={!input.trim()}
                className="mb-0.5 flex h-8 w-8 items-center justify-center bg-gold-500 text-ink-950 transition-all hover:bg-gold-400 active:scale-90 disabled:opacity-25 disabled:cursor-not-allowed"
                aria-label="Send"
              >
                <ArrowUp size={15} strokeWidth={2.4} />
              </button>
            </div>
            <div className="hairline-t flex items-center justify-between px-4 py-1.5">
              <span className="font-mono text-[9px] tracking-[0.2em] text-ink-500">
                ENTER ↵ SEND · SHIFT+ENTER NEWLINE
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-ink-500">
                ~{Math.round(input.length / 4)} TOK · <span className="text-jade">0 PACKETS LEAVE THIS MACHINE</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
