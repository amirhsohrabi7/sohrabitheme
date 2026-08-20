import { useState } from "react";
import { HERO_IMAGE } from "../data/catalog";
import { useToast } from "../lib/store";
import { IconClock, IconMail, IconPhone, IconPin, IconSend } from "../components/icons";
import { Button, SectionHead } from "../components/ui";
import { ThemePackageCard } from "../components/DownloadTheme";

/* ─── About ────────────────────────────────────────────────────────── */
export const AboutPage = () => (
  <div className="container-content py-12 sm:py-16">
    <p className="flex items-center gap-2 text-xs font-bold text-saffron"><span className="inline-block h-[3px] w-6 rounded-full bg-saffron" />داستان ما</p>
    <h1 className="display mt-2 max-w-2xl text-[2.2rem] leading-[1.35] text-ink sm:text-[2.8rem]">
      از دکهٔ راستهٔ عطارها تا سفرهٔ شما
    </h1>

    <div className="mt-10 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="relative">
        <img src={HERO_IMAGE} alt="ادویه‌های تازهٔ ادویه‌سرای سهرابی" width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full rounded-[2rem] border border-line object-cover shadow-(--shadow-lift)" />
        <span className="absolute -bottom-5 right-6 rounded-xl bg-pine px-5 py-3 text-sm font-bold text-cream shadow-(--shadow-float)">از ۱۳۴۲، بی‌وقفه</span>
      </div>
      <div className="space-y-5 text-[0.92rem] leading-8 text-ink-soft">
        <p>
          سال ۱۳۴۲، حاج‌اسماعیل سهرابی در راستهٔ عطارهای بازار بزرگ تهران یک دکهٔ دو متری اجاره کرد و رویش نوشت: <b className="text-ink">«ادویهٔ تازه، وگرنه مفت نمی‌ارزد.»</b> همان جمله هنوز قانون اول مغازه است.
        </p>
        <p>
          نسل دوم، آسیاب سنگیِ آرام را آورد تا ادویه نسوزد؛ نسل سوم آزمایش خلوص هر محموله را. ما هیچ‌وقت دنبال بزرگ‌شدن نبودیم — دنبال این بودیم زردچوبه‌ای که می‌فروشیم، واقعاً زردچوبه باشد.
        </p>
        <p>
          حالا همان دکه، آنلاین شده. هر هفته فقط به‌اندازهٔ فروش آسیاب می‌کنیم، تاریخ آسیاب را روی بسته می‌زنیم و اگر از عطرش راضی نبودید، تا ۷ روز بدون سؤال پس می‌گیریم.
        </p>
        <ol className="mt-8 space-y-4 border-r-2 border-saffron/40 pr-6">
          {[
            ["۱۳۴۲", "افتتاح دکهٔ دو متری در راستهٔ عطارها"],
            ["۱۳۷۸", "نسل دوم؛ ورود آسیاب سنگی آرام به کارگاه"],
            ["۱۳۹۶", "شروع آزمایش خلوص برای هر محمولهٔ ورودی"],
            ["۱۴۰۲", "راه‌اندازی فروشگاه آنلاین؛ بازار به خانهٔ شما آمد"],
          ].map(([y, t]) => (
            <li key={y} className="relative">
              <span className="absolute -right-[1.9rem] top-1.5 h-3 w-3 rounded-full border-2 border-saffron bg-paper" />
              <p className="price-num text-sm font-bold text-pine">{y}</p>
              <p className="text-[0.85rem] text-ink">{t}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>

    <div className="mt-16 grid gap-4 sm:grid-cols-3">
      {[
        { t: "تازه یا هیچ", d: "ادویه‌ای که تاریخ آسیابش بیشتر از یک هفته باشد، وارد قفسه نمی‌شود." },
        { t: "خلوصِ اثبات‌شده", d: "نتیجهٔ آزمایش هر محموله منتشر می‌شود؛ بدون رنگ، بدون آرد، بدون اسانس." },
        { t: "قولِ ساده", d: "راضی نبودید، تا ۷ روز پس می‌گیریم. بدون فرم و بدون سؤال." },
      ].map((v, i) => (
        <div key={i} className="rounded-2xl border border-line bg-cream p-6">
          <p className="price-num text-2xl text-saffron">{["۱", "۲", "۳"][i]}</p>
          <h3 className="display mt-2 text-lg text-ink">{v.t}</h3>
          <p className="mt-2 text-[0.82rem] leading-7 text-ink-soft">{v.d}</p>
        </div>
      ))}
    </div>

    <div className="mt-12">
      <ThemePackageCard />
    </div>
  </div>
);

/* ─── Contact ──────────────────────────────────────────────────────── */
export const ContactPage = () => {
  const toast = useToast();
  const [form, setForm] = useState({ name: "", phone: "", msg: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 3) errs.name = "نام را کامل وارد کنید.";
    if (form.phone.trim().length < 5) errs.phone = "شمارهٔ تماس را وارد کنید تا بتوانیم پاسخ دهیم.";
    if (form.msg.trim().length < 10) errs.msg = "پیام کمی کوتاه است؛ حداقل ۱۰ حرف بنویسید.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSending(true);
    await new Promise((r) => setTimeout(r, 900));
    setSending(false);
    setForm({ name: "", phone: "", msg: "" });
    toast.push({ kind: "success", title: "پیام شما رسید", desc: "حداکثر تا یک روز کاری پاسخ می‌دهیم." });
  };

  return (
    <div className="container-content py-12 sm:py-16">
      <SectionHead kicker="با ما حرف بزنید" title="سؤالی دربارهٔ ادویه دارید؟" />
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <form onSubmit={submit} noValidate className="rounded-2xl border border-line bg-cream p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="field-label">نام شما <span className="text-paprika">*</span>{errors.name && <span className="mr-1 text-[0.68rem] font-bold text-paprika">— {errors.name}</span>}</label>
              <input id="c-name" className="field" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="نام و نام خانوادگی" aria-invalid={!!errors.name} />
            </div>
            <div>
              <label htmlFor="c-phone" className="field-label">شمارهٔ تماس <span className="text-paprika">*</span>{errors.phone && <span className="mr-1 text-[0.68rem] font-bold text-paprika">— {errors.phone}</span>}</label>
              <input id="c-phone" className="field" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="موبایل یا تلفن ثابت" aria-invalid={!!errors.phone} />
            </div>
          </div>
          <div className="mt-4">
            <label htmlFor="c-msg" className="field-label">پیام شما <span className="text-paprika">*</span>{errors.msg && <span className="mr-1 text-[0.68rem] font-bold text-paprika">— {errors.msg}</span>}</label>
            <textarea id="c-msg" className="field min-h-36 resize-y" value={form.msg} onChange={(e) => setForm((f) => ({ ...f, msg: e.target.value }))} placeholder="مثلاً: برای کباب کوبیده چه ترکیبی پیشنهاد می‌کنید؟" aria-invalid={!!errors.msg} />
          </div>
          <Button type="submit" size="lg" loading={sending} className="mt-5" icon={<IconSend className="h-4.5 w-4.5" />}>
            {sending ? "در حال ارسال…" : "ارسال پیام"}
          </Button>
        </form>

        <aside className="space-y-4">
          {[
            { icon: <IconPin className="h-5 w-5" />, t: "آدرس مغازه", d: "تهران، بازار بزرگ، راستهٔ عطارها، پلاک ۱۴" },
            { icon: <IconPhone className="h-5 w-5" />, t: "تلفن و واتساپ", d: "۰۲۱-۹۱۰۰۴۲۴۲ — ۸ صبح تا ۱۰ شب" },
            { icon: <IconMail className="h-5 w-5" />, t: "ایمیل", d: "hello@sohrabi-spice.ir" },
            { icon: <IconClock className="h-5 w-5" />, t: "ساعت کار", d: "شنبه تا پنجشنبه، ۹ صبح تا ۹ شب" },
          ].map((c) => (
            <div key={c.t} className="flex items-start gap-3.5 rounded-2xl border border-line bg-cream p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-pine-soft text-pine">{c.icon}</span>
              <span>
                <span className="block text-[0.85rem] font-extrabold text-ink">{c.t}</span>
                <span className="mt-0.5 block text-[0.78rem] leading-6 text-ink-soft">{c.d}</span>
              </span>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
};
