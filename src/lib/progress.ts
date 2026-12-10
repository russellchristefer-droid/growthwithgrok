import { create } from "zustand";

const KEY = "brief-progress-v1";

export const ranks = [
  { name: "Seed", at: 0 },
  { name: "Sprout", at: 10 },
  { name: "Sapling", at: 45 },
  { name: "Stand", at: 90 },
  { name: "Canopy", at: 150 },
];

export function rankAt(points: number) {
  let current = ranks[0];
  for (const rank of ranks) {
    if (points >= rank.at) current = rank;
  }
  const next = ranks.find((rank) => rank.at > points) ?? null;
  return { current, next };
}

type Saved = {
  done: string[];
  points: number;
  streak: number;
  best: number;
  builderBest: number;
  playBest: number;
};

type ProgressState = Saved & {
  hydrated: boolean;
  hydrate: () => void;
  clearCheck: (id: string) => void;
  miss: () => void;
  recordBest: (kind: "builder" | "play", score: number) => number;
  reset: () => void;
};

const empty: Saved = { done: [], points: 0, streak: 0, best: 0, builderBest: 0, playBest: 0 };

function num(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

function read(): Saved {
  if (typeof window === "undefined") return empty;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<Saved>;
    const done = Array.isArray(parsed.done) ? parsed.done.filter((x) => typeof x === "string") : [];
    return {
      done,
      points: num(parsed.points),
      streak: num(parsed.streak),
      best: num(parsed.best),
      builderBest: num(parsed.builderBest),
      playBest: num(parsed.playBest),
    };
  } catch {
    return empty;
  }
}

function write(saved: Saved) {
  localStorage.setItem(KEY, JSON.stringify(saved));
}

export const useProgress = create<ProgressState>((set, get) => ({
  ...empty,
  hydrated: false,
  hydrate: () => set({ ...read(), hydrated: true }),
  clearCheck: (id) => {
    const state = get();
    if (state.done.includes(id)) return;
    const streak = state.streak + 1;
    const bonus = streak >= 3 ? 2 : 0;
    const saved: Saved = {
      ...state,
      done: [...state.done, id],
      points: state.points + 10 + bonus,
      streak,
      best: Math.max(state.best, streak),
    };
    write(saved);
    set(saved);
  },
  miss: () => {
    if (get().streak === 0) return;
    const saved: Saved = { ...get(), streak: 0 };
    write(saved);
    set(saved);
  },
  recordBest: (kind, score) => {
    const state = get();
    const key = kind === "builder" ? "builderBest" : "playBest";
    const previous = state[key];
    if (score <= previous) return 0;
    const each = kind === "builder" ? 4 : 8;
    const gain = (score - previous) * each;
    const saved: Saved = { ...state, [key]: score, points: state.points + gain };
    write(saved);
    set(saved);
    return gain;
  },
  reset: () => {
    write(empty);
    set({ ...empty });
  },
}));
