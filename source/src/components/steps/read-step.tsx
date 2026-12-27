import { useState } from "react";
import { ArrowRight, Play, Volume2 } from "lucide-react";
import { ArtSvg } from "@/art/art";
import { ChoiceRow } from "@/components/choice-row";
import { BigButton, PictureFrame, StageLayout, StepDone, VoiceTools } from "@/components/stage";
import { sayOnce } from "@/lib/say-once";
import { Button } from "@/components/ui";
import { wordById } from "@/content/index";
import type { Family, Pic, SceneData } from "@/content/types";
import { useBegin } from "@/lib/begin";
import { focusStage } from "@/lib/focus-stage";
import { countLine, markRead, markStep, useRate } from "@/lib/progress";
import { shuffle, useGate, useScript } from "@/lib/script";
import { speak, wait } from "@/lib/speech";
import { stepById } from "@/lib/steps";
import { cn } from "@/lib/utils";

type Screen =
  | { kind: "family"; family: Family; lit: number; ready: boolean }
  | { kind: "spell"; id: string; options: string[]; lit?: string; ready: boolean }
  | { kind: "check"; text: string; pics: Pic[]; lit?: number; ready: boolean };

/** The shared letters stand out; the rest stays plain. */
function Parts({ word, part }: { word: string; part: string }) {
  const at = word.indexOf(part);
  if (at < 0) return <>{word}</>;
  return (
    <>
      {word.slice(0, at)}
      <span className="font-bold text-primary underline decoration-2 underline-offset-4">{part}</span>
      {word.slice(at + part.length)}
    </>
  );
}

