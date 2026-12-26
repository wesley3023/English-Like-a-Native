import { useState } from "react";
import { Play } from "lucide-react";
import { ArtSvg } from "@/art/art";
import { BigButton, PictureFrame, StageLayout, VoiceTools } from "@/components/stage";
import { WORDS, wordById, type Word } from "@/content/index";
import { dueWords, knownWords } from "@/lib/due";
import { focusStage } from "@/lib/focus-stage";
import { countLine, markKept, useProgress, useRate } from "@/lib/progress";
import { itIs, nameIt } from "@/lib/phrases";
import { shuffle, tapOrPause, useGate, useScript } from "@/lib/script";
import { speak, wait } from "@/lib/speech";
import { cn } from "@/lib/utils";

const MOST = 8;

/** Old words, away from the room they came from, described in English. */
export function AgainStep() {
  const rate = useRate(0.95);
  const { run } = useScript();
  const taps = useGate<string>();
  const records = useProgress((s) => s.records);
  const [openedAt] = useState(() => Date.now());
  const [board, setBoard] = useState<Word[]>([]);
  const [lit, setLit] = useState<string | null>(null);
  const [now, setNow] = useState(0);
  const [total, setTotal] = useState(0);
  const [mode, setMode] = useState<"idle" | "going" | "done">("idle");

  const due = dueWords(records, openedAt);
  const familiar = knownWords(records);

  const start = () => {
    const targets = (due.length ? due : shuffle(familiar)).slice(0, MOST);
    setMode("going");
    setNow(0);
    setTotal(targets.length);
    focusStage();
    run(async (signal) => {
      const tell = async (text: string) => {
        await speak(text, { rate, signal });
        countLine();
      };
      for (const target of targets) {
        const others = shuffle(familiar.filter((w) => w.id !== target.id));
        const extra = shuffle(WORDS.filter((w) => w.id !== target.id && !familiar.includes(w)));
        setBoard(shuffle([target, ...[...others, ...extra].slice(0, 5)]));
        setLit(null);
        let missed = 0;
        for (;;) {
          await wait(300, signal);
          await tell(missed === 0 ? target.clue : `${target.clue} ${itIs(target.word)}`);
          const id = await tapOrPause(taps, 14000, signal);
          if (id === target.id) break;
          missed += 1;
          if (id) await tell(nameIt(id, wordById(id)?.word));
          if (missed >= 2) setLit(target.id);
        }
        setLit(target.id);
        markKept(target.id, missed === 0);
        await tell(nameIt(target.id, target.word).replace("That's", "Yes! It's").replace("Those are", "Yes! They're"));
        await wait(400, signal);
        setNow((n) => n + 1);
      }
      setMode("done");
    });
  };

  return (
    <StageLayout
      status={mode === "done" ? `又見到 ${total} 個詞` : ""}
      picture={
        <PictureFrame cards>
          <div className="stage-cards grid-cols-2 sm:grid-cols-3">
            {(board.length ? board : familiar.slice(0, 6)).map((w) => (
              <button
                key={w.id}
                type="button"
                lang="en"
                aria-label={w.word}
                aria-disabled={mode !== "going" || undefined}
                onClick={() => taps.send(w.id)}
                className={cn(
                  "relative aspect-[4/3] rounded-xl border-4 border-transparent bg-paper text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  lit === w.id && "border-primary",
                )}
              >
                <span className={cn("absolute inset-x-6 top-3 short:inset-x-2 short:top-2", lit === w.id ? "bottom-10 short:bottom-7" : "bottom-3 short:bottom-2")}>
                  <ArtSvg id={w.art} state={w.state} className="size-full" />
                </span>
                {lit === w.id && (
                  <span className="font-story absolute inset-x-0 bottom-1.5 text-center text-xl font-semibold short:bottom-0.5 short:text-base">{w.word}</span>
                )}
              </button>
            ))}
          </div>
        </PictureFrame>
      }
      controls={
        <>
          {mode === "done" && (
            <div className="rounded-2xl border bg-card p-4">
              <h2 className="text-lg font-semibold">{`又見到 ${total} 個詞`}</h2>
              <p className="mt-1 text-sm">一次就想起來的，會隔更久才回來。</p>
            </div>
          )}
          <VoiceTools progress={mode === "idle" ? undefined : { now, total }}>
            {mode !== "going" && (
              <BigButton icon={Play} off={familiar.length === 0} onClick={start}>
                {mode === "done" ? "再玩一次" : "開始"}
              </BigButton>
            )}
          </VoiceTools>
          {familiar.length === 0 && <p className="text-sm">先在任何一個地方完成「做」，聽懂的詞就會回到這裡。</p>}
        </>
      }
    />
  );
}
