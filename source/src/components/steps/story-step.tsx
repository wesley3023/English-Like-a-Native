import { useState } from "react";
import { ArrowRight, Check, Pause, Play, Volume2 } from "lucide-react";
import { ChoiceRow } from "@/components/choice-row";
import { LitText } from "@/components/lit-text";
import { PicView } from "@/components/pic-view";
import { BigButton, PictureFrame, StageLayout, StepDone, VoiceTools } from "@/components/stage";
import { sayOnce } from "@/lib/say-once";
import type { Pic, SceneData } from "@/content/types";
import { useBegin } from "@/lib/begin";
import { countLine, markStep, useBreath, useRate } from "@/lib/progress";
import { shuffle, useGate, useScript } from "@/lib/script";
import { speak, wait } from "@/lib/speech";
import { stepById } from "@/lib/steps";
import { cn } from "@/lib/utils";

type Part = "listen" | "asked" | "follow" | "order" | "retell" | "done";

const PARTS: { id: Part; name: string }[] = [
  { id: "listen", name: "只聽" },
  { id: "follow", name: "看著字聽" },
  { id: "order", name: "排順序" },
  { id: "retell", name: "自己說" },
];

/** 5: hear it, answer about it, see the words, then tell it yourself. */
export function StoryStep({ scene }: { scene: SceneData }) {
  const { story } = scene;
  const rate = useRate(stepById("story").rate);
  const breath = useBreath();
  const { run, stop } = useScript();
  const picks = useGate<number>();
  const [part, setPart] = useState<Part>("listen");
  const [page, setPage] = useState(0);
  const [reading, setReading] = useState(false);
  const [begun, setBegun] = useState(false);
  const [choice, setChoice] = useState<{ pics: Pic[]; lit?: number; ready: boolean } | null>(null);
  const [cards, setCards] = useState<number[]>([]);
  const [placed, setPlaced] = useState(0);

  const readFrom = (from: number, mode: "listen" | "follow") => {
    setPart(mode);
    setReading(true);
    setBegun(true);
    run(async (signal) => {
      for (let i = from; i < story.pages.length; i += 1) {
        setPage(i);
        await wait(600, signal);
        await speak(story.pages[i].text, { rate, signal });
        countLine();
        await wait(700 * breath, signal);
      }
      setReading(false);
      if (mode === "listen") await askAbout(signal);
      else dealCards();
    }, true);
  };
  useBegin(() => readFrom(0, "listen"));

  const askAbout = async (signal: AbortSignal) => {
    setPart("asked");
    for (const question of story.questions) {
      const order = shuffle([0, 1, 2]);
      const pics = order.map((i) => question.pics[i]);
      setChoice({ pics, ready: true });
      for (;;) {
        await wait(250, signal);
        await speak(question.text, { rate, signal });
        countLine();
        const picked = await picks.wait(signal);
        if (order[picked] === 0) {
          setChoice({ pics, lit: picked, ready: false });
          await speak(question.yes, { rate, signal });
          countLine();
          await wait(600, signal);
          break;
        }
        await speak("Hmm, not that one. Listen again.", { rate, signal });
        countLine();
      }
    }
    setChoice(null);
    setPage(0);
    setBegun(false);
    setPart("follow");
  };

  const dealCards = () => {
    const natural = story.pages.map((_, i) => i);
    let order = shuffle(natural);
    if (order.every((n, i) => n === i)) order = [...natural].reverse();
    setCards(order);
    setPlaced(0);
    setPart("order");
  };

  const place = (n: number) => {
    if (n !== placed) {
      sayOnce(placed === 0 ? "What happened first?" : "What happened next?", "main", rate);
      return;
    }
    sayOnce(story.pages[n].text, "main", rate);
    if (placed + 1 === story.pages.length) {
      setPage(0);
      setPart("retell");
    } else setPlaced(placed + 1);
  };

  const tellNext = () => {
    stop();
    if (page + 1 < story.pages.length) setPage(page + 1);
    else {
      markStep(scene.id, "story");
      setPart("done");
    }
  };

  const again = () => {
    setPage(0);
    setBegun(false);
    setPart("listen");
  };

  const current = story.pages[page];
  const at = PARTS.findIndex((p) => p.id === (part === "asked" ? "listen" : part));
  return (
    <StageLayout
      below={23}
      text={part === "follow" ? 4.5 : 0}
      status={part === "done" ? stepById("story").done : ""}
      picture={
        <PictureFrame plain={part === "follow"} cards={part === "asked" || part === "order"}>
          {part === "asked" && choice ? (
            <ChoiceRow pics={choice.pics} lit={choice.lit} onPick={choice.ready ? picks.send : undefined} />
          ) : part === "order" ? (
            <div className="stage-cards grid-cols-2 sm:grid-cols-3">
              {cards.map((n) => {
                const isPlaced = n < placed;
                return (
                  <button
                    key={n}
                    type="button"
                    disabled={isPlaced}
                    onClick={() => place(n)}
                    className={cn(
                      "relative overflow-hidden rounded-xl border-4 border-transparent focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      isPlaced ? "border-primary" : "hover:border-control-border",
                    )}
                  >
                    <PicView pic={story.pages[n].pic} />
                    {isPlaced && (
                      <span className="absolute top-1.5 left-1.5 grid size-8 place-items-center rounded-full bg-primary text-base font-semibold text-primary-foreground">
                        {n + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <>
              <PicView pic={current.pic} wide />
              {part === "follow" && (
                <LitText text={current.text} className="px-4 py-4 text-center text-xl leading-relaxed sm:px-8 sm:text-2xl short:px-3 short:py-1.5 short:text-lg short:leading-snug" />
              )}
            </>
          )}
        </PictureFrame>
      }
      controls={
        <>
          {part !== "done" && (
            <div>
              <h2 lang="en" className="font-story text-lg">
                {story.title}
              </h2>
              <ol className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                {PARTS.map((p, i) => (
                  <li
                    key={p.id}
                    aria-current={i === at ? "step" : undefined}
                    className={cn("flex items-center gap-1 border-b-2 border-transparent pb-0.5", i === at ? "border-primary font-medium" : "text-muted-foreground")}
                  >
                    {i < at && <Check className="size-3.5" aria-label="完成" />}
                    {p.name}
                  </li>
                ))}
              </ol>
            </div>
          )}
          {part === "asked" && <p className="text-base font-medium">聽問題，按圖片回答</p>}
          {part === "order" && <p className="text-base font-medium">{`第 ${placed + 1} 件發生的事是哪一張？`}</p>}
          {part === "retell" && (
            <div className="flex flex-wrap gap-2">
              <BigButton icon={ArrowRight} onClick={tellNext}>
                {page + 1 < story.pages.length ? "說好了，下一張" : "說完了"}
              </BigButton>
              <BigButton icon={Volume2} quiet onClick={() => sayOnce(current.text, "main", rate)}>
                聽原文
              </BigButton>
            </div>
          )}
          {part === "done" && <StepDone onAgain={again} sentences={story.pages.map((p) => ({ text: p.text }))} />}
          <VoiceTools
            progress={
              part === "retell" || ((part === "listen" || part === "follow") && begun)
                ? { now: page + 1, total: story.pages.length }
                : undefined
            }
          >
            {(part === "listen" || part === "follow") &&
              (reading ? (
                <BigButton
                  icon={Pause}
                  quiet
                  onClick={() => {
                    stop();
                    setReading(false);
                  }}
                >
                  暫停
                </BigButton>
              ) : (
                <BigButton icon={Play} onClick={() => readFrom(begun ? page : 0, part)}>
                  {begun ? "繼續" : part === "listen" ? stepById("story").start : "再聽一次，看著字"}
                </BigButton>
              ))}
          </VoiceTools>
        </>
      }
    />
  );
}
