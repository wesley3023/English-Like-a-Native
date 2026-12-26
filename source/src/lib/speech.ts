import { create } from "zustand";

export type Speaker = "main" | "mia" | "ben" | "rosa" | "lee";

export interface Line {
  text: string;
  who: Speaker;
  rate: number;
}

interface VoiceState {
  /** English voices on this device, best first. */
  voices: SpeechSynthesisVoice[];
  /** voiceURI picked in the settings, "" = choose for me. */
  preferred: string;
  /** No sound could be made: lines are shown as text instead. */
  silent: boolean;
  speaking: boolean;
  /** The last line said. */
  line: Line | null;
  /** Character position being said right now, -1 when quiet. */
  at: number;
}

export const useVoice = create<VoiceState>(() => ({
  voices: [],
  preferred: "",
  silent: false,
  speaking: false,
  line: null,
  at: -1,
}));

export const stopError = () => new DOMException("stopped", "AbortError");
export const isStop = (e: unknown): boolean => e instanceof DOMException && e.name === "AbortError";

const synth: SpeechSynthesis | null =
  typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;

// ---------------------------------------------------------------- voices

/** What the device calls a voice, plus its identifier: on a phone set to Chinese the name itself may be translated. */
const label = (v: SpeechSynthesisVoice) => `${v.name} ${v.voiceURI}`;

const NOVELTY =
  /albert|bad ?news|bahh|bells|boing|bubbles|cellos|good ?news|jester|hysterical|\borgan\b|superstar|princess|trinoids|whisper|wobble|deranged|zarvox|\bfred\b|junior|kathy|ralph|eloquence|eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|espeak/i;
const FEMALE =
  /female|aria|jenny|ava\b|emma|michelle|samantha|allison|susan|zira|karen|moira|tessa|victoria|joanna|salli|libby|sonia|maisie|natasha|clara|catherine|hazel|serena|nicky|joelle|noelle|zoe|martha|matilda|stephanie|fiona|\bkate\b|google us english/i;
/** Asked only after FEMALE, so "male" here never means "female". */
const MALE =
  /male|guy\b|andrew|brian|christopher|eric|roger|steffan|davis|tony|david|\bmark\b|\balex\b|daniel|aaron|evan|nathan|\btom\b|james|george|ryan|thomas|william|liam|arthur|gordon|oliver|jamie|rishi/i;

function quality(v: SpeechSynthesisVoice): number {
  const name = label(v);
  let score = 0;
  if (/natural|neural/i.test(name)) score += 60;
  if (/premium/i.test(name)) score += 55;
  if (/enhanced/i.test(name)) score += 45;
  if (/google/i.test(name)) score += 30;
  if (/aria|jenny|ava\b|emma|samantha/i.test(name)) score += 12;
  if (/en[-_]US/i.test(v.lang)) score += 8;
  else if (/en[-_]GB/i.test(v.lang)) score += 5;
  else if (/en[-_](CA|AU)/i.test(v.lang)) score += 3;
  return score;
}

const PLACES: Record<string, string> = {
  US: "美國",
  GB: "英國",
  AU: "澳洲",
  CA: "加拿大",
  IE: "愛爾蘭",
  NZ: "紐西蘭",
  ZA: "南非",
  IN: "印度",
  SG: "新加坡",
  HK: "香港",
  PH: "菲律賓",
};

/** The name for the list in the settings, with the accent: "Samantha（美國）". */
export function voiceName(v: SpeechSynthesisVoice): string {
  const place = PLACES[v.lang.split(/[-_]/)[1]?.toUpperCase() ?? ""];
  if (!place || /google/i.test(v.name)) return v.name;
  const short = v.name
    .replace(/^Microsoft\s+/i, "")
    .replace(/\s+-\s+English.*$/i, "")
    .replace(/\s+Online\b/i, "")
    .replace(/\s*\(Natural\)/i, "")
    .replace(/([a-z])Multilingual$/, "$1 Multilingual");
  // "Ava (Premium)", or the same in the language of the device.
  if (/premium|enhanced/i.test(label(v))) return `${short.replace(/\s*[(（][^()（）]*[)）]$/, "")}（${place}，高品質）`;
  return `${short}（${place}）`;
}

function refreshVoices() {
  if (!synth) return;
  const voices = synth
    .getVoices()
    .filter((v) => /^en([-_]|$)/i.test(v.lang) && !NOVELTY.test(label(v)))
    .sort((a, b) => quality(b) - quality(a));
  useVoice.setState({ voices });
}

if (synth) {
  refreshVoices();
  synth.addEventListener?.("voiceschanged", refreshVoices);
  // Phones only allow speech that starts inside a tap; an empty line on the first one opens the door.
  window.addEventListener(
    "click",
    () => {
      const hush = new SpeechSynthesisUtterance("");
      hush.volume = 0;
      synth.speak(hush);
    },
    { once: true, capture: true },
  );
}

const isFemale = (v: SpeechSynthesisVoice) => FEMALE.test(label(v));
const isMale = (v: SpeechSynthesisVoice) => !isFemale(v) && MALE.test(label(v));

