import { useRef, useState } from "react";
import { ArrowRight, Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import type { BackdropId } from "@/art/backdrops";
import { PicView } from "@/components/pic-view";
import { SceneView } from "@/components/scene-view";
import { BigButton, PictureFrame, StageLayout, VoiceTools } from "@/components/stage";
import { SCENES, wordById } from "@/content/index";
import type { Patch, SceneData } from "@/content/types";
import { useBegin } from "@/lib/begin";
import { mergePatch } from "@/lib/merge-patch";
import { countLine, markHeard, markStep, otherWords, useBreath, useProgress, useRate } from "@/lib/progress";
import { useScript } from "@/lib/script";
import { narrators, speak, wait, type Speaker } from "@/lib/speech";
import { stepById } from "@/lib/steps";
import { useUi } from "@/lib/ui-store";

interface Part {
  scene: SceneData;
  story: boolean;
}

/** Every place once, beginning with this one: first what is there, then its story. */
const tour = (from: BackdropId): Part[] => {
  const at = SCENES.findIndex((s) => s.id === from);
  return [...SCENES.slice(at), ...SCENES.slice(0, at)].flatMap((scene) => [
    { scene, story: false },
    { scene, story: true },
  ]);
};

/** Nothing to press: one place after the other, each told by someone else, like the talk around a small child. */
export function AllStep() {
  const { run, stop } = useScript();
  const placeRate = useRate(stepById("listen").rate);
  const storyRate = useRate(stepById("story").rate);
  const breath = useBreath();
  const openScene = useUi((s) => s.openScene);
  const moveTo = useUi((s) => s.moveTo);
  const [parts] = useState(() => tour(useUi.getState().scene));
  /** Which part, and which beat or page of it. */
  const [at, setAt] = useState(0);
  const [now, setNow] = useState(0);
  const [patch, setPatch] = useState<Patch>({});
  const [focus, setFocus] = useState<string | null>(null);
  const [mode, setMode] = useState<"idle" | "going" | "done">("idle");
  const [begun, setBegun] = useState(false);
  const way = useRef<"say" | "again">("say");

  const play = (first: number, from: number, goingOn = false) => {
    setMode("going");
    setBegun(true);
    run(async (signal) => {
      const people = narrators();
      const tell = async (text: string, who: Speaker, rate: number) => {
        await speak(text, { who, rate, signal });
        countLine();
      };
      for (let p = first; p < parts.length; p += 1) {
        const { scene, story } = parts[p];
        const who = people[p % people.length];
        const begin = p === first ? from : 0;
        setAt(p);
        setNow(begin);
        setFocus(null);
        moveTo(scene.id);
        if (p > first || !goingOn) await wait(700, signal);
        if (story) {
          for (let i = begin; i < scene.story.pages.length; i += 1) {
            setNow(i);
            await wait(500, signal);
            await tell(scene.story.pages[i].text, who, storyRate);
            await wait(700 * breath, signal);
          }
          continue;
        }
        if (begin === 0) {
          setPatch({});
          way.current = otherWords(useProgress.getState().records, scene.id) ? "again" : "say";
        }
        for (let i = begin; i < scene.beats.length; i += 1) {
          const { focus: id, first: before, then, [way.current]: lines } = scene.beats[i];
          setNow(i);
          setPatch((x) => mergePatch(x, before));
          setFocus(id ?? null);
          await wait(300, signal);
          for (const text of lines) {
            await tell(text, who, placeRate);
            await wait(320 * breath, signal);
          }
          if (then) {
            setPatch((x) => mergePatch(x, then));
            await wait(800, signal);
          }
          if (id && wordById(id)) markHeard(id);
        }
        markStep(scene.id, "listen");
      }
      setMode("done");
    }, true);
  };
  useBegin(() => play(0, 0));

  const pause = () => {
    stop();
    setMode("idle");
  };

  const { scene, story } = parts[at];
  const total = story ? scene.story.pages.length : scene.beats.length;
  const page = scene.story.pages[Math.min(now, scene.story.pages.length - 1)];
  return (
    <StageLayout
      title={`一直聽：${scene.name}`}
      note={
        story && (
          <>
            故事：<span lang="en">{scene.story.title}</span>
          </>
        )
      }
      status={mode === "done" ? "八個地方都聽完了" : ""}
      picture={
        <PictureFrame>
          {story ? <PicView pic={page.pic} wide /> : <SceneView scene={scene.id} things={scene.things} patch={patch} focus={focus} />}
        </PictureFrame>
      }
      controls={
        <>
          {mode === "done" && (
            <div className="rounded-2xl border bg-card p-4">
              <h2 className="text-lg font-semibold">八個地方都聽完了</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                <BigButton icon={RotateCcw} onClick={() => play(0, 0)}>
                  再聽一輪
                </BigButton>
                <BigButton icon={ArrowRight} quiet onClick={() => openScene(scene.id)}>
                  去練習
                </BigButton>
              </div>
            </div>
          )}
          <VoiceTools progress={{ now: mode === "done" ? total : now, total }}>
            {mode === "going" && (
              <BigButton icon={Pause} quiet onClick={pause}>
                暫停
              </BigButton>
            )}
            {mode === "idle" && (
              <BigButton icon={Play} onClick={() => play(at, now, begun)}>
                {begun ? "繼續聽" : "開始"}
              </BigButton>
            )}
            {mode !== "done" && at + 1 < parts.length && (
              <BigButton icon={SkipForward} quiet onClick={() => play(at + 1, 0)}>
                下一段
              </BigButton>
            )}
          </VoiceTools>
          {mode !== "done" && <p className="text-sm text-muted-foreground tabular-nums">{`第 ${at + 1} 段，共 ${parts.length} 段`}</p>}
        </>
      }
    />
  );
}
