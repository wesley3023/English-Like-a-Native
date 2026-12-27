import { useState } from "react";
import { Check, Play, Volume2 } from "lucide-react";
import { PicView } from "@/components/pic-view";
import { BigButton, PictureFrame, StageLayout, StepDone, VoiceTools } from "@/components/stage";
import { sayOnce } from "@/lib/say-once";
import { Button, Fold } from "@/components/ui";
import type { Example, Pattern, PatternTest, SceneData } from "@/content/types";
import { useBegin } from "@/lib/begin";
import { focusStage } from "@/lib/focus-stage";
import { countLine, markStep, useRate } from "@/lib/progress";
import { shuffle, useGate, useScript } from "@/lib/script";
import { speak, wait } from "@/lib/speech";
import { stepById } from "@/lib/steps";
import { cn } from "@/lib/utils";

type Screen =
  | { kind: "examples"; examples: Example[]; lit: number }
  | { kind: "test"; test: PatternTest; order: [0 | 1, 0 | 1]; lit: number; ready: boolean };

const Rule = ({ pattern }: { pattern: Pattern }) => (
  <Fold framed label={`想知道規則：${pattern.name}`}>
    <p className="px-3 pb-3 text-sm leading-relaxed">{pattern.rule}</p>
  </Fold>
);

/** 3–4: nobody explains. Enough examples, then a made-up word shows the rule is in there. */
export function NoticeStep({ scene }: { scene: SceneData }) {
  const rate = useRate(stepById("notice").rate);
  const { run } = useScript();
  const picks = useGate<number>();
  const total = scene.patterns.reduce((n, p) => n + p.sets.length + p.tests.length, 0);
  const [screen, setScreen] = useState<Screen | null>(null);
  const [now, setNow] = useState(0);
  const [found, setFound] = useState(0);
  const [done, setDone] = useState(false);

  const start = () => {
    setDone(false);
    setNow(0);
    setFound(0);
    focusStage();
    run(async (signal) => {
      const tell = async (text: string, k = 1) => {
        await speak(text, { rate: rate * k, signal });
        countLine();
      };
      const tryTest = async (test: PatternTest): Promise<boolean> => {
        const order: [0 | 1, 0 | 1] = Math.random() < 0.5 ? [0, 1] : [1, 0];
        const show = (lit: number, ready: boolean) => setScreen({ kind: "test", test, order, lit, ready });
        show(-1, false);
        await wait(300, signal);
        await tell(test.lead);
        for (const [i, which] of order.entries()) {
          await wait(350, signal);
          show(i, false);
          await tell(test.options[which]);
        }
        show(-1, true);
        const right = order[await picks.wait(signal)] === 0;
        // Either way, the next thing heard is the way people say it.
        show(order.indexOf(0), false);
        await wait(200, signal);
        await tell(right ? `Yes! ${test.options[0]}` : test.options[0], right ? 1 : 0.8);
        await wait(500, signal);
        return right;
      };

      for (const [p, pattern] of scene.patterns.entries()) {
        for (const examples of pattern.sets) {
          for (let pass = 0; pass < 2; pass += 1)
            for (const [i, example] of examples.entries()) {
              setScreen({ kind: "examples", examples, lit: i });
              await wait(pass === 0 && i === 0 ? 500 : 250, signal);
              await tell(example.text);
            }
          setScreen({ kind: "examples", examples, lit: -1 });
          await wait(500, signal);
          setNow((n) => n + 1);
        }
        const again: PatternTest[] = [];
        for (const test of shuffle(pattern.tests)) {
          if (!(await tryTest(test))) again.push(test);
          setNow((n) => n + 1);
        }
        for (const test of again) await tryTest(test);
        setFound(p + 1);
      }
      setScreen(null);
      markStep(scene.id, "notice");
      setDone(true);
    });
  };

  useBegin(start);

  const cover = scene.patterns[0].tests[1].pic;
  return (
    <StageLayout
      below={26}
      status={done ? stepById("notice").done : ""}
      picture={
        <PictureFrame cards={screen?.kind === "examples"}>
          {screen?.kind === "examples" ? (
            <div className={cn("stage-cards grid-cols-2", screen.examples.length > 2 && "sm:grid-cols-3")}>
              {screen.examples.map((example, i) => (
                <div
                  key={example.text}
                  className={cn("overflow-hidden rounded-xl border-4 border-transparent transition-colors", screen.lit === i && "border-primary")}
                >
                  <PicView pic={example.pic} />
                </div>
              ))}
            </div>
          ) : (
            <PicView pic={screen?.test.pic ?? cover} wide />
          )}
        </PictureFrame>
      }
      controls={
        <>
          {screen?.kind === "test" && (
            <div className="flex flex-col gap-2">
              <h2 className="text-base font-medium">哪一句聽起來對？</h2>
              <div className="grid gap-2 @md:grid-cols-2">
                {screen.order.map((which, i) => (
                  <div
                    key={i}
                    className={cn("flex items-center gap-2 rounded-2xl border-2 bg-card p-2", screen.lit === i && "border-primary")}
                  >
                    <Button
                      variant="secondary"
                      size="icon-lg"
                      className="size-12 shrink-0 rounded-full aria-disabled:opacity-50"
                      aria-label={`聽第 ${i + 1} 句`}
                      aria-disabled={!screen.ready || undefined}
                      onClick={() => screen.ready && sayOnce(screen.test.options[which])}
                    >
                      <Volume2 className="size-5" aria-hidden="true" />
                    </Button>
                    <Button
                      variant="outline"
                      className="h-auto min-h-12 flex-1 rounded-xl text-base whitespace-normal aria-disabled:opacity-50"
                      aria-disabled={!screen.ready || undefined}
                      onClick={() => picks.send(i)}
                    >
                      <Check aria-hidden="true" />
                      {`第 ${i + 1} 句`}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
          {done && (
            <StepDone
              onAgain={start}
              sentences={scene.patterns.flatMap((p) => [
                ...p.sets.flat().map((e) => ({ text: e.text })),
                ...p.tests.map((t) => ({ text: t.options[0] })),
              ])}
            />
          )}
          <VoiceTools progress={screen || done ? { now, total } : undefined}>
            {!screen && !done && (
              <BigButton icon={Play} onClick={start}>
                {stepById("notice").start}
              </BigButton>
            )}
          </VoiceTools>
          {scene.patterns.slice(0, found).map((p) => (
            <Rule key={p.id} pattern={p} />
          ))}
        </>
      }
    />
  );
}