/** Some voices are made on a server. Without the internet only the ones on the device can speak. */
let onDeviceOnly = false;

function usableVoices(): SpeechSynthesisVoice[] {
  if (!useVoice.getState().voices.length) refreshVoices();
  const { voices } = useVoice.getState();
  if (!onDeviceOnly && navigator.onLine !== false) return voices;
  const local = voices.filter((v) => v.localService);
  return local.length ? local : voices;
}

/** True when there is another set of voices worth trying. */
function fallBackToDevice(): boolean {
  if (onDeviceOnly) return false;
  const { voices } = useVoice.getState();
  onDeviceOnly = voices.some((v) => v.localService) && voices.some((v) => !v.localService);
  return onDeviceOnly;
}

if (typeof window !== "undefined")
  window.addEventListener("online", () => {
    onDeviceOnly = false;
  });

function castFor(who: Speaker): { voice?: SpeechSynthesisVoice; pitch: number } {
  const voices = usableVoices();
  const { preferred } = useVoice.getState();
  const main = voices.find((v) => v.voiceURI === preferred) ?? voices.find(isFemale) ?? voices[0];
  if (who === "main") return { voice: main, pitch: 1 };
  if (who === "ben" || who === "lee") {
    const men = voices.filter(isMale);
    if (!men.length) return { voice: main, pitch: who === "ben" ? 0.72 : 0.6 };
    // The doctor is the older one.
    if (who === "lee") return men[1] ? { voice: men[1], pitch: 0.95 } : { voice: men[0], pitch: 0.82 };
    return { voice: men[0], pitch: 1 };
  }
  const other = voices.filter((v) => isFemale(v) && v !== main);
  if (who === "mia") return other[0] ? { voice: other[0], pitch: 1.08 } : { voice: main, pitch: 1.18 };
  const rosa = other[1] ?? other[0];
  return rosa ? { voice: rosa, pitch: 0.96 } : { voice: main, pitch: 0.88 };
}

// ---------------------------------------------------------------- speaking

let token = 0;
let lastCancel = -1000;
// Browsers may drop the "end" event of an utterance nobody holds on to.
let held: SpeechSynthesisUtterance | null = null;

function cancelSynth() {
  if (synth && (synth.speaking || synth.pending)) {
    synth.cancel();
    lastCancel = performance.now();
  }
}

export function stopSpeaking() {
  token += 1;
  cancelSynth();
  useVoice.setState({ speaking: false, at: -1 });
}

export function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(stopError());
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      reject(stopError());
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

/** Where each word starts, for following along. */
export function wordSpans(text: string): { start: number; end: number }[] {
  return [...text.matchAll(/\S+/g)].map((m) => ({ start: m.index, end: m.index + m[0].length }));
}

const estimate = (text: string, rate: number) => Math.max(700, (text.length * 68) / rate);

function trackByTime(text: string, rate: number): () => void {
  const spans = wordSpans(text);
  const total = estimate(text, rate);
  const began = performance.now();
  const timer = setInterval(() => {
    const at = ((performance.now() - began) / total) * text.length;
    const span = [...spans].reverse().find((s) => s.start <= at) ?? spans[0];
    if (span) useVoice.setState({ at: span.start });
  }, 90);
  return () => clearInterval(timer);
}

async function showSilently(text: string, rate: number, signal?: AbortSignal) {
  const stop = trackByTime(text, rate);
  try {
    await wait(estimate(text, rate) + 500, signal);
  } finally {
    stop();
  }
}

/** Resolves true when the line was really heard. */
function utter(text: string, who: Speaker, rate: number, signal?: AbortSignal): Promise<boolean> {
  return new Promise((resolve, reject) => {
    if (!synth) {
      resolve(false);
      return;
    }
    const { voice, pitch } = castFor(who);
    const u = new SpeechSynthesisUtterance(text);
    held = u;
    if (voice) u.voice = voice;
    u.lang = voice?.lang.replace("_", "-") ?? "en-US";
    u.pitch = pitch;
    u.rate = rate;

    let started = false;
    let settled = false;
    let stopGuess: (() => void) | null = null;
    const finish = (heard: boolean, error?: DOMException) => {
      if (settled) return;
      settled = true;
      clearTimeout(startTimer);
      clearTimeout(endTimer);
      stopGuess?.();
      signal?.removeEventListener("abort", onAbort);
      if (held === u) held = null;
      if (error) reject(error);
      else resolve(heard);
    };
    const onAbort = () => {
      cancelSynth();
      finish(true, stopError());
    };
    const startTimer = setTimeout(() => {
      if (!started) {
        cancelSynth();
        finish(false);
      }
    }, 4500);
    const endTimer = setTimeout(() => {
      cancelSynth();
      finish(started);
    }, estimate(text, rate) * 2.5 + 9000);

    signal?.addEventListener("abort", onAbort, { once: true });
    u.onstart = () => {
      started = true;
      clearTimeout(startTimer);
      stopGuess = trackByTime(text, rate);
    };
    u.onboundary = (e) => {
      if (e.name && e.name !== "word") return;
      stopGuess?.();
      stopGuess = null;
      useVoice.setState({ at: e.charIndex });
    };
    u.onend = () => finish(true);
    u.onerror = (e) => {
      const interrupted = e.error === "interrupted" || e.error === "canceled";
      finish(started || interrupted);
    };
    synth.speak(u);
  });
}

