import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { SceneView } from "@/components/scene-view";
import { MuteHint } from "@/components/mute-hint";
import { BigButton, PictureFrame, StageLayout, StepDone, VoiceTools } from "@/components/stage";
import { wordById } from "@/content/index";
import type { Patch, SceneData } from "@/content/types";
import { mergePatch } from "@/lib/merge-patch";
import { useBegin } from "@/lib/begin";
import { nameIt } from "@/lib/phrases";
import { countLine, markHeard, markStep, otherWords, useBreath, useProgress, useRate } from "@/lib/progress";
import { useScript } from "@/lib/script";
import { speak, wait } from "@/lib/speech";
import { stepById } from "@/lib/steps";

/** 0–1: only listen. Someone walks around and talks about what is there. */
export function ListenStep({ scene }: { scene: SceneData }) {
  const rate = useRate(stepById("listen").rate);
  const breath = useBreath();
  const { run, stop } = useScript();
  const [beat, setBeat] = useState(0);
  const [patch, setPatch] = useState<Patch>({});
  const [focus, setFocus] = useState<string | null>(null);
  const [mode, setMode] = useState<"idle" | "talking" | "done">("idle");
  const [begun, setBegun] = useState(false);
  const other = useProgress((s) => otherWords(s.records, scene.id));
  /** Which of the two ways of saying it is being played. */
  const [way, setWay] = useState<"say" | "again">("say");
  const turnOf = useRef<Record<string, number>>({});

  const play = (from: number) => {
    // Starting over: say it in the other words, so the ears follow the meaning and not the tune.
    const now = from > 0 ? way : other ? "again" : "say";
    setWay(now);
    setMode("talking");
    setBegun(true);
    if (from === 0) setPatch({});
    run(async (signal) => {
      for (let i = from; i < scene.beats.length; i += 1) {
        const { focus: id, first, then, [now]: lines } = scene.beats[i];
        setBeat(i);
        setPatch((p) => mergePatch(p, first));
        setFocus(id ?? null);
        await wait(300, signal);
        for (const text of lines) {
          await speak(text, { rate, signal });
          countLine();
          await wait(320 * breath, signal);
        }
        if (then) {
          setPatch((p) => mergePatch(p, then));
          await wait(800, signal);
        }
        if (id && wordById(id)) markHeard(id);
      }
      setBeat(scene.beats.length);
      setFocus(null);
      setMode("done");
      markStep(scene.id, "listen");
    }, true);
  };
  useBegin(() => play(0));

  const pause = () => {
    stop();
    setMode("idle");
  };

  // Point at anything, any time, and hear about it.
  const tap = (id: string) => {
    if (mode === "talking") setMode("idle");
    const about = scene.beats.filter((b) => b.focus === id);
    const lines = [...about.flatMap((b) => b.say), ...about.flatMap((b) => b.again)];
    if (!lines.length) lines.push(nameIt(id));
    const turn = turnOf.current[id] ?? 0;
    turnOf.current[id] = turn + 1;
    setFocus(id);
    run(async (signal) => {
      await speak(lines[turn % lines.length], { rate, signal });
      countLine();
      if (wordById(id)) markHeard(id);
      setFocus(null);
    });
  };

  return (
    <StageLayout
      status={mode === "done" ? stepById("listen").done : ""}
      picture={
        <PictureFrame>
          <SceneView scene={scene.id} things={scene.things} patch={patch} focus={focus} onTap={tap} />
        </PictureFrame>
      }
      controls={
        <>
          {mode === "done" && (
            <StepDone onAgain={() => play(0)} againLabel="換個說法再聽" sentences={scene.beats.flatMap((b) => b[way].map((text) => ({ text })))} />
          )}
          <VoiceTools progress={begun ? { now: beat, total: scene.beats.length } : undefined}>
            {mode === "talking" ? (
              <BigButton icon={Pause} quiet onClick={pause}>
                暫停
              </BigButton>
            ) : (
              mode === "idle" && (
                <BigButton icon={Play} onClick={() => play(begun ? beat : 0)}>
                  {begun ? "繼續聽" : other ? "換個說法再聽" : stepById("listen").start}
                </BigButton>
              )
            )}
          </VoiceTools>
          {!begun && <MuteHint />}
        </>
      }
    />
  );
}
