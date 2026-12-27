import { memo, useEffect, useState } from "react";
import { Headphones } from "lucide-react";
import { SceneView } from "@/components/scene-view";
import { Panel } from "@/components/ui";
import { SCENES } from "@/content/index";
import type { SceneData } from "@/content/types";
import { useProgress } from "@/lib/progress";
import { STEPS } from "@/lib/steps";
import { useUi } from "@/lib/ui-store";
import { cn } from "@/lib/utils";

const AS_IT_IS = {};
const Picture = memo(({ place }: { place: SceneData }) => <SceneView scene={place.id} things={place.things} patch={AS_IT_IS} />);

/** How many pictures to draw: one more every moment, so the list itself opens at once. */
function useOneByOne(open: boolean): number {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!open) {
      setCount(0);
      return;
    }
    if (count >= SCENES.length) return;
    const timer = setTimeout(() => setCount(count + 1), 16);
    return () => clearTimeout(timer);
  }, [open, count]);
  return count;
}

/** All the places as pictures, with how far each one is. */
export function PlacesPanel() {
  const panel = useUi((s) => s.panel);
  const scene = useUi((s) => s.scene);
  const openPanel = useUi((s) => s.openPanel);
  const openScene = useUi((s) => s.openScene);
  const openView = useUi((s) => s.openView);
  const steps = useProgress((s) => s.records.steps);
  const drawn = useOneByOne(panel === "places");
  return (
    <Panel open={panel === "places"} onClose={() => openPanel(null)} title="去哪裡？">
      <button
        type="button"
        onClick={() => openView("all", true)}
        className="mb-4 flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-2xl border bg-card px-4 py-2.5 text-left transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <Headphones className="size-6 shrink-0 text-primary" aria-hidden="true" />
        <span>
          <span className="block text-base font-medium">一直聽</span>
          <span className="block text-sm text-muted-foreground">不用動手，八個地方和故事輪流說</span>
        </span>
      </button>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-4 short:grid-cols-3">
        {SCENES.map((place, i) => {
          const done = STEPS.map((step) => Boolean(steps[`${place.id}:${step.id}`]));
          const count = done.filter(Boolean).length;
          const here = place.id === scene;
          return (
            <li
              key={place.id}
              className={cn(
                "relative min-w-0 rounded-3xl border-2 border-transparent p-1 transition-colors hover:bg-accent has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-2 has-[button:focus-visible]:outline-ring",
                here && "border-primary",
              )}
            >
              <div className="aspect-[1000/640] rounded-2xl bg-paper" aria-hidden="true">
                {i < drawn && <Picture place={place} />}
              </div>
              <div className="px-1.5 pt-1.5 pb-1">
                <div className="flex items-baseline justify-between gap-2">
                  <button
                    type="button"
                    aria-current={here ? "page" : undefined}
                    onClick={() => openScene(place.id)}
                    className="cursor-pointer text-base font-medium outline-none after:absolute after:inset-0 after:content-['']"
                  >
                    {place.name}
                    <span className="sr-only">{`，七步做過 ${count} 步`}</span>
                  </button>
                  <span className="text-sm text-muted-foreground tabular-nums" aria-hidden="true">
                    {count} / {STEPS.length}
                  </span>
                </div>
                <div className="mt-1.5 grid grid-cols-7 gap-0.5" aria-hidden="true">
                  {done.map((on, i) => (
                    <span key={i} className={cn("h-1.5 rounded-full border border-control-border", on && "border-primary bg-primary")} />
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
