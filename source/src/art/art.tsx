import { memo } from "react";
import { drawCat, drawDog } from "@/art/animals";
import { bigHead, PEOPLE } from "@/art/people";
import { artSize, type ArtId } from "@/art/sizes";
import { THINGS } from "@/art/things";

/** The drawing itself, in its own coordinates. Use inside an <svg>. Drawn again only when it looks different. */
export const Art = memo(function Art({ id, state = "" }: { id: ArtId; state?: string }) {
  switch (id) {
    case "cat":
      return drawCat(state);
    case "dog":
      return drawDog(state);
    case "mia":
    case "ben":
    case "rosa":
    case "lee":
      return PEOPLE[id](state);
    case "head":
      return bigHead(state);
    default:
      return THINGS[id](state);
  }
});

/** A drawing on its own, sized by its container's width. */
export function ArtSvg({ id, state = "", className }: { id: ArtId; state?: string; className?: string }) {
  const [w, h] = artSize(id, state);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} overflow="visible" aria-hidden="true" focusable="false">
      <Art id={id} state={state} />
    </svg>
  );
}
