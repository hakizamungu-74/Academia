import { useState } from "react";
import { Expand, RotateCcw } from "lucide-react";
import Workspace from "../components/Workspace";

/** The workstation itself, running live inside a desktop-window chrome. */
export default function DemoFrame({ onFullscreen }: { onFullscreen: () => void }) {
  const [runKey, setRunKey] = useState(0);

  return (
    <div className="border border-white/[0.1] bg-ink-900 shadow-[0_40px_120px_rgba(0,0,0,0.75)] overflow-hidden">
      {/* desktop window chrome */}
      <div className="flex items-center gap-3 px-4 py-2.5 hairline-b bg-ink-900 select-none">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a44]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a44]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a44]" />
        </div>
        <p className="mx-auto font-mono text-[9.5px] tracking-[0.28em] text-ink-400">
          ACADEMIA.EXE — PRIVATE AI WORKSTATION
        </p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setRunKey((k) => k + 1)}
            className="flex h-6 w-6 items-center justify-center text-ink-400 hover:text-gold-300 transition-colors"
            aria-label="Restart demo session"
            title="Restart session"
          >
            <RotateCcw size={11} />
          </button>
          <button
            onClick={onFullscreen}
            className="flex h-6 w-6 items-center justify-center text-ink-400 hover:text-gold-300 transition-colors"
            aria-label="Launch full screen"
            title="Launch full screen"
          >
            <Expand size={11} />
          </button>
        </div>
      </div>

      <div className="relative h-[560px] sm:h-[640px] bg-ink-950">
        <Workspace key={runKey} onQuit={() => setRunKey((k) => k + 1)} />
      </div>

      <div className="hairline-t bg-ink-900 px-4 py-2 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[9px] tracking-[0.2em] text-ink-500">
          THE REAL INTERFACE, RUNNING LIVE — NOT A SCREENSHOT
        </p>
        <p className="font-mono text-[9px] tracking-[0.2em] text-jade/80">0 PACKETS LEAVE THIS BROWSER</p>
      </div>
    </div>
  );
}
