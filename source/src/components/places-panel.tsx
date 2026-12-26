import { SceneView } from "@/components/scene-view";
import { Panel } from "@/components/ui";
import { SCENES } from "@/content/index";
import { useProgress } from "@/lib/progress";
import { STEPS } from "@/lib/steps";
import { useUi } from "@/lib/ui-store";
import { cn } from "@/lib/utils";

/** All the places as pictures, with how far each one is. */
export function PlacesPanel() {
  const panel = useUi((s) => s.panel);
  const scene = useUi((s) => s.scene);
  const openPanel = useUi((s) => s.openPanel);
  const openScene = useUi((s) => s.openScene);
  const steps = useProgress((s) => s.records.steps);
  return (
    <Panel open={panel === "places"} onClose={() => openPanel(null)} title="去哪裡？">
      <ul className="grid grid-cols-2 gap-x-3 gap-y-4 short:grid-cols-3">
        {SCENES.map((place) => {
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
              <div aria-hidden="true">
                <SceneView scene={place.id} things={place.things} patch={{}} />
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
