import { create } from "zustand";
import type { StepId } from "@/lib/steps";

const KEY = "english-like-a-native:records";
const DAY = 24 * 60 * 60 * 1000;
/** Days until a word comes back, by how often it was remembered. */
const GAPS = [0, 1, 3, 7, 16, 35, 90];

export type Speed = "slow" | "normal" | "native";

export interface WordRecord {
  heard: number;
  /** Understood by ear in a scene. */
  got: number;
  /** Remembered again on a later day. */
  kept: number;
  read: number;
  box: number;
  /** When the word should come back; 0 = not yet scheduled. */
  due: number;
}

export interface Records {
  v: 1;
  words: Record<string, WordRecord>;
  /** "kitchen:listen" -> when it was last finished. */
  steps: Record<string, number>;
  said: Record<string, number>;
  /** English sentences heard so far. */
  lines: number;
  scene: string;
  voice: string;
  speed: Speed;
  captions: boolean;
}

const empty = (): Records => ({
  v: 1,
  words: {},
  steps: {},
  said: {},
  lines: 0,
  scene: "",
  voice: "",
  speed: "normal",
  captions: false,
});

const newWord = (): WordRecord => ({ heard: 0, got: 0, kept: 0, read: 0, box: 0, due: 0 });

const isObject = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);
const count = (x: unknown): number => (typeof x === "number" && Number.isFinite(x) && x >= 0 ? x : 0);

function parse(raw: string): Records | null {
  const data: unknown = JSON.parse(raw);
  if (!isObject(data) || data.v !== 1 || !isObject(data.words) || !isObject(data.steps) || !isObject(data.said)) return null;
  const out = empty();
  for (const [id, w] of Object.entries(data.words)) {
    if (!isObject(w)) return null;
    out.words[id] = { heard: count(w.heard), got: count(w.got), kept: count(w.kept), read: count(w.read), box: count(w.box), due: count(w.due) };
  }
  for (const [id, at] of Object.entries(data.steps)) out.steps[id] = count(at);
  for (const [id, n] of Object.entries(data.said)) out.said[id] = count(n);
  out.lines = count(data.lines);
  if (typeof data.scene === "string") out.scene = data.scene;
  if (typeof data.voice === "string") out.voice = data.voice;
  if (data.speed === "slow" || data.speed === "native") out.speed = data.speed;
  out.captions = data.captions === true;
  return out;
}

type Loaded = { kind: "ok"; records: Records } | { kind: "unreadable" } | { kind: "unavailable" };

function load(): Loaded {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return { kind: "unavailable" };
  }
  if (raw === null) return { kind: "ok", records: empty() };
  try {
    const records = parse(raw);
    return records ? { kind: "ok", records } : { kind: "unreadable" };
  } catch {
    return { kind: "unreadable" };
  }
}

type Change = (draft: Records) => void;
/** Changes not written yet; replayed on top of whatever is saved. */
let unsaved: Change[] = [];

interface ProgressState {
  records: Records;
  problem: "none" | "unsaved" | "unreadable";
  change: (change: Change) => void;
  clear: () => void;
}

export const useProgress = create<ProgressState>((set, get) => {
  const first = load();
  return {
    records: first.kind === "ok" ? first.records : empty(),
    problem: first.kind === "ok" ? "none" : first.kind === "unreadable" ? "unreadable" : "unsaved",
    change: (change) => {
      unsaved.push(change);
      const saved = load();
      if (saved.kind !== "ok") {
        const records = structuredClone(get().records);
        change(records);
        set({ records, problem: saved.kind === "unreadable" ? "unreadable" : "unsaved" });
        return;
      }
      const records = saved.records;
      for (const c of unsaved) c(records);
      try {
        window.localStorage.setItem(KEY, JSON.stringify(records));
        unsaved = [];
        set({ records, problem: "none" });
      } catch {
        set({ records, problem: "unsaved" });
      }
    },
    clear: () => {
      unsaved = [];
      const { voice, speed, captions } = get().records;
      const records = { ...empty(), voice, speed, captions };
      try {
        window.localStorage.setItem(KEY, JSON.stringify(records));
        set({ records, problem: "none" });
      } catch {
        set({ records, problem: "unsaved" });
      }
    },
  };
});

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY && e.key !== null) return;
    const saved = load();
    if (saved.kind !== "ok") return;
    for (const c of unsaved) c(saved.records);
    useProgress.setState({ records: saved.records });
  });
}

// ---------------------------------------------------------------- what the lessons record

const change = (c: Change) => useProgress.getState().change(c);
const word = (r: Records, id: string): WordRecord => (r.words[id] ??= newWord());

export const countLine = () =>
  change((r) => {
    r.lines += 1;
  });

export const markHeard = (id: string) =>
  change((r) => {
    word(r, id).heard += 1;
  });

export const markGot = (id: string) => {
  const now = Date.now();
  change((r) => {
    const w = word(r, id);
    w.got += 1;
    if (!w.due) {
      w.box = 1;
      w.due = now + DAY;
    }
  });
};

export const markKept = (id: string, easily: boolean) => {
  const now = Date.now();
  change((r) => {
    const w = word(r, id);
    if (easily) {
      w.kept += 1;
      w.box = Math.min(w.box + 1, GAPS.length - 1);
      w.due = now + GAPS[w.box] * DAY;
    } else {
      w.box = 1;
      w.due = now + DAY;
    }
  });
};

export const markRead = (id: string) =>
  change((r) => {
    word(r, id).read += 1;
  });

export const markSaid = (id: string) =>
  change((r) => {
    r.said[id] = (r.said[id] ?? 0) + 1;
  });

export const markStep = (scene: string, step: StepId) => {
  const now = Date.now();
  change((r) => {
    r.steps[`${scene}:${step}`] = now;
  });
};

const SPEED: Record<Speed, number> = { slow: 0.8, normal: 1, native: 1.15 };

/** Speech rate for a step, scaled by the learner's own setting. */
export const useRate = (base: number): number => useProgress((s) => base * SPEED[s.records.speed]);