/** 6: letters come last, and only for words the ears already know. */
export function ReadStep({ scene }: { scene: SceneData }) {
  const rate = useRate(stepById("read").rate);
  const { run } = useScript();
  const picks = useGate<number>();
  const words = Object.keys(scene.spell);
  const total = scene.families.length + words.length + scene.checks.length;
  const [screen, setScreen] = useState<Screen | null>(null);
  const [now, setNow] = useState(0);
  const [done, setDone] = useState(false);

  const start = () => {
    setDone(false);
    setNow(0);
    focusStage();
    run(async (signal) => {
      const tell = async (text: string, k = 1) => {
        await speak(text, { rate: rate * k, signal });
        countLine();
      };

      for (const family of scene.families) {
        for (const [i, word] of family.words.entries()) {
          setScreen({ kind: "family", family, lit: i, ready: false });
          await wait(400, signal);
          await tell(`${word}.`, 0.85);
        }
        setScreen({ kind: "family", family, lit: -1, ready: true });
        await picks.wait(signal);
        setNow((n) => n + 1);
      }

      /** True when the word was found at once. */
      const findWord = async (id: string): Promise<boolean> => {
        const word = wordById(id)?.word ?? id;
        const options = shuffle([word, ...scene.spell[id]]);
        for (let missed = 0; ; missed += 1) {
          setScreen({ kind: "spell", id, options, ready: true });
          await wait(250, signal);
          await tell(missed === 0 ? `Which one says ${word}?` : `Look for ${word}.`);
          const picked = options[await picks.wait(signal)];
          if (picked === word) {
            setScreen({ kind: "spell", id, options, lit: word, ready: false });
            await tell(`Yes. ${word}!`);
            await wait(400, signal);
            return missed === 0;
          }
          await tell(`That one says ${picked}.`);
        }
      };
      const again: string[] = [];
      for (const id of shuffle(words)) {
        if (await findWord(id)) markRead(id);
        else again.push(id);
        setNow((n) => n + 1);
      }
      for (const id of again) if (await findWord(id)) markRead(id);

      for (const check of scene.checks) {
        const order = shuffle([0, 1, 2]);
        const pics = order.map((i) => check.pics[i]);
        for (;;) {
          // Nobody reads it aloud this time.
          setScreen({ kind: "check", text: check.text, pics, ready: true });
          const picked = await picks.wait(signal);
          if (order[picked] === 0) {
            setScreen({ kind: "check", text: check.text, pics, lit: picked, ready: false });
            await tell(check.yes);
            await wait(500, signal);
            break;
          }
          await tell(check.text, 0.8);
        }
        setNow((n) => n + 1);
      }
      setScreen(null);
      markStep(scene.id, "read");
      setDone(true);
    });
  };

  useBegin(start);

  const shown = screen?.kind === "family" ? wordById(screen.family.word) : screen?.kind === "spell" ? wordById(screen.id) : wordById(scene.families[0].word);
  return (
    <StageLayout
      status={done ? stepById("read").done : ""}
      picture={
        <PictureFrame plain>
          {screen?.kind === "check" ? (
            <div className="stage-fill flex flex-col justify-center gap-2 py-4 sm:gap-6 short:gap-1 short:py-2">
              <p lang="en" className="font-story px-4 text-center text-2xl text-balance sm:text-4xl short:text-2xl">
                {screen.text}
              </p>
              <ChoiceRow pics={screen.pics} lit={screen.lit} onPick={screen.ready ? picks.send : undefined} fill={false} />
            </div>
          ) : (
            <div className="stage-fill flex min-h-[18rem] flex-col items-center justify-center gap-6 p-4 sm:p-8 short:min-h-0 short:gap-3 short:p-3">
              {shown && (
                <div className="grid h-32 w-48 place-items-center rounded-2xl bg-paper p-4 sm:h-48 sm:w-72 short:h-28 short:w-44 short:p-3" aria-hidden="true">
                  <ArtSvg id={shown.art} state={shown.state} className="max-h-24 max-w-full sm:max-h-40 short:max-h-22" />
                </div>
              )}
              {screen?.kind === "family" && (
                <ul lang="en" className="flex flex-wrap justify-center gap-2 sm:gap-3 short:gap-1.5">
                  {screen.family.words.map((word, i) => (
                    <li key={word}>
                      <button
                        type="button"
                        aria-disabled={!screen.ready || undefined}
                        onClick={() => screen.ready && sayOnce(`${word}.`, "main", rate * 0.85)}
                        className={cn(
                          "font-story min-h-12 rounded-xl border-2 border-transparent px-4 py-2 text-3xl focus-visible:outline-3 focus-visible:outline-ring sm:text-5xl short:min-h-10 short:px-2 short:py-1 short:text-3xl",
                          screen.ready && "hover:bg-accent",
                          screen.lit === i && "border-primary",
                        )}
                      >
                        <Parts word={word} part={screen.family.part} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {screen?.kind === "spell" && (
                <ul lang="en" className="flex flex-wrap justify-center gap-2 sm:gap-3 short:gap-1.5">
                  {screen.options.map((word, i) => (
                    <li key={i}>
                      <Button
                        variant="outline"
                        aria-disabled={!screen.ready || undefined}
                        onClick={() => picks.send(i)}
                        className={cn(
                          "font-story h-auto min-h-14 rounded-xl border-2 px-5 py-2 text-2xl whitespace-normal sm:text-4xl short:min-h-11 short:px-2.5 short:py-1 short:text-xl",
                          screen.lit === word && "border-primary",
                        )}
                      >
                        {word}
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </PictureFrame>
      }
      controls={
        <>
          {screen && (
            <h2 className="text-base font-medium">
              {screen.kind === "family" ? "聽聽看，哪裡一樣？" : screen.kind === "spell" ? "聽到的是哪一個字？" : "自己讀，選對的圖"}
            </h2>
          )}
          {screen?.kind === "family" && (
            <div>
              <BigButton icon={ArrowRight} off={!screen.ready} onClick={() => picks.send(0)}>
                下一個
              </BigButton>
            </div>
          )}
          {done && <StepDone onAgain={start} sentences={scene.checks.map((c) => ({ text: c.text }))} />}
          <VoiceTools progress={screen || done ? { now, total } : undefined}>
            {!screen && !done && (
              <BigButton icon={Play} onClick={start}>
                {stepById("read").start}
              </BigButton>
            )}
            {screen?.kind === "check" && screen.ready && (
              <BigButton icon={Volume2} quiet onClick={() => sayOnce(screen.text, "main", rate)}>
                唸給我聽
              </BigButton>
            )}
          </VoiceTools>
        </>
      }
    />
  );
}
