import { useState } from "react";
import { Play } from "lucide-react";
import { SceneView } from "@/components/scene-view";
import { BigButton, PictureFrame, StageLayout, StepDone, VoiceTools } from "@/components/stage";
import type { Patch, SceneData } from "@/content/types";
import { useBegin } from "@/lib/begin";
import { focusStage } from "@/lib/focus-stage";
import { mergePatch } from "@/lib/merge-patch";
import { countLine, markGot, markStep, useRate } from "@/lib/progress";
import { askWhere, nameIt, sayYes } from "@/lib/phrases";
import { shuffle, tapOrPause, useGate, useScript } from "@/lib/script";
import { isStop, speak, wait } from "@/lib/speech";
import { stepById } from "@/lib/steps";

/** How long to wait before pointing at the answer. */
const PAUSE = 10000;

/** 1–2: understand by doing. Find it, open it, put it there. */
export function DoStep({ scene }: { scene: SceneData }) {
  const rate = useRate(stepById("do").rate);
  const { run } = useScript();
  const taps = useGate<string>();
  const words = scene.things.filter((t) => t.word);
  const total = words.length + scene.acts.length;
  const [patch, setPatch] = useState<Patch>(scene.doStart);
  const [focus, setFocus] = useState<string | null>(null);
  const [held, setHeld] = useState<string | null>(null);
  const [now, setNow] = useState(0);
  const [mode, setMode] = useState<"idle" | "going" | "done">("idle");
  const [heard, setHeard] = useState<string[]>([]);

  const thingOf = (id: string) => scene.things.find((t) => t.id === id);

  const start = () => {
    setMode("going");
    setPatch(scene.doStart);
    setNow(0);
    setHeard([]);
    focusStage();
    run(async (signal) => {
      const tell = async (text: string) => {
        await speak(text, { rate, signal });
        countLine();
      };
      // Ask, and let the learner answer before the sentence is even over.
      const ask = async (text: string): Promise<string | null> => {
        const voice = new AbortController();
        const cut = () => voice.abort();
        signal.addEventListener("abort", cut, { once: true });
        speak(text, { rate, signal: voice.signal })
          .then(countLine)
          .catch((e: unknown) => {
            if (!isStop(e)) throw e;
          });
        try {
          return await tapOrPause(taps, PAUSE, signal);
        } finally {
          voice.abort();
          signal.removeEventListener("abort", cut);
        }
      };
      /**
       * Waits for the right thing; `alone` is true when nobody had to point at it.
       * `parts`: touching the nose finds the head, too. `inHand`: already picked up, so touching it again means nothing.
       */
      const expect = async (
        text: string,
        target: string,
        { parts = false, inHand = "" } = {},
      ): Promise<{ alone: boolean; missed: number }> => {
        let alone = true;
        let missed = 0;
        let asked = inHand !== "";
        for (;;) {
          const id = asked ? await tapOrPause(taps, PAUSE, signal) : await ask(text);
          if (id === target || (parts && id && thingOf(id)?.on === target)) return { alone, missed };
          asked = id !== null && id === inHand;
          if (asked) continue;
          if (id) {
            missed += 1;
            await tell(nameIt(id, thingOf(id)?.word, thingOf(id)?.whose));
            await wait(150, signal);
          }
          // After two tries or a long quiet moment, point at it, like a parent would.
          if (!id || missed >= 2) {
            alone = false;
            setFocus(target);
          }
        }
      };

      /** True when it was found at the first try. */
      const find = async (id: string, i: number): Promise<boolean> => {
        const { word = id, whose } = thingOf(id) ?? {};
        const question = askWhere(word, i, whose);
        setFocus(null);
        await wait(250, signal);
        const { alone, missed } = await expect(question, id, { parts: true });
        setHeard((h) => [...h, question]);
        setFocus(id);
        if (alone) markGot(id);
        await tell(sayYes(word, i, whose));
        return alone && missed === 0;
      };

      const again: string[] = [];
      const order = shuffle(words.map((t) => t.id));
      const offset = Math.floor(Math.random() * 6);
      for (const [i, id] of order.entries()) {
        if (!(await find(id, i + offset))) again.push(id);
        setNow((n) => n + 1);
      }
      // What was hard comes around once more.
      for (const [i, id] of again.entries()) await find(id, i + offset + 3);

      setFocus(null);
      await wait(400, signal);
      for (const act of scene.acts) {
        setFocus(null);
        for (const [i, id] of act.taps.entries()) {
          await expect(act.ask, id, { inHand: i > 0 ? act.taps[i - 1] : "" });
          setFocus(null);
          const last = i === act.taps.length - 1;
          setHeld(last ? null : id);
          setPatch((p) => mergePatch(p, act.patches[i]));
          if (!last) await wait(250, signal);
        }
        setHeard((h) => [...h, act.ask, act.yes]);
        await wait(450, signal);
        await tell(act.yes);
        await wait(250, signal);
        setNow((n) => n + 1);
      }
      markStep(scene.id, "do");
      setMode("done");
    });
  };

  useBegin(start);

  return (
    <StageLayout
      status={mode === "done" ? stepById("do").done : ""}
      picture={
        <PictureFrame>
          <SceneView
            scene={scene.id}
            things={scene.things}
            patch={patch}
            focus={focus}
            held={held}
            onTap={mode === "going" ? taps.send : undefined}
          />
        </PictureFrame>
      }
      controls={
        <>
          {mode === "done" && <StepDone onAgain={start} sentences={heard.map((text) => ({ text }))} />}
          <VoiceTools progress={mode === "idle" ? undefined : { now, total }}>
            {mode === "idle" && (
              <BigButton icon={Play} onClick={start}>
                {stepById("do").start}
              </BigButton>
            )}
          </VoiceTools>
        </>
      }
    />
  );
}
