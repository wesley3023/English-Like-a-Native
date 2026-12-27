import { useState } from "react";
import { Lightbulb, Play } from "lucide-react";
import { SceneView } from "@/components/scene-view";
import { BigButton, PictureFrame, StageLayout, StepDone, VoiceTools } from "@/components/stage";
import { TurnButtons } from "@/components/your-turn";
import type { Patch, SayItem, SceneData } from "@/content/types";
import { useBegin } from "@/lib/begin";
import { focusStage } from "@/lib/focus-stage";
import { mergePatch } from "@/lib/merge-patch";
import { countLine, markSaid, markStep, useRate } from "@/lib/progress";
import { shuffle, useScript } from "@/lib/script";
import { speak, wait, type Speaker } from "@/lib/speech";
import { stepById } from "@/lib/steps";
import { useTurn } from "@/lib/use-turn";

const PARTNER: Record<SceneData["id"], Speaker> = {
  kitchen: "ben",
  living: "ben",
  bedroom: "ben",
  park: "mia",
  street: "ben",
  store: "rosa",
  restaurant: "rosa",
  clinic: "lee",
};

/** 2–3: whole lines, never single words. Say it and the world answers. */
export function SayStep({ scene }: { scene: SceneData }) {
  const rate = useRate(stepById("say").rate);
  const { run } = useScript();
  const turn = useTurn();
  const partner = PARTNER[scene.id];
  const total = scene.says.length * 2;
  const [patch, setPatch] = useState<Patch>(scene.sayStart);
  const [focus, setFocus] = useState<string | null>(null);
  const [now, setNow] = useState(0);
  const [round, setRound] = useState<0 | 1 | 2>(0);
  const [item, setItem] = useState<SayItem | null>(null);
  const [done, setDone] = useState(false);

  const start = () => {
    setDone(false);
    setNow(0);
    setPatch(scene.sayStart);
    focusStage();
    run(async (signal) => {
      const tell = async (text: string, who: Speaker, k = 1) => {
        await speak(text, { who, rate: rate * k, signal });
        countLine();
      };
      const play = async (it: SayItem, model: boolean) => {
        setItem(it);
        setPatch((p) => mergePatch(p, it.before));
        setFocus(it.focus);
        await wait(300, signal);
        await tell(it.prompt, partner);
        await wait(250, signal);
        if (model) await tell(it.line, "main");
        const { heard } = await turn.take([it.line], signal, () => tell(it.line, "main", 0.75));
        markSaid(it.id);
        // Without a model or a microphone, hear how it goes before moving on.
        if (!model && !heard) {
          await wait(200, signal);
          await tell(it.line, "main");
        }
        await wait(300, signal);
        setPatch((p) => mergePatch(p, it.after));
        await tell(it.reply, partner);
        await wait(700, signal);
        setFocus(null);
        setNow((n) => n + 1);
      };

      setRound(1);
      for (const it of scene.says) await play(it, true);
      setRound(2);
      setPatch(scene.sayStart);
      for (const it of shuffle(scene.says)) await play(it, false);
      setItem(null);
      setRound(0);
      markStep(scene.id, "say");
      setDone(true);
    });
  };

  useBegin(start);

  const waiting = turn.phase === "ready";
  return (
    <StageLayout
      below={23}
      status={done ? stepById("say").done : ""}
      picture={
        <PictureFrame>
          <SceneView scene={scene.id} things={scene.things} patch={patch} focus={focus} />
        </PictureFrame>
      }
      controls={
        <>
          {round > 0 && (
            <h2 className="text-base font-medium">{round === 1 ? "第一輪：聽了跟著說" : "第二輪：看著畫面自己說"}</h2>
          )}
          {round > 0 && <TurnButtons turn={turn} />}
          {done && (
            <StepDone
              onAgain={start}
              sentences={scene.says.flatMap((s) => [
                { text: s.prompt, who: partner },
                { text: s.line },
                { text: s.reply, who: partner },
              ])}
            />
          )}
          <VoiceTools progress={round > 0 || done ? { now, total } : undefined}>
            {round === 0 && !done && (
              <BigButton icon={Play} onClick={start}>
                {stepById("say").start}
              </BigButton>
            )}
            {round === 2 && item && (
              <BigButton icon={Lightbulb} quiet off={!waiting} onClick={() => void speak(item.line, { rate }).then(countLine)}>
                先聽這一句
              </BigButton>
            )}
          </VoiceTools>
        </>
      }
    />
  );
}
