import { ENGINES, type EngineId } from "../data/models";

export type PackStatus = "idle" | "downloading" | "paused" | "verifying" | "ready";

export interface PackState {
  status: PackStatus;
  pct: number;
}

export type Packs = Record<Exclude<EngineId, "auto">, PackState>;

export const initialPacks = (): Packs =>
  Object.fromEntries(ENGINES.map((e) => [e.id, { status: "idle", pct: 0 }])) as Packs;

export interface PackActions {
  download: (id: Exclude<EngineId, "auto">) => void;
  pause: (id: Exclude<EngineId, "auto">) => void;
  resume: (id: Exclude<EngineId, "auto">) => void;
  downloadAll: () => void;
  purge: () => void;
}

export interface Toast {
  id: number;
  msg: string;
  tone: "gold" | "jade";
}
