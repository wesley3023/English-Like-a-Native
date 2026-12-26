import { useCallback, useMemo, useState } from "react";
import { useGate } from "@/lib/script";
import { closeness, hear, stopSpeaking } from "@/lib/speech";

type Event = { kind: "mic" } | { kind: "said"; index: number };
type Phase = "off" | "ready" | "hearing";

/** Good enough to be understood, the way a parent would accept it. */
const UNDERSTOOD = 0.6;

export interface TurnResult {
  index: number;
  /** True when the microphone understood it. */
  heard: boolean;
}

/** The learner's turn to talk: by microphone, or on their own word. */
export function useTurn() {
  const gate = useGate<Event>();
  const [phase, setPhase] = useState<Phase>("off");
  const [blocked, setBlocked] = useState(false);
  const [note, setNote] = useState("");

  const take = useCallback(
    async (targets: readonly string[], signal: AbortSignal, onMiss: () => Promise<void>): Promise<TurnResult> => {
      setNote("");
      setPhase("ready");
      try {
        for (;;) {
          const event = await gate.wait(signal);
          if (event.kind === "said") return { index: event.index, heard: false };
          stopSpeaking();
          setNote("");
          setPhase("hearing");
          const result = await hear(signal);
          setPhase("ready");
          if (result.kind === "blocked") {
            setBlocked(true);
            setNote("這裡用不了麥克風。大聲說出來，再按「我說了」。");
          } else if (result.kind === "quiet") {
            setNote("沒有聽到聲音，再說一次看看。");
          } else {
            let best = { score: 0, index: 0, text: result.options[0] };
            for (const text of result.options)
              targets.forEach((target, index) => {
                const score = closeness(text, target);
                if (score > best.score) best = { score, index, text };
              });
            if (best.score >= UNDERSTOOD) return { index: best.index, heard: true };
            setNote(`聽到的是：${best.text}`);
            await onMiss();
          }
        }
      } finally {
        setPhase("off");
      }
    },
    [gate],
  );

  const send = gate.send;
  return useMemo(() => ({ phase, blocked, note, take, send }), [phase, blocked, note, take, send]);
}

export type LearnerTurn = ReturnType<typeof useTurn>;
