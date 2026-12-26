import { useRef, useState } from "react";
import { ClipboardCopy, ClipboardPaste, Download, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui";
import { APPLE_TOUCH } from "@/lib/device";
import { addBackup, backupText, readBackup, useProgress } from "@/lib/progress";

/** The day on this device, for the file name. */
const today = () => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
};

type Box = { kind: "copy" | "paste"; text: string } | null;

/** Take the progress to another browser, or to the home screen version. */
export function Backup() {
  const [note, setNote] = useState("");
  const [box, setBox] = useState<Box>(null);
  const picker = useRef<HTMLInputElement>(null);

  const save = async () => {
    const file = new File([backupText()], `english-like-a-native-${today()}.txt`, { type: "text/plain" });
    // An iPhone keeps files through its share sheet.
    if (APPLE_TOUCH && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
        setNote("備份檔已經交給你選的 App。");
      } catch (e) {
        if (!(e instanceof DOMException && e.name === "AbortError")) setNote("存不了檔案，改用「複製」試試。");
      }
      return;
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
    setNote(`已下載 ${file.name}。`);
  };

  const copy = async () => {
    const text = backupText();
    try {
      await navigator.clipboard.writeText(text);
      setBox(null);
      setNote("已複製。到另一個瀏覽器的設定按「貼上」。");
    } catch {
      setBox({ kind: "copy", text });
      setNote("瀏覽器不讓這一頁直接複製，請選取下面的文字自己複製。");
    }
  };

  const restore = (text: string) => {
    const from = readBackup(text);
    if (!from) {
      setNote("這不是這個工具的備份，進度沒有變動。");
      return;
    }
    addBackup(from);
    const { records, problem } = useProgress.getState();
    const got = Object.values(records.words).filter((w) => w.got > 0).length;
    setBox(null);
    setNote(problem === "none" ? `讀回來了。現在聽懂 ${got} 個詞、聽過 ${records.lines} 句。` : "讀到了，但存不進這個瀏覽器。");
  };

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-medium">備份進度</h3>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" className="min-h-11" onClick={() => void save()}>
          <Download aria-hidden="true" />
          存成檔案
        </Button>
        <Button variant="outline" className="min-h-11" onClick={() => void copy()}>
          <ClipboardCopy aria-hidden="true" />
          複製
        </Button>
      </div>
      <h3 className="mt-2 text-sm font-medium">讀回備份</h3>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" className="min-h-11" onClick={() => picker.current?.click()}>
          <FolderOpen aria-hidden="true" />
          選檔案
        </Button>
        <Button
          variant="outline"
          className="min-h-11"
          aria-expanded={box?.kind === "paste"}
          onClick={() => {
            setNote("");
            setBox(box?.kind === "paste" ? null : { kind: "paste", text: "" });
          }}
        >
          <ClipboardPaste aria-hidden="true" />
          貼上
        </Button>
      </div>
      <input
        ref={picker}
        type="file"
        accept=".txt,.json,text/plain,application/json"
        aria-label="選備份檔案"
        className="hidden"
        onChange={(e) => {
          const [file] = e.target.files ?? [];
          // The same file can be picked again.
          e.target.value = "";
          if (file) void file.text().then(restore, () => setNote("讀不到這個檔案，進度沒有變動。"));
        }}
      />
      {box && (
        <div className="flex flex-col items-start gap-2">
          <label htmlFor="backup-text" className="text-sm">
            {box.kind === "paste" ? "把備份的文字貼在這裡" : "備份的文字"}
          </label>
          <textarea
            id="backup-text"
            rows={4}
            spellCheck={false}
            autoCapitalize="off"
            autoFocus
            readOnly={box.kind === "copy"}
            value={box.text}
            onChange={(e) => setBox({ kind: "paste", text: e.target.value })}
            onFocus={(e) => box.kind === "copy" && e.target.select()}
            className="w-full rounded-md border border-control-border bg-background p-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          />
          {box.kind === "paste" && (
            <Button className="min-h-11 aria-disabled:opacity-50" aria-disabled={!box.text.trim() || undefined} onClick={() => box.text.trim() && restore(box.text)}>
              讀回
            </Button>
          )}
        </div>
      )}
      <p role="status" className="text-sm empty:hidden">
        {note}
      </p>
      <p className="text-sm text-muted-foreground">讀回時會和現在的進度合併，不會蓋掉。</p>
    </div>
  );
}
