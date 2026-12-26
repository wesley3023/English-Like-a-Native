import { Art } from "@/art/art";
import { Backdrop, type BackdropId } from "@/art/backdrops";
import { artSize } from "@/art/sizes";
import type { Pic, Placed } from "@/content/types";
import { cn } from "@/lib/utils";

const W = 400;
const H = 300;
/** Extra room on each side when a picture fills the stage (same shape as the scenes). */
const SIDE = 34.375;

function PlacedArt({ item }: { item: Placed }) {
  const [aw, ah] = artSize(item.a, item.s);
  const k = item.w / aw;
  const h = ah * k;
  const x = item.cx - item.w / 2;
  const y = item.base - h;
  const turn = item.rot ? `rotate(${item.rot} ${item.cx} ${y + h / 2}) ` : "";
  const flip = item.flip ? `translate(${item.w} 0) scale(-1 1) ` : "";
  return (
    <g transform={`${turn}translate(${x} ${y}) ${flip}scale(${k})`}>
      <Art id={item.a} state={item.s} />
    </g>
  );
}

/** One picture from the course. `wide` fills the stage; without it the picture is a 4:3 card. */
export function PicView({ pic, wide = false, className }: { pic: Pic; wide?: boolean; className?: string }) {
  const [cx, cy, cw] = pic.crop ?? [0, 0, 1000];
  const k = W / cw;
  return (
    <svg
      viewBox={wide ? `${-SIDE} 0 ${W + SIDE * 2} ${H}` : `0 0 ${W} ${H}`}
      role="img"
      aria-label={pic.alt}
      className={cn("block h-auto w-full", className)}
    >
      {pic.bg.startsWith("#") ? (
        <>
          <rect x={-SIDE} width={W + SIDE * 2} height={H} fill={pic.bg} />
          <rect x={-SIDE} y={H * 0.68} width={W + SIDE * 2} height={H * 0.32} fill="#2A1E12" opacity={0.05} />
        </>
      ) : (
        <g transform={`scale(${k}) translate(${-cx} ${-cy})`}>
          <Backdrop id={pic.bg as BackdropId} />
        </g>
      )}
      {pic.items.map((item, i) =>
        "a" in item ? (
          <PlacedArt key={i} item={item} />
        ) : (
          <path
            key={i}
            d={item.d}
            fill={item.fill ?? "none"}
            stroke={item.c}
            strokeWidth={item.sw}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={item.dash}
          />
        ),
      )}
    </svg>
  );
}
