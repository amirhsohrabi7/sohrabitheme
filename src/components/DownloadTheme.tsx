import { useState } from "react";
import JSZip from "jszip";
import { THEME_FILES, THEME_FOLDER, ZIP_FILENAME } from "../lib/wpTheme";
import { IconDownload, IconCheck, IconBox } from "./icons";
import { useToast } from "../lib/store";

export function DownloadThemeButton({
  variant = "ghost",
  full = false,
}: {
  variant?: "ghost" | "primary" | "dark" | "footer";
  full?: boolean;
}) {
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
        title: "قالب آمادهٔ نصب دانلود شد",
        desc: `${THEME_FILES.length} فایل — شامل تمپلیت‌های WooCommerce، theme.json و راهنمای نصب`,
      });
      window.setTimeout(() => setState("idle"), 2400);
    } catch {
      setState("idle");
      toast.push({ kind: "error", title: "خطا در ساخت فایل ZIP", desc: "دوباره تلاش کنید." });
    }
  };

  const base =
    "inline-flex items-center justify-center gap-2 min-h-12 rounded-[10px] px-6 font-semibold text-[0.9375rem] transition-all duration-200 active:scale-[0.98] cursor-pointer " +
    (full ? "w-full " : "") +
    (variant === "primary"
      ? "bg-pine text-cream hover:bg-pine-deep "
      : variant === "dark"
        ? "bg-night text-cream hover:opacity-90 "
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
        {state === "building" ? "در حال ساخت ZIP..." : state === "done" ? "دانلود شد" : "دانلود قالب WordPress (ZIP)"}
      </span>
    </button>
  );
}

export function ThemePackageCard() {
  return (
    <div className="rounded-[14px] border border-line bg-cream p-6 sm:p-8 shadow-[0_1px_2px_rgb(41_35_26/0.04)]">
      <div className="flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[10px] bg-sand text-pine">
          <IconBox className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-xl text-ink">بستهٔ نصبی قالب WordPress</h3>
          <p className="mt-1 text-sm leading-7 text-ink-soft">
            همان Design System این فروشگاه، به‌صورت تم اختصاصی WooCommerce: تمپلیت‌های PHP، فایل‌های cart و checkout
            ایزوله، theme.json، CSS کامل و راهنمای نصب فارسی — آمادهٔ بارگذاری در پیشخوان وردپرس.
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-soft">
            <li>• {String(THEME_FILES.length).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d])} فایل قالب</li>
            <li>• RTL-first</li>
            <li>• بدون وابستگی به jQuery</li>
            <li>• سازگار با WooCommerce</li>
          </ul>
          <div className="mt-5">
            <DownloadThemeButton variant="primary" />
          </div>
        </div>
      </div>
    </div>
  );
}
