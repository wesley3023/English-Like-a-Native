import type { ReactNode } from "react";
import { ChevronDown, Headphones, Repeat, Settings2, Sprout } from "lucide-react";
import { ArtSvg } from "@/art/art";
import { PlacesPanel } from "@/components/places-panel";
import { SettingsPanel } from "@/components/settings-panel";
import { Button } from "@/components/ui";
import { WordsPanel } from "@/components/words-panel";
import { sceneById } from "@/content/index";
import { dueWords } from "@/lib/due";
import { useProgress } from "@/lib/progress";
import { useUi } from "@/lib/ui-store";
import { cn } from "@/lib/utils";

const tab =
  "flex min-h-11 items-center gap-1.5 rounded-full px-2 text-sm whitespace-nowrap min-[385px]:px-3 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-4 sm:text-base";

function Places() {
  const scene = useUi((s) => s.scene);
  const view = useUi((s) => s.view);
  const openView = useUi((s) => s.openView);
  const openPanel = useUi((s) => s.openPanel);
  const due = useProgress((s) => dueWords(s.records, Date.now()).length);
  const again = view === "again";
  const all = view === "all";
  return (
    <nav aria-label="地方" className="min-w-0">
      <ul className="flex items-center gap-1">
        <li>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-current={again || all ? undefined : "page"}
            onClick={() => openPanel("places")}
            className={cn(tab, again || all ? "hover:bg-accent" : "bg-foreground text-background")}
          >
            {sceneById(scene).name}
            <span className="sr-only">，換地方</span>
            <ChevronDown className="size-4" aria-hidden="true" />
          </button>
        </li>
        <li>
          <button
            type="button"
            aria-current={again ? "page" : undefined}
            onClick={() => openView("again")}
            className={cn(tab, again ? "bg-foreground text-background" : "hover:bg-accent")}
          >
            <Repeat className="hidden size-4 min-[385px]:block" aria-hidden="true" />
            再遇見
            {due > 0 && (
              <span className="grid min-w-5 place-items-center rounded-full bg-primary px-1.5 text-xs leading-5 text-primary-foreground">
                {due}
                <span className="sr-only">個詞</span>
              </span>
            )}
          </button>
        </li>
        {/* On a narrow phone it is in the list of places. */}
        <li className="max-sm:hidden">
          <button
            type="button"
            aria-current={all ? "page" : undefined}
            onClick={() => !all && openView("all", true)}
            className={cn(tab, all ? "bg-foreground text-background" : "hover:bg-accent")}
          >
            <Headphones className="size-4" aria-hidden="true" />
            一直聽
          </button>
        </li>
      </ul>
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const openPanel = useUi((s) => s.openPanel);
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#work"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        跳到練習
      </a>
      <header className="border-b">
        <div className="mx-auto flex w-full max-w-[90rem] items-center gap-x-2 px-3 py-2 sm:gap-x-5 sm:px-5 short:gap-x-3 short:py-0.5">
          <div className="flex items-center gap-2 max-[359px]:hidden">
            <ArtSvg id="wug" className="size-9 shrink-0" />
            <span className="text-base font-semibold max-sm:sr-only short:max-md:sr-only">像母語者一樣學英語</span>
          </div>
          <Places />
          <div className="ml-auto flex gap-1">
            <Button variant="ghost" className="min-h-11 px-3" aria-label="我的英語" onClick={() => openPanel("words")}>
              <Sprout className="size-5" aria-hidden="true" />
              <span className="hidden lg:inline">我的英語</span>
            </Button>
            <Button variant="ghost" className="min-h-11 px-3" aria-label="設定" onClick={() => openPanel("settings")}>
              <Settings2 className="size-5" aria-hidden="true" />
              <span className="hidden lg:inline">設定</span>
            </Button>
          </div>
        </div>
      </header>
      <PlacesPanel />
      <main className="flex flex-1 flex-col">
        {children}
      </main>
      <WordsPanel />
      <SettingsPanel />
    </div>
  );
}
