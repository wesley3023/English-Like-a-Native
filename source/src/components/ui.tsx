import { useEffect, useId, useRef, type ComponentProps, type ReactNode } from "react";
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LOOKS = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "bg-secondary text-foreground hover:bg-secondary/80",
  outline: "border bg-background shadow-xs hover:bg-accent",
  ghost: "hover:bg-accent",
} as const;

const SIZES = {
  default: "h-9 px-4 py-2 has-[>svg]:px-3",
  sm: "h-8 gap-1.5 px-3 has-[>svg]:px-2.5",
  "icon-lg": "size-10",
} as const;

export function Button({
  variant = "default",
  size = "default",
  className,
  ...rest
}: ComponentProps<"button"> & { variant?: keyof typeof LOOKS; size?: keyof typeof SIZES }) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors forced-colors:border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        LOOKS[variant],
        SIZES[size],
        className,
      )}
      {...rest}
    />
  );
}

/** Read out when its text changes; nothing to see. */
export function LiveStatus({ children }: { children: ReactNode }) {
  return (
    <p role="status" className="sr-only">
      {children}
    </p>
  );
}

/** Something to open only when it is wanted. */
export function Fold({ label, framed = false, children }: { label: string; framed?: boolean; children: ReactNode }) {
  return (
    <details className={cn("group/fold", framed && "rounded-xl border")}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-3 text-sm font-medium hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown className="size-4 shrink-0 transition-transform group-open/fold:rotate-180" aria-hidden="true" />
      </summary>
      {children}
    </details>
  );
}

export function Switch({ id, checked, onChange }: { id: string; checked: boolean; onChange: (on: boolean) => void }) {
  return <input id={id} type="checkbox" role="switch" className="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />;
}

/** Keeps a browser dialog in step with `open`. */
function useModal(open: boolean) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = box.current;
    if (!dialog || dialog.open === open) return;
    if (open) dialog.showModal();
    else dialog.close();
  }, [open]);
  return box;
}

/** A sheet on the right. Esc, the cross and a click outside all close it. */
export function Panel({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const box = useModal(open);
  const heading = useId();
  return (
    <dialog
      ref={box}
      aria-labelledby={heading}
      onClose={(e) => {
        // A question inside the panel closes on its own.
        if (e.target === e.currentTarget) onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="panel"
    >
      {open && (
        <div className="flex min-h-full flex-col">
          <div className="flex items-center justify-between p-4">
            <h2 id={heading} className="text-lg font-semibold">
              {title}
            </h2>
            <Button variant="ghost" size="icon-lg" aria-label="關閉" onClick={onClose}>
              <X aria-hidden="true" />
            </Button>
          </div>
          <div className="px-4 pb-6">{children}</div>
        </div>
      )}
    </dialog>
  );
}

/** One question with two answers, for things that cannot be undone. */
export function AskFirst({
  open,
  title,
  text,
  yes,
  onYes,
  onNo,
}: {
  open: boolean;
  title: string;
  text: string;
  yes: string;
  onYes: () => void;
  onNo: () => void;
}) {
  const box = useModal(open);
  const heading = useId();
  const body = useId();
  return (
    <dialog ref={box} role="alertdialog" aria-labelledby={heading} aria-describedby={body} onClose={onNo} className="ask">
      <h2 id={heading} className="text-lg font-semibold">
        {title}
      </h2>
      <p id={body} className="mt-2 text-sm text-muted-foreground">
        {text}
      </p>
      <div className="mt-4 flex justify-end gap-2">
        <Button variant="outline" className="min-h-11" onClick={onNo}>
          取消
        </Button>
        <Button className="min-h-11" onClick={onYes}>
          {yes}
        </Button>
      </div>
    </dialog>
  );
}
