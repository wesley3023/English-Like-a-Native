import { HardDrive } from "lucide-react";
import { ArtSvg } from "@/art/art";
import { APPLE_TOUCH, ON_HOME_SCREEN } from "@/lib/device";
import { sayOnce } from "@/lib/say-once";
import { Panel } from "@/components/ui";
import { SCENES, WORDS } from "@/content/index";
import { useProgress } from "@/lib/progress";
import { useUi } from "@/lib/ui-store";
import { cn } from "@/lib/utils";

const LINES = SCENES.reduce((n, s) => n + s.says.length, 0);
const STAGES = ["聽過", "聽懂", "隔天還記得", "會讀"] as const;

export function StorageNote() {
  return (
    <details className="text-sm">
      <summary className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-ring">
        <HardDrive className="size-4 shrink-0" aria-hidden="true" />
        進度存在這個瀏覽器
      </summary>
      <p className="pb-2 pl-6 leading-relaxed text-muted-foreground">
        不會分享給別人，也不會同步到其他瀏覽器或裝置。用同一個瀏覽器設定檔的人看得到；清除瀏覽資料後，進度就沒有了。
        {APPLE_TOUCH && !ON_HOME_SCREEN && "很久沒打開這一頁時，iPhone 的瀏覽器也可能自動清掉。"}
        可以在「設定」備份。
      </p>
    </details>
  );
}

export function WordsPanel() {
  const panel = useUi((s) => s.panel);
  const openPanel = useUi((s) => s.openPanel);
  const records = useProgress((s) => s.records);
  const has = (key: "got" | "read") => WORDS.filter((w) => (records.words[w.id]?.[key] ?? 0) > 0).length;
  const numbers = [
    { label: "聽過的句子", value: `${records.lines}` },
    { label: "聽懂的詞", value: `${has("got")} / ${WORDS.length}` },
    { label: "說過的句子", value: `${Object.keys(records.said).length} / ${LINES}` },
    { label: "會讀的詞", value: `${has("read")} / ${WORDS.length}` },
  ];
  return (
    <Panel open={panel === "words"} onClose={() => openPanel(null)} title="我的英語">
        <div className="flex flex-col gap-5">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
            {numbers.map((n) => (
              <div key={n.label} className="border-t pt-2">
                <dt className="text-sm text-muted-foreground">{n.label}</dt>
                <dd className="text-2xl font-semibold tabular-nums">{n.value}</dd>
              </div>
            ))}
          </dl>
          <StorageNote />
          <p className="text-sm text-muted-foreground">每個詞下面四格，由左到右：{STAGES.join("、")}。</p>
          {SCENES.map((scene) => (
            <section key={scene.id} aria-label={scene.name} className="[contain-intrinsic-size:auto_24rem] [content-visibility:auto]">
              <h3 className="mb-2 text-base font-medium">{scene.name}</h3>
              <ul className="grid grid-cols-4 gap-2">
                {WORDS.filter((w) => w.scene === scene.id).map((w) => {
                  const r = records.words[w.id];
                  const stages = [r?.heard, r?.got, r?.kept, r?.read].map((n) => (n ?? 0) > 0);
                  const understood = stages[1];
                  const reached = STAGES.filter((_, i) => stages[i]);
                  return (
                    <li key={w.id} className="min-w-0">
                      <button
                        type="button"
                        onClick={() => sayOnce(w.lines[0])}
                        className="flex w-full flex-col items-center gap-1 rounded-xl p-1 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        <span className="relative aspect-square w-full rounded-lg bg-paper">
                          <span className="absolute inset-2">
                            <ArtSvg id={w.art} state={w.state} className="size-full" />
                          </span>
                        </span>
                        <span lang={understood ? "en" : undefined} className={cn("min-h-5 text-sm break-words", understood && "font-story")}>
                          {understood ? w.word : <span className="sr-only">還沒聽懂的詞，按一下聽</span>}
                        </span>
                        <span className="grid w-full grid-cols-4 gap-0.5" aria-hidden="true">
                          {stages.map((on, i) => (
                            <span key={i} className={cn("h-1.5 rounded-full border border-control-border", on && "border-primary bg-primary")} />
                          ))}
                        </span>
                        <span className="sr-only">{reached.length ? reached.join("、") : "還沒聽過"}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
    </Panel>
  );
}
