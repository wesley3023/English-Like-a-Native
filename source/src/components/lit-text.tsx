import { useVoice, wordSpans } from "@/lib/speech";
import { cn } from "@/lib/utils";

/** English text whose words light up as they are said. */
export function LitText({ text, className }: { text: string; className?: string }) {
  const at = useVoice((s) => (s.line?.text === text ? s.at : -1));
  return (
    <p lang="en" className={cn("font-story text-balance", className)}>
      {wordSpans(text).map(({ start, end }) => (
        <span key={start}>
          <span
            className={cn(
              "rounded-sm transition-colors",
              at >= start && at < end + 1 && "bg-primary text-primary-foreground shadow-[0_0_0_0.15em_var(--primary)]",
            )}
          >
            {text.slice(start, end)}
          </span>{" "}
        </span>
      ))}
    </p>
  );
}
