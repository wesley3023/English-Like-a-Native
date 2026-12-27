import { useMemo, useState } from "react";
import { MessageCircle, Play, Volume2 } from "lucide-react";
import { PicView } from "@/components/pic-view";
import { BigButton, PictureFrame, StageLayout, StepDone, VoiceTools, type Sentence } from "@/components/stage";
import { sayOnce } from "@/lib/say-once";
import { Button } from "@/components/ui";
import { TurnButtons } from "@/components/your-turn";
import { put } from "@/content/pic";
import type { Pic, Reply, SceneData } from "@/content/types";
import { useBegin } from "@/lib/begin";
import { focusStage } from "@/lib/focus-stage";
import { PEOPLE_NAMES } from "@/lib/phrases";
import { countLine, markStep, useRate } from "@/lib/progress";
import { shuffle, useScript } from "@/lib/script";
import { speak, wait, type Speaker } from "@/lib/speech";
import { stepById } from "@/lib/steps";
import { useTurn } from "@/lib/use-turn";

/** 4: back and forth. An odd answer gets a puzzled look, not a red mark. */
export function TalkStep({ scene }: { scene: SceneData }) {
  const { talk } = scene;
  const rate = useRate(stepById("talk").rate);
  const { run } = useScript();
  const turn = useTurn();
  const [pose, setPose] = useState(talk.turns[talk.first].pose);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [log, setLog] = useState<Sentence[]>([]);
  const [mode, setMode] = useState<"idle" | "going" | "done">("idle");

  const start = () => {
    setMode("going");
    setLog([]);
    focusStage();
    run(async (signal) => {
      const tell = async (text: string, who: Speaker) => {
        await speak(text, { who, rate, signal });
        countLine();
        setLog((l) => [...l, { text, who }]);
      };
      let id: string | undefined = talk.first;
      while (id) {
        const now: (typeof talk.turns)[string] = talk.turns[id];
        setPose(now.pose);
        await wait(350, signal);
        await tell(now.text, talk.who);
        id = undefined;
        if (!now.replies.length) break;
        const options = shuffle(now.replies);
        for (;;) {
          setReplies(options);
          const { index, heard } = await turn.take(
            options.map((r) => r.text),
            signal,
            async () => {
              await speak(now.text, { who: talk.who, rate: rate * 0.8, signal });
              countLine();
            },
          );
          const reply = options[index];
          if (heard) setLog((l) => [...l, { text: reply.text }]);
          else await tell(reply.text, "main");
          await wait(350, signal);
          if (!reply.react) {
            id = reply.next;
            break;
          }
          setPose("wow");
          await tell(reply.react, talk.who);
          setPose(now.pose);
        }
      }
      setReplies([]);
      await wait(500, signal);
      markStep(scene.id, "talk");
      setMode("done");
    });
  };

  useBegin(start);

  const pic = useMemo<Pic>(
    () => ({
      alt: `${PEOPLE_NAMES[talk.who]} 在${scene.name}`,
      bg: scene.id,
      crop: talk.crop,
      items: [put(talk.who, 200, 292, 200, pose), ...(talk.extras ?? [])],
    }),
    [talk, scene, pose],
  );

  const off = turn.phase !== "ready";
  return (
    <StageLayout
      below={26}
      status={mode === "done" ? stepById("talk").done : ""}
      picture={
        <PictureFrame>
          <PicView pic={pic} wide />
        </PictureFrame>
      }
      controls={
        <>
          {replies.length > 0 && (
            <div className="flex flex-col gap-3 short:gap-1.5">
              <h2 className="text-base font-medium">先聽聽看，再回答</h2>
              <ul className="grid gap-2 @xl:grid-cols-3 short:gap-1.5">
                {replies.map((reply, i) => (
                  <li key={i} className="flex items-center gap-2 rounded-2xl border bg-card p-2 short:p-1">
                    <Button
                      variant="secondary"
                      size="icon-lg"
                      className="size-12 shrink-0 rounded-full aria-disabled:opacity-50 short:size-10"
                      aria-label={`聽回答 ${i + 1}`}
                      aria-disabled={off || undefined}
                      onClick={() => !off && sayOnce(reply.text, "main", rate)}
                    >
                      <Volume2 className="size-5" aria-hidden="true" />
                    </Button>
                    <Button
                      variant="outline"
                      className="h-auto min-h-12 flex-1 rounded-xl text-base whitespace-normal aria-disabled:opacity-50 short:min-h-10"
                      aria-disabled={off || undefined}
                      onClick={() => turn.send({ kind: "said", index: i })}
                    >
                      <MessageCircle aria-hidden="true" />
                      {`說回答 ${i + 1}`}
                    </Button>
                  </li>
                ))}
              </ul>
              <TurnButtons turn={turn} showSaid={false} />
            </div>
          )}
          {mode === "done" && <StepDone onAgain={start} sentences={log} />}
          <VoiceTools>
            {mode === "idle" && (
              <BigButton icon={Play} onClick={start}>
                {stepById("talk").start}
              </BigButton>
            )}
          </VoiceTools>
        </>
      }
    />
  );
}
