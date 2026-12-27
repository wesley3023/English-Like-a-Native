import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { lessonEnds, lessonStarts } from "@/lib/awake";
import { answered, endWaiting, isStop, stopError, stopSpeaking, wait } from "@/lib/speech";

/**
 * A lesson is written as one async function that speaks, waits and reacts.
 * Starting a new one, pausing or leaving the page stops the current one.
 */
export function useScript() {
  const current = useRef<AbortController | null>(null);
  const [running, setRunning] = useState(false);

  const stop = useCallback(() => {
    current.current?.abort();
    current.current = null;
    endWaiting();
    stopSpeaking();
    lessonEnds();
    setRunning(false);
  }, []);

  /** `handsFree`: only listening, nobody has to touch anything. */
  const run = useCallback((script: (signal: AbortSignal) => Promise<void>, handsFree = false) => {
    current.current?.abort();
    endWaiting();
    const mine = new AbortController();
    current.current = mine;
    setRunning(true);
    lessonStarts(handsFree);
    script(mine.signal)
      .catch((e: unknown) => {
        if (!isStop(e)) throw e;
      })
      .finally(() => {
        if (current.current === mine) {
          current.current = null;
          lessonEnds();
          setRunning(false);
        }
      });
  }, []);

  useEffect(
    () => () => {
      current.current?.abort();
      current.current = null;
      endWaiting();
      stopSpeaking();
      lessonEnds();
    },
    [],
  );

  return { running, run, stop };
}

export interface Gate<T> {
  /** Wait inside a script for the learner to do something. */
  wait: (signal: AbortSignal) => Promise<T>;
  /** Called by the screen when they do it. Ignored when nobody is waiting. */
  send: (value: T) => void;
}

export function useGate<T>(): Gate<T> {
  const open = useRef<((value: T) => void) | null>(null);
  return useMemo(
    () => ({
      wait: (signal) =>
        new Promise<T>((resolve, reject) => {
          if (signal.aborted) {
            reject(stopError());
            return;
          }
          const onAbort = () => {
            open.current = null;
            reject(stopError());
          };
          signal.addEventListener("abort", onAbort, { once: true });
          open.current = (value) => {
            open.current = null;
            signal.removeEventListener("abort", onAbort);
            resolve(value);
          };
        }),
      send: (value) => {
        if (!open.current) return;
        answered();
        open.current(value);
      },
    }),
    [],
  );
}

/** The next tap, or null after a long quiet moment. */
export async function tapOrPause<T>(gate: Gate<T>, ms: number, signal: AbortSignal): Promise<T | null> {
  const mine = new AbortController();
  const stop = () => mine.abort();
  signal.addEventListener("abort", stop, { once: true });
  try {
    return await Promise.race([gate.wait(mine.signal), wait(ms, mine.signal).then(() => null)]);
  } finally {
    signal.removeEventListener("abort", stop);
    mine.abort();
  }
}

export function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
