import { Art } from "@/art/art";
import { Backdrop, type BackdropId } from "@/art/backdrops";
import { artSize } from "@/art/sizes";
import type { Patch, Spot, Thing } from "@/content/types";
import { PEOPLE_NAMES } from "@/lib/phrases";
import { cn } from "@/lib/utils";

const SCENE_W = 1000;
const SCENE_H = 640;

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
      {onTap &&
        things.map((thing) => {
          const spot: Spot = { ...thing, ...patch[thing.id] };
          if (spot.hide || thing.decor || thing.hollow) return null;
          const [aw, ah] = artSize(thing.art, spot.s);
          return (
            <span
              key={thing.id}
              data-halo={thing.id}
              aria-hidden="true"
              className="scene-halo"
              style={{ left: `${(spot.cx / SCENE_W) * 100}%`, top: `${((spot.base - (spot.w * ah) / aw / 2) / SCENE_H) * 100}%` }}
              onClick={() => onTap(thing.as ?? thing.id)}
            />
          );
        })}
      {things.map((thing) => {
        const spot: Spot = { ...thing, ...patch[thing.id] };
        if (spot.hide) return null;
        const counts = thing.as ?? thing.id;
        const word = thing.as ? things.find((t) => t.id === thing.as)?.word : thing.word;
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
              focus === counts && "scene-focus",
              held === counts && "scene-held",
            )}
            aria-hidden="true"
            focusable="false"
          >
            <g transform={spot.flip ? `translate(${aw} 0) scale(-1 1)` : undefined}>
              <Art id={thing.art} state={spot.s} />
            </g>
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
            aria-label={word ?? PEOPLE_NAMES[thing.id] ?? thing.id}
            aria-pressed={held === counts}
            data-thing={thing.id}
            onClick={() => onTap(counts)}
            className={cn(
              "scene-thing absolute cursor-pointer rounded-lg",
              thing.hollow && "scene-hollow",
              thing.tight && "scene-tight",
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
