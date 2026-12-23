# Academia — ship it to your PC

## Path A — 60 seconds (web build, no install)
```bash
npm install
npm run build
```
Then double-click **`dist/index.html`** — it runs fully offline (single-file build).
Pin it, copy it, put it on a USB stick. It's ~1.5 MB.

## Path B — the real `academia.exe` (Tauri + Rust, ~15 min once, then ~2 min)

### 1 · One-time prerequisites (Windows)
- Node.js LTS — https://nodejs.org
- Rust — https://rustup.rs (`rustup-init.exe`, accept defaults)
- Microsoft C++ Build Tools — https://visualstudio.microsoft.com/visual-cpp-build-tools/
  (install "Desktop development with C++")
- WebView2 — already present on Windows 10/11

### 2 · Add Tauri to this project
```bash
npm install -D @tauri-apps/cli @tauri-apps/api
npm run build                      # produces dist/
npx tauri init                     # answer the prompts:
#   app name:        Academia
#   window title:    Academia — Private AI Workstation
#   frontend dist:   ../dist
#   dev url:         http://localhost:5173
#   beforeDev:       npm run dev
#   beforeBuild:     npm run build
```

### 3 · Frameless window (our custom title bar takes over)
In `src-tauri/tauri.conf.json`, under `app.windows[0]`:
```json
{
  "title": "Academia — Private AI Workstation",
  "width": 1440,
  "height": 900,
  "minWidth": 1080,
  "minHeight": 700,
  "decorations": false,
  "resizable": true
}
```
The title bar in the UI already carries `data-tauri-drag-region`, so it drags
the window natively; the minimize / maximize / close buttons are wired in the UI.

### 4 · Icon
```bash
npx tauri icon path/to/academia-crest.png
```

### 5 · Build the .exe
```bash
npx tauri build
```
Output:
- `src-tauri/target/release/academia.exe` — portable single binary (~8–12 MB)
- `src-tauri/target/release/bundle/nsis/Academia_1.0.0_x64-setup.exe` — installer

Both are yours to copy to any Windows machine. No Chromium inside — Tauri uses the
OS WebView2, which is why the core stays tiny.

---

## About size & the weight packs
| Piece | Size |
|---|---|
| Web build (`dist/`) | ~1.5 MB |
| Native `academia.exe` core | ~8–12 MB |
| Engine weight packs (optional, on demand) | DeepSeek distill 22.6 GB · Qwen 19.9 GB · Kimi 9.8 GB |

Note: the chat in this build speaks through a **simulated local engine** (the full
front-end, router and streaming UX are real). To wire genuine inference, run
quantized distills through a llama.cpp/Ollama sidecar and point the UI's
`src/lib/responders.ts` at `http://localhost:11434`. Full 671B-scale models do not
fit on consumer hardware — the distills are the honest desktop path.
