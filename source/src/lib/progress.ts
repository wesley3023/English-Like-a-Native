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
  /** How often each place was listened to from start to end. */
  rounds: Record<string, number>;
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
  rounds: {},
  lines: 0,
  scene: "",
  voice: "",
  speed: "normal",
  captions: false,
});

const newWord = (): WordRecord => ({ heard: 0, got: 0, kept: 0, read: 0, box: 0, due: 0 });

const isObject = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);
const count = (x: unknown): number => (typeof x === "number" && Number.isFinite(x) && x >= 0 ? x : 0);

function parse(data: unknown): Records | null {
  if (!isObject(data) || data.v !== 1 || !isObject(data.words) || !isObject(data.steps) || !isObject(data.said)) return null;
  const out = empty();
  for (const [id, w] of Object.entries(data.words)) {
    if (!isObject(w)) return null;
    out.words[id] = { heard: count(w.heard), got: count(w.got), kept: count(w.kept), read: count(w.read), box: count(w.box), due: count(w.due) };
  }
  for (const [id, at] of Object.entries(data.steps)) out.steps[id] = count(at);
  for (const [id, n] of Object.entries(data.said)) out.said[id] = count(n);
  if (isObject(data.rounds)) for (const [id, n] of Object.entries(data.rounds)) out.rounds[id] = count(n);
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
    const records = parse(JSON.parse(raw));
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
    if (step === "listen") r.rounds[scene] = (r.rounds[scene] ?? 0) + 1;
  });
};

/** Every second time around, the same place is talked about in other words. */
export const otherWords = (records: Records, scene: string): boolean =>
  (records.rounds[scene] ?? (records.steps[`${scene}:listen`] ? 1 : 0)) % 2 === 1;

// ---------------------------------------------------------------- taking the progress along

const APP = "english-like-a-native";

export const backupText = (): string =>
  JSON.stringify({ app: APP, saved: new Date().toISOString(), records: useProgress.getState().records });

/** Null when the text is something else. */
export function readBackup(text: string): Records | null {
  try {
    const data: unknown = JSON.parse(text);
    return isObject(data) && data.app === APP ? parse(data.records) : null;
  } catch {
    return null;
  }
}

const highest = (mine: Record<string, number>, theirs: Record<string, number>) => {
  for (const [id, n] of Object.entries(theirs)) mine[id] = Math.max(mine[id] ?? 0, n);
};

/** Nothing gets lost: for every word and every step the one that is further along stays. */
export const addBackup = (from: Records) =>
  change((r) => {
    const fresh = !Object.keys(r.words).length && !Object.keys(r.steps).length;
    for (const [id, theirs] of Object.entries(from.words)) {
      const mine = r.words[id];
      if (!mine) {
        r.words[id] = { ...theirs };
        continue;
      }
      const ahead = theirs.box > mine.box || (theirs.box === mine.box && theirs.due > mine.due) ? theirs : mine;
      r.words[id] = {
        heard: Math.max(mine.heard, theirs.heard),
        got: Math.max(mine.got, theirs.got),
        kept: Math.max(mine.kept, theirs.kept),
        read: Math.max(mine.read, theirs.read),
        box: ahead.box,
        due: ahead.due,
      };
    }
    highest(r.steps, from.steps);
    highest(r.said, from.said);
    highest(r.rounds, from.rounds);
    r.lines = Math.max(r.lines, from.lines);
    if (fresh) {
      r.scene = from.scene;
      r.speed = from.speed;
      r.captions = from.captions;
    }
  });

const SPEED: Record<Speed, number> = { slow: 0.8, normal: 1, native: 1.15 };

/** Speech rate for a step, scaled by the learner's own setting. */
export const useRate = (base: number): number => useProgress((s) => base * SPEED[s.records.speed]);

const BREATH: Record<Speed, number> = { slow: 2.8, normal: 1.25, native: 0.9 };

/** How much longer or shorter the silence between two sentences is. */
export const useBreath = (): number => useProgress((s) => BREATH[s.records.speed]);
