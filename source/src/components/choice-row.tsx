import { PicView } from "@/components/pic-view";
import type { Pic } from "@/content/types";
import { cn } from "@/lib/utils";

/** Three pictures to choose from. The right one lights up afterwards. */
export function ChoiceRow({
  pics,
  onPick,
  lit,
  fill = true,
}: {
  pics: readonly Pic[];
  onPick?: (index: number) => void;
  lit?: number;
  /** Take up the whole stage. */
  fill?: boolean;
}) {
  return (
    <div className={cn("grid grid-cols-2 sm:grid-cols-3", fill ? "stage-cards" : "gap-2 p-2 sm:gap-3 sm:p-3")}>
      {pics.map((pic, i) => (
        <button
          key={i}
          type="button"
          aria-disabled={!onPick || undefined}
          onClick={() => onPick?.(i)}
          className={cn(
            "overflow-hidden rounded-xl border-4 border-transparent transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring",
            onPick && "hover:border-control-border",
            lit === i && "border-primary",
          )}
        >
          <PicView pic={pic} />
        </button>
      ))}
    </div>
  );
}
