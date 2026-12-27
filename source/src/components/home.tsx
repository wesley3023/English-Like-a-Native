import { useEffect, useRef } from "react";
import { TriangleAlert } from "lucide-react";
import { GrowthRuler } from "@/components/growth-ruler";
import { AgainStep } from "@/components/steps/again-step";
import { AllStep } from "@/components/steps/all-step";
import { DoStep } from "@/components/steps/do-step";
import { ListenStep } from "@/components/steps/listen-step";
import { NoticeStep } from "@/components/steps/notice-step";
import { ReadStep } from "@/components/steps/read-step";
import { SayStep } from "@/components/steps/say-step";
import { StoryStep } from "@/components/steps/story-step";
import { TalkStep } from "@/components/steps/talk-step";
import { sceneById } from "@/content/index";
import type { SceneData } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { useVoice } from "@/lib/speech";
import { useUi, type View } from "@/lib/ui-store";

function Lesson({ scene, view }: { scene: SceneData; view: View }) {
  switch (view) {
    case "listen":
      return <ListenStep scene={scene} />;
    case "do":
      return <DoStep scene={scene} />;
    case "say":
      return <SayStep scene={scene} />;
    case "notice":
      return <NoticeStep scene={scene} />;
    case "talk":
      return <TalkStep scene={scene} />;
    case "story":
      return <StoryStep scene={scene} />;
    case "read":
      return <ReadStep scene={scene} />;
    case "again":
      return <AgainStep />;
    case "all":
      return <AllStep />;
  }
}

export function Home() {
  const scene = useUi((s) => s.scene);
  const view = useUi((s) => s.view);
  const voice = useProgress((s) => s.records.voice);
  const problem = useProgress((s) => s.problem);

  useEffect(() => {
    useVoice.setState({ preferred: voice });
  }, [voice]);

  // The tour walks through the places by itself; everything else belongs to one place.
  const lesson = view === "all" || view === "again" ? view : `${scene}:${view}`;

  // A new step starts at the top, with the keyboard already there.
  const shown = useRef(lesson);
  useEffect(() => {
    if (shown.current === lesson) return;
    shown.current = lesson;
    window.scrollTo({ top: 0 });
    document.getElementById("work")?.focus({ preventScroll: true });
  }, [lesson]);

  return (
    <div className="mx-auto grid w-full max-w-[90rem] gap-3 px-3 py-3 sm:px-5 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-6 lg:py-5 short:grid-cols-[5.25rem_minmax(0,1fr)] short:py-2">
      <GrowthRuler />
      <section id="work" tabIndex={-1} aria-label="練習" className="min-w-0 outline-none">
        {problem !== "none" && (
          <p role="alert" className="mb-3 flex items-start gap-2 rounded-xl border border-control-border p-3 text-sm">
            <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {problem === "unsaved"
              ? "最新的進度沒有存進這個瀏覽器。先別關掉這一頁，以免遺失。"
              : "讀不到之前存的進度，原本的資料沒有更動。這次的進度只保留到關掉這一頁為止。"}
          </p>
        )}
        <Lesson key={lesson} scene={sceneById(scene)} view={view} />
      </section>
    </div>
  );
}
