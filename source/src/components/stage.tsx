import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Captions, CaptionsOff, Play, RotateCcw, Turtle, Volume2, VolumeX, type LucideIcon } from "lucide-react";
import { Button, Fold, LiveStatus } from "@/components/ui";
import { SCENES, sceneById } from "@/content/index";
import { dueWords } from "@/lib/due";
import { countLine, useProgress } from "@/lib/progress";
import { sayOnce } from "@/lib/say-once";
import { carryOn, sayAgain, useVoice, type Speaker } from "@/lib/speech";
import { STEPS, stepById } from "@/lib/steps";
import { useUi } from "@/lib/ui-store";
import { cn } from "@/lib/utils";

/** Picture on the left, everything to press on the right (below it on small screens). */
export function StageLayout({
  picture,
  controls,
  status = "",
  below = 22,
  text = 0,
  title,
  note,
}: {
  picture: ReactNode;
  controls: ReactNode;
  status?: string;
  /** Height in rem kept free around the picture, so what has to be pressed under it stays in view. */
  below?: number;
  /** Height in rem of the text inside the picture frame, if there is any. */
  text?: number;
  /** Instead of the place and the step. */
  title?: string;
  note?: ReactNode;
}) {
  const scene = useUi((s) => s.scene);
  const view = useUi((s) => s.view);
  const step = view === "again" || view === "all" ? null : stepById(view);
  const due = useProgress((s) => dueWords(s.records, Date.now()).length);
  const speaking = useVoice((s) => s.speaking);
  return (
    <div className="grid gap-x-6 gap-y-3 xl:grid-cols-[minmax(0,1fr)_18rem] xl:grid-rows-[auto_1fr] short:grid-cols-[minmax(0,1fr)_15rem] short:grid-rows-[auto_1fr] short:gap-x-4 short:gap-y-2">
      <header className="flex flex-wrap items-center gap-x-3 xl:col-start-2 xl:pt-1 short:col-start-2">
        <h1 className="text-xl font-semibold xl:text-2xl">
          {title ?? (step ? `${sceneById(scene).name}：${step.name}` : "再遇見")}
        </h1>
        <p className="text-sm text-muted-foreground empty:hidden xl:order-last xl:w-full">
          {note ?? (step ? step.age : due > 0 ? `今天有 ${due} 個詞回來` : "今天沒有排到的詞，可以重玩聽懂過的")}
        </p>
        <Wave on={speaking} />
      </header>
      <div
        id="stage"
        tabIndex={-1}
        style={{ "--below": `${below}rem`, "--text": `${text}rem` } as CSSProperties}
        className="stage-picture mx-auto w-full outline-none xl:col-start-1 xl:row-span-2 xl:row-start-1 short:col-start-1 short:row-span-2 short:row-start-1"
      >
        {picture}
      </div>
      <LiveStatus>{status}</LiveStatus>
      <div className="@container flex min-w-0 flex-col gap-4 xl:col-start-2 short:col-start-2 short:gap-2.5">{controls}</div>
    </div>
  );
}

/** The frame around every picture, with subtitles when they are on. */
export function PictureFrame({ children, plain = false, cards = false }: { children: ReactNode; plain?: boolean; cards?: boolean }) {
  const captions = useProgress((s) => s.records.captions);
  const silent = useVoice((s) => s.silent);
  const line = useVoice((s) => s.line);
  const held = useVoice((s) => s.held);
  return (
    <div className="relative overflow-hidden rounded-2xl border bg-card">
      {children}
      {held && (
        <div className="absolute inset-0 z-10 grid place-items-center bg-black/50">
          <BigButton icon={Play} onClick={carryOn}>
            繼續
          </BigButton>
        </div>
      )}
      {!plain && (captions || silent) && line && (
        <div className={cn("pointer-events-none absolute inset-x-0 bottom-0 flex justify-center p-2 sm:p-4 short:p-2", cards && "max-lg:static max-lg:pt-0")}>
          <p lang="en" className="rounded-lg bg-black/85 px-3 py-1.5 text-center text-base text-balance leading-snug text-white sm:text-lg short:px-2 short:py-1 short:text-sm">
            {line.text}
          </p>
        </div>
      )}
    </div>
  );
}

function Wave({ on }: { on: boolean }) {
  return (
    <span className={cn("flex h-5 items-center gap-0.5", !on && "invisible")} aria-hidden="true">
      {[0, 0.15, 0.3, 0.1, 0.25].map((delay, i) => (
        <span key={i} className="wave-bar h-5 w-1 rounded-full bg-primary" style={{ animationDelay: `${delay}s` }} />
      ))}
    </span>
  );
}

