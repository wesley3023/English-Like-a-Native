/** Keeps the screen on while a lesson is going, so a phone does not go dark in the middle of a story. */
import { useVoice } from "@/lib/speech";

/** Without a touch for this long, a lesson that needs hands lets the phone sleep. */
const PATIENCE = 2 * 60 * 1000;

let wanted = false;
let lock: WakeLockSentinel | null = null;
let asking = false;
let timer: ReturnType<typeof setTimeout> | undefined;
/** Nobody has to touch anything: the screen stays on until the lesson is over. */
let justListening = false;
let lesson = false;

async function ask() {
  if (!wanted || lock || asking || document.visibilityState !== "visible" || !("wakeLock" in navigator)) return;
  asking = true;
  try {
    const got = await navigator.wakeLock.request("screen");
    if (!wanted) {
      void got.release();
      return;
    }
    lock = got;
    // The browser takes it back when the page is left.
    got.addEventListener("release", () => {
      if (lock === got) lock = null;
    });
  } catch {
    // Not allowed right now: the screen goes off when it always does.
  } finally {
    asking = false;
  }
}

function want(on: boolean) {
  wanted = on;
  if (on) {
    void ask();
    return;
  }
  const had = lock;
  lock = null;
  void had?.release().catch(() => undefined);
}

function countDown() {
  clearTimeout(timer);
  if (!lesson || useVoice.getState().held) return;
  want(true);
  if (!justListening) timer = setTimeout(() => want(false), PATIENCE);
}

export function lessonStarts(handsFree: boolean) {
  lesson = true;
  justListening = handsFree;
  countDown();
}

export function lessonEnds() {
  lesson = false;
  clearTimeout(timer);
  want(false);
}

if (typeof window !== "undefined") {
  window.addEventListener("pointerdown", countDown, { capture: true, passive: true });
  document.addEventListener("visibilitychange", () => void ask());
  // A lesson that waits for the learner to come back does not keep the phone awake.
  useVoice.subscribe((now, before) => {
    if (now.held === before.held) return;
    if (now.held) want(false);
    else countDown();
  });
}
