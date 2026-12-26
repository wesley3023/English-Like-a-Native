import { Check } from "lucide-react";
import { sceneById } from "@/content/index";
import { useProgress } from "@/lib/progress";
import { STEPS } from "@/lib/steps";
import { useUi } from "@/lib/ui-store";
import { cn } from "@/lib/utils";

const day = new Intl.DateTimeFormat("zh-TW", { month: "numeric", day: "numeric" });

/** The pencil line drawn on the door frame every time a child has grown. */
function PencilMark({ on }: { on: string }) {
  return (
    <span className="mark-new flex items-center gap-1 text-xs">
      <svg viewBox="0 0 26 8" className="h-2 w-6.5" aria-hidden="true">
        <path d="M1 5 Q6 1 13 4 T25 3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      {on}
    </span>
  );
}

export function GrowthRuler() {
  const scene = useUi((s) => s.scene);
  const view = useUi((s) => s.view);
  const openView = useUi((s) => s.openView);
  const steps = useProgress((s) => s.records.steps);

  return (
    <nav aria-label={`${sceneById(scene).name}的七個步驟`} className="flex min-w-0 lg:h-[min(calc(100dvh-6.5rem),38rem)] short:h-[calc(100dvh-4.25rem)]">
      <ol className="grid w-full grid-cols-7 gap-1 lg:flex lg:flex-col-reverse lg:gap-0 short:grid-cols-1 short:grid-rows-7 short:gap-0.5">
        {STEPS.map((step, i) => {
          const active = view === step.id;
          const at = steps[`${scene}:${step.id}`];
          const Icon = step.icon;
          return (
            <li key={step.id} className="flex min-w-0 lg:min-h-14 lg:flex-1">
              <span
                className={cn(
                  "hidden w-12 shrink-0 lg:door-frame lg:block",
                  i === 0 && "rounded-b-lg",
                  i === STEPS.length - 1 && "rounded-t-lg",
                )}
                aria-hidden="true"
              >
                <span className="door-year flex size-full items-end pb-1 pl-6 text-sm leading-none font-medium tabular-nums">{i}</span>
              </span>
              <button
                type="button"
                aria-current={active ? "step" : undefined}
                onClick={() => openView(step.id)}
                className={cn(
                  "relative flex min-h-14 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-0.5 py-1.5 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:ml-2 lg:min-h-12 lg:flex-row lg:justify-start lg:gap-2 lg:self-end lg:px-3 lg:text-base short:min-h-0 short:flex-row short:justify-start short:gap-1.5 short:px-2 short:py-0 short:text-sm",
                  active ? "bg-primary text-primary-foreground" : "hover:bg-accent",
                )}
              >
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                <span className="font-medium whitespace-nowrap">{step.name}</span>
                <span className="sr-only">{`，${step.age}${at ? "，做過了" : ""}`}</span>
                {at ? (
                  <>
                    <span className="ml-auto hidden lg:block">
                      <PencilMark on={day.format(at)} />
                    </span>
                    <Check
                      className="absolute top-0.5 right-0.5 size-4 rounded-full border border-background bg-primary p-0.5 text-primary-foreground lg:hidden"
                      strokeWidth={4}
                      aria-hidden="true"
                    />
                  </>
                ) : null}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
