import type { LucideIcon } from "lucide-react";
import { FlaskConical, SquareTerminal, BookOpenText, Network } from "lucide-react";

export type EngineId = "auto" | "deepseek" | "qwen" | "kimi";

export interface EngineDef {
  id: EngineId;
  short: string;
  name: string;
  codename: string;
  role: string;
  params: string;
  context: string;
  quant: string;
  diskGB: number;
  license: string;
  color: string; // hex
  icon: LucideIcon;
  motto: string;
  description: string;
  capabilities: string[];
  prompts: string[];
  tokSec: string;
}

export type RealEngineId = Exclude<EngineId, "auto">;

export const ENGINES: (EngineDef & { id: RealEngineId })[] = [
  {
    id: "deepseek",
    short: "DS-R1",
    name: "DeepSeek-V3 / R1",
    codename: "RESEARCH DISTILL",
    role: "Scientific Research",
    params: "32B dense · R1-trace",
    context: "128K ctx",
    quant: "Q5_K_M",
    diskGB: 22.6,
    license: "MIT",
    color: "#8ab4f8",
    icon: FlaskConical,
    motto: "Reason first. Cite always.",
    description:
      "The chairs of the faculty. A reasoning-first distill of DeepSeek R1, trained to expose its chain of thought before committing to a claim — hypothesis, mechanism, evidence, uncertainty.",
    capabilities: ["Chain-of-thought proofs", "Literature triage", "Statistical critique", "Hypothesis design"],
    prompts: [
      "Derive why CRISPR-Cas9 off-target effects cluster at PAM-proximal mismatches",
      "Is the evidence for dark matter compatible with modified gravity?",
      "Design an experiment to test microplastic neurotoxicity in vitro",
    ],
    tokSec: "38 tok/s",
  },
  {
    id: "qwen",
    short: "QW-2.5",
    name: "Qwen-2.5-72B-Instruct",
    codename: "OFFICE & CODE",
    role: "Daily Office Tasks & Coding",
    params: "32B dense · instruct",
    context: "128K ctx",
    quant: "Q4_K_M",
    diskGB: 19.9,
    license: "Apache 2.0",
    color: "#9be3b0",
    icon: SquareTerminal,
    motto: "Ship it. Documented.",
    description:
      "The registrar of the institution. Drafts, refactors, tabulates and answers in the language of work — emails, spreadsheets, production code with tests attached.",
    capabilities: ["Full-stack code gen", "Document drafting", "Data wrangling", "Refactor & review"],
    prompts: [
      "Write a Rust struct for a sandboxed model vault with capability tokens",
      "Draft a polite email declining a meeting, offering an async memo instead",
      "SQL: top 5 customers by 90-day revenue with a running total",
    ],
    tokSec: "44 tok/s",
  },
  {
    id: "kimi",
    short: "KM-K3",
    name: "Kimi K3",
    codename: "LONG-CONTEXT SCHOLAR",
    role: "Massive Reading / Lessons",
    params: "16B MoE · longrope",
    context: "256K ctx",
    quant: "Q4_K_M",
    diskGB: 9.8,
    license: "Modified MIT",
    color: "#e8a87f",
    icon: BookOpenText,
    motto: "Read everything. Miss nothing.",
    description:
      "The librarian. Quarter-million-token memory for entire books, syllabi and case files — distilled into chapter maps, marginalia and lessons paced to how you learn.",
    capabilities: ["Whole-book ingestion", "Chapter cartography", "Spaced lessons", "Citation mapping"],
    prompts: [
      "Build me a 7-day reading plan for Being and Time",
      "Summarize a 400-page thesis as one page of marginalia",
      "Teach me Bayes' theorem like a seminar, in 4 short lessons",
    ],
    tokSec: "61 tok/s",
  },
];

export const AUTO_ENGINE: EngineDef = {
  id: "auto",
  short: "AUTO",
  name: "Academia Router",
  codename: "FUSION CORE",
  role: "Routes to the right mind",
  params: "3 engines · heuristic",
  context: "adaptive",
  quant: "—",
  diskGB: 0,
  license: "GPL-3.0",
  color: "#c9a96b",
  icon: Network,
  motto: "One question. The right faculty.",
  description:
    "The fusion layer. A local router that scores every prompt 42 ways and dispatches it to the engine that will answer it best — research, office work, or deep reading.",
  capabilities: ["Intent scoring", "Engine dispatch", "Hand-off memory"],
  prompts: [],
  tokSec: "—",
};

export const ALL_ENGINES = [AUTO_ENGINE, ...ENGINES];

export const CORE_BINARY_MB = 184;
export const VAULT_TOTAL_GB = 120;

export const BOOT_LINES = [
  "Mounting Academia core — 184 MB …",
  "Verifying Tauri sandbox manifest …",
  "Sealing network namespace [0 sockets]",
  "Loading router heuristics …",
  "Attaching engine vault /vault …",
  "Checking weight-pack checksums …",
  "Spinning local inference runtime …",
  "Granting capabilities: fs:vault, infer:local",
  "Workspace ready.",
];
