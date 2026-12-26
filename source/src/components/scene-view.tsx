import { Art } from "@/art/art";
import { Backdrop, type BackdropId } from "@/art/backdrops";
import { artSize } from "@/art/sizes";
import type { Patch, Spot, Thing } from "@/content/types";
import { cn } from "@/lib/utils";

const SCENE_W = 1000;
const SCENE_H = 640;

const NAMES: Record<string, string> = { mia: "Mia", ben: "Ben", rosa: "Rosa" };

export function SceneView({
  scene,
  things,
  patch,
  focus,
  held,
  onTap,
}: {
  scene: BackdropId;
  things: readonly Thing[];
  patch: Patch;
  /** The thing being talked about. */
  focus?: string | null;
  /** The thing already picked up. */
  held?: string | null;
  onTap?: (id: string) => void;
}) {
  return (
    <div
      className="scene relative w-full overflow-hidden rounded-2xl"
      style={{ aspectRatio: `${SCENE_W} / ${SCENE_H}` }}
    >
      <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} className="absolute inset-0 size-full" aria-hidden="true">
        <Backdrop id={scene} />
      </svg>
      {things.map((thing) => {
        const spot: Spot = { ...thing, ...patch[thing.id] };
        if (spot.hide) return null;
        const [aw, ah] = artSize(thing.art, spot.s);
        const h = (spot.w * ah) / aw;
        const style = {
          left: `${((spot.cx - spot.w / 2) / SCENE_W) * 100}%`,
          top: `${((spot.base - h) / SCENE_H) * 100}%`,
          width: `${(spot.w / SCENE_W) * 100}%`,
          zIndex: spot.z ?? Math.round(spot.base),
          rotate: spot.rot ? `${spot.rot}deg` : undefined,
        };
        const art = (
          <svg
            viewBox={`0 0 ${aw} ${ah}`}
            className={cn(
              "block h-auto w-full overflow-visible transition-[scale,filter] duration-300",
              focus === thing.id && "scene-focus",
              held === thing.id && "scene-held",
            )}
            aria-hidden="true"
            focusable="false"
          >
            <Art id={thing.art} state={spot.s} />
          </svg>
        );
        if (thing.decor || !onTap)
          return (
            <div key={thing.id} className="scene-thing pointer-events-none absolute" style={style}>
              {art}
            </div>
          );
        return (
          <button
            key={thing.id}
            type="button"
            lang="en"
            aria-label={thing.word ?? NAMES[thing.id] ?? thing.id}
            aria-pressed={held === thing.id}
            data-thing={thing.id}
            onClick={() => onTap(thing.id)}
            className={cn(
              "scene-thing absolute cursor-pointer rounded-lg",
              thing.hollow ? "scene-hollow" : "scene-solid",
            )}
            style={style}
          >
            {art}
          </button>
        );
      })}
    </div>
  );
}
