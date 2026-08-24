import { useState } from "react";
import JSZip from "jszip";
import { THEME_FILES, THEME_FOLDER, ZIP_FILENAME, BINARY_ASSETS } from "../lib/theme";
import { IconDownload, IconCheck } from "./icons";
import { useToast } from "../lib/store";

type Variant = "ghost" | "primary" | "footer";

export function DownloadThemeButton({ variant = "ghost", full = false }: { variant?: Variant; full?: boolean }) {
  const [state, setState] = useState<"idle" | "building" | "done">("idle");
  const toast = useToast();

  const onDownload = async () => {
    if (state === "building") return;
    setState("building");
    try {
      const zip = new JSZip();
      const root = zip.folder(THEME_FOLDER);
      if (!root) throw new Error("zip");
      THEME_FILES.forEach((f) => root.file(f.path, f.content));

      // دارایی‌های باینری (فونت‌های لوکال + تصویر Hero) — در صورت دسترس‌بودن.
      let binaries = 0;
      for (const asset of BINARY_ASSETS) {
        try {
          const res = await fetch(asset.url);
          if (res.ok) {
            root.file(asset.path, await res.arrayBuffer());
            binaries += 1;
          }
        } catch {
          /* این فایل حذف می‌شود؛ قالب فال‌بک خودش را دارد. */
        }
      }

      const blob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 9 },
      });

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = ZIP_FILENAME;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);

      setState("done");
      toast.push({
        kind: "success",
        title: "قالب وردپرس آماده شد",
        desc:
          `${THEME_FILES.length} فایل متنی` +
          (binaries > 0 ? ` + ${binaries} دارایی (فونت لوکال و تصویر Hero) — ` : " — ") +
          "شامل functions، inc، قالب‌ها، Design System و پنل تنظیمات",
      });
      window.setTimeout(() => setState("idle"), 2400);
    } catch {
      setState("idle");
      toast.push({ kind: "error", title: "خطا در ساخت فایل ZIP", desc: "دوباره تلاش کنید." });
    }
  };

  const compact = variant === "footer";
  const base =
    "inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold transition-all duration-200 active:scale-[0.98] cursor-pointer " +
    (compact ? "min-h-9 px-4 text-[0.8125rem] " : "min-h-12 px-6 text-[0.9375rem] ") +
    (full ? "w-full " : "") +
    (variant === "primary"
      ? "bg-pine text-cream hover:bg-pine-deep "
      : variant === "footer"
        ? "border border-cream/25 bg-transparent text-cream/80 hover:border-saffron hover:text-saffron "
        : "border border-line bg-cream hover:border-ink/40 text-ink ");

  return (
    <button
      type="button"
      onClick={onDownload}
      disabled={state === "building"}
      className={base + (state === "building" ? "opacity-70 " : "")}
      aria-live="polite"
    >
      {state === "building" ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />
      ) : state === "done" ? (
        <IconCheck className="h-4 w-4 text-moss" />
      ) : (
        <IconDownload className="h-4 w-4" />
      )}
      <span>
        {state === "building" ? "در حال ساخت ZIP..." : state === "done" ? "دانلود شد" : "دانلود قالب وردپرس (ZIP)"}
      </span>
    </button>
  );
}