/** Say one line. Rejects with an AbortError when `signal` stops it. */
export async function speak(
  text: string,
  { who = "main", rate = 0.9, signal }: { who?: Speaker; rate?: number; signal?: AbortSignal } = {},
): Promise<void> {
  if (signal?.aborted) throw stopError();
  token += 1;
  const mine = token;
  cancelSynth();
  useVoice.setState({ line: { text, who, rate }, speaking: true, at: -1 });
  try {
    // Some browsers swallow a line that follows a cancel too closely.
    const gap = 90 - (performance.now() - lastCancel);
    if (gap > 0) await wait(gap, signal);
    if (mine !== token) return;
    if (!synth || useVoice.getState().silent) {
      await showSilently(text, rate, signal);
      return;
    }
    let heard = await utter(text, who, rate, signal);
    if (!heard && mine === token && fallBackToDevice()) heard = await utter(text, who, rate, signal);
    if (!heard && mine === token) {
      useVoice.setState({ silent: true });
      await showSilently(text, rate, signal);
    }
  } finally {
    if (mine === token) useVoice.setState({ speaking: false, at: -1 });
  }
}

// ---------------------------------------------------------------- listening to the learner

interface RecognitionEventLike {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}
interface RecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: RecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  abort: () => void;
}
type RecognitionCtor = new () => RecognitionLike;

function recognitionCtor(): RecognitionCtor | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

export const canHear = (): boolean => recognitionCtor() !== undefined;

export type Heard = { kind: "said"; options: string[] } | { kind: "quiet" } | { kind: "blocked" };

/** Listen once. The browser asks for the microphone the first time. */
export function hear(signal: AbortSignal): Promise<Heard> {
  return new Promise((resolve, reject) => {
    const Ctor = recognitionCtor();
    if (!Ctor) {
      resolve({ kind: "blocked" });
      return;
    }
    if (signal.aborted) {
      reject(stopError());
      return;
    }
    const rec = new Ctor();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 4;
    let settled = false;
    const finish = (result: Heard) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      signal.removeEventListener("abort", onAbort);
      resolve(result);
    };
    const onAbort = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      rec.abort();
      reject(stopError());
    };
    const timer = setTimeout(() => {
      rec.abort();
      finish({ kind: "quiet" });
    }, 12000);
    signal.addEventListener("abort", onAbort, { once: true });
    rec.onresult = (e) => {
      const options = Array.from(e.results[0] ?? [], (alt) => alt.transcript);
      finish(options.length ? { kind: "said", options } : { kind: "quiet" });
    };
    rec.onerror = (e) => {
      const blocked = ["not-allowed", "service-not-allowed", "audio-capture", "network", "language-not-supported"];
      finish(blocked.includes(e.error) ? { kind: "blocked" } : { kind: "quiet" });
    };
    rec.onend = () => finish({ kind: "quiet" });
    try {
      rec.start();
    } catch {
      finish({ kind: "blocked" });
    }
  });
}

const SHORT: [RegExp, string][] = [
  [/\bcan't\b/g, "can not"],
  [/\blet's\b/g, "let us"],
  [/n't\b/g, " not"],
  [/'m\b/g, " am"],
  [/'re\b/g, " are"],
  [/'ll\b/g, " will"],
  [/'ve\b/g, " have"],
  [/'d\b/g, " would"],
  [/'s\b/g, " is"],
];
const NUMBERS: Record<string, string> = { "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "7": "seven" };

function words(text: string): string[] {
  let t = text.toLowerCase().replace(/[’‘]/g, "'");
  for (const [from, to] of SHORT) t = t.replace(from, to);
  return t
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => NUMBERS[w] ?? w);
}

/** Small words carry little of the meaning, so they count for less. */
const SMALL = new Set(
  "a an the i you he she it we they me my your is am are was do does did not to of in on at for and so too that this there will would have can could us let please".split(" "),
);
const weight = (word: string) => (SMALL.has(word) ? 0.2 : 1);

/** How much of `target` was said, in order: 0 to 1. */
export function closeness(said: string, target: string): number {
  const a = words(said);
  const b = words(target);
  const whole = b.reduce((sum, word) => sum + weight(word), 0);
  if (!whole) return 0;
  let row = new Array<number>(b.length + 1).fill(0);
  for (const word of a) {
    const next = [0];
    for (let j = 1; j <= b.length; j += 1)
      next[j] = word === b[j - 1] ? row[j - 1] + weight(word) : Math.max(row[j], next[j - 1]);
    row = next;
  }
  return row[b.length] / whole;
}