/** `off` dims a button without taking the keyboard focus away from it. */
export function BigButton({
  icon: Icon,
  children,
  onClick,
  quiet = false,
  off = false,
}: {
  icon?: LucideIcon;
  children: ReactNode;
  onClick: () => void;
  quiet?: boolean;
  off?: boolean;
}) {
  return (
    <Button
      variant={quiet ? "outline" : "default"}
      onClick={off ? undefined : onClick}
      aria-disabled={off || undefined}
      className="h-auto min-h-12 rounded-full px-6 py-2.5 text-base whitespace-normal has-[>svg]:px-5 aria-disabled:cursor-default aria-disabled:opacity-50 [&_svg:not([class*='size-'])]:size-5"
    >
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </Button>
  );
}

/** Hear the last line again, slower, or read it. Always in the same place. */
export function VoiceTools({ children, progress }: { children?: ReactNode; progress?: { now: number; total: number } }) {
  const canRepeat = useVoice((s) => s.line !== null && !s.hearing);
  const silent = useVoice((s) => s.silent);
  const captions = useProgress((s) => s.records.captions);
  const change = useProgress((s) => s.change);
  const again = (factor: number) =>
    void sayAgain(factor).then((extra) => {
      if (extra) countLine();
    });
  const tool = "aria-disabled:opacity-50 h-auto min-h-11 flex-1 flex-col gap-1 rounded-xl px-2 py-2 short:px-1 short:py-1 text-xs whitespace-normal has-[>svg]:px-2 [&_svg:not([class*='size-'])]:size-5";
  return (
    <div className="flex flex-col gap-4 short:gap-2.5">
      {children && <div className="flex flex-wrap items-center gap-2 empty:hidden">{children}</div>}
      {progress && (
        <div
          role="progressbar"
          aria-label="這一步的進度"
          aria-valuemin={0}
          aria-valuemax={progress.total}
          aria-valuenow={progress.now}
          className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${(progress.now / progress.total) * 100}%` }} />
        </div>
      )}
      <div className="flex gap-2">
        <Button variant="secondary" className={tool} aria-disabled={!canRepeat || undefined} onClick={() => again(1)}>
          <RotateCcw aria-hidden="true" />
          再聽一次
        </Button>
        <Button variant="secondary" className={tool} aria-disabled={!canRepeat || undefined} onClick={() => again(0.68)}>
          <Turtle aria-hidden="true" />
          慢慢說
        </Button>
        <Button
          variant="secondary"
          className={cn(tool, captions && "bg-primary text-primary-foreground hover:bg-primary/90")}
          aria-pressed={captions}
          onClick={() =>
            change((r) => {
              r.captions = !r.captions;
            })
          }
        >
          {captions ? <Captions aria-hidden="true" /> : <CaptionsOff aria-hidden="true" />}
          字幕
        </Button>
      </div>
      {silent && (
        <div role="alert" className="flex flex-col items-start gap-2 rounded-xl border border-control-border p-3 text-sm">
          <p className="flex items-start gap-2">
            <VolumeX className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            這個瀏覽器放不出英語語音，先用文字顯示。換成 Edge 或 Chrome 通常就有聲音。
          </p>
          <Button size="sm" variant="outline" onClick={() => useVoice.setState({ silent: false })}>
            <Volume2 aria-hidden="true" />
            再試一次聲音
          </Button>
        </div>
      )}
    </div>
  );
}

export interface Sentence {
  text: string;
  who?: Speaker;
}

/** What was just said, as text: the words come after the ears. */
export function Transcript({ sentences }: { sentences: readonly Sentence[] }) {
  return (
    <Fold label="看剛才的句子">
      <ul lang="en" className="mt-1 max-h-80 divide-y overflow-y-auto rounded-xl border">
        {sentences.map((s, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => sayOnce(s.text, s.who)}
              className="flex w-full cursor-pointer items-start gap-2 px-3 py-2 text-left text-base hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
            >
              <Volume2 className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              {s.text}
            </button>
          </li>
        ))}
      </ul>
    </Fold>
  );
}

/** The end of a step: move on, or do it again. */
export function StepDone({
  onAgain,
  againLabel = "再來一次",
  sentences,
}: {
  onAgain: () => void;
  againLabel?: string;
  sentences?: readonly Sentence[];
}) {
  const scene = useUi((s) => s.scene);
  const view = useUi((s) => s.view);
  const openView = useUi((s) => s.openView);
  const openScene = useUi((s) => s.openScene);
  const index = STEPS.findIndex((s) => s.id === view);
  const step = STEPS[index];
  const next = STEPS[index + 1];
  const nextScene = SCENES[(SCENES.findIndex((s) => s.id === scene) + 1) % SCENES.length];
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl border bg-card p-4">
        <h2 className="text-lg font-semibold">{step?.done}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {next ? (
            <BigButton icon={ArrowRight} onClick={() => openView(next.id, true)}>
              {`下一步：${next.name}`}
            </BigButton>
          ) : (
            <BigButton icon={ArrowRight} onClick={() => openScene(nextScene.id, true)}>
              {`去${nextScene.name}`}
            </BigButton>
          )}
          <BigButton icon={RotateCcw} quiet onClick={onAgain}>
            {againLabel}
          </BigButton>
        </div>
      </div>
      {sentences && <Transcript sentences={sentences} />}
    </div>
  );
}
