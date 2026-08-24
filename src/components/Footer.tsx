import { CATEGORIES } from "../data/catalog";
import { IconInstagram, IconMail, IconPhone, IconPin, IconSend, IconShield, IconLock, IconRefresh } from "./icons";
import { Logo } from "./ui";
import { DownloadThemeButton } from "./DownloadTheme";

export const Footer = () => (
  <footer className="mt-24 bg-night text-cream">
    {/* CTA band */}
    <div className="border-b border-cream/10">
      <div className="container-shop flex flex-col items-center justify-between gap-5 py-10 sm:flex-row">
        <div>
          <p className="display text-2xl text-saffron">طعمِ اصیل، یک کلیک تا خانه</p>
          <p className="mt-1.5 text-sm text-cream/70">ارسال رایگان برای خرید بالای ۵۰۰ هزار تومان به سراسر کشور.</p>
        </div>
        <a href="#/shop" className="inline-flex h-12 items-center gap-2 rounded-xl bg-saffron px-7 text-sm font-bold text-night transition-all duration-200 hover:bg-[#e8ab45] active:scale-[0.98]">
          شروع خرید از فروشگاه
          <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
        </a>
      </div>
    </div>

    <div className="container-shop grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <Logo dark />
        <p className="mt-4 max-w-xs text-[0.82rem] leading-7 text-cream/65">
          از ۱۳۴۲ در بازار بزرگ تهران؛ سه نسل است که ادویهٔ تازهٔ آسیاب‌شده را به خانه‌ها می‌رسانیم. حالا همان دکه، آنلاین شده است.
        </p>
        <div className="mt-5 flex gap-2.5">
          <a href="#/contact" aria-label="اینستاگرام ادویه‌سرای سهرابی" className="grid h-10 w-10 place-items-center rounded-lg border border-cream/15 text-cream/70 transition hover:border-saffron hover:text-saffron">
            <IconInstagram className="h-4.5 w-4.5" />
          </a>
          <a href="#/contact" aria-label="کانال تلگرام" className="grid h-10 w-10 place-items-center rounded-lg border border-cream/15 text-cream/70 transition hover:border-saffron hover:text-saffron">
            <IconSend className="h-4.5 w-4.5" />
          </a>
        </div>
      </div>

      <nav aria-label="دسترسی سریع">
        <h3 className="display mb-4 text-lg text-saffron">دسترسی سریع</h3>
        <ul className="space-y-2.5 text-[0.82rem]">
          {[
            ["فروشگاه", "#/shop"],
            ["داستان ما", "#/about"],
            ["تماس با ما", "#/contact"],
            ["سبد خرید", "#/cart"],
            ["حساب کاربری", "#/account"],
          ].map(([l, h]) => (
            <li key={l}><a href={h} className="text-cream/65 transition hover:text-saffron">{l}</a></li>
          ))}
        </ul>
      </nav>

      <nav aria-label="دسته‌بندی‌ها">
        <h3 className="display mb-4 text-lg text-saffron">دسته‌بندی‌ها</h3>
        <ul className="space-y-2.5 text-[0.82rem]">
          {CATEGORIES.map((c) => (
            <li key={c.id}><a href={`#/shop?cat=${c.id}`} className="text-cream/65 transition hover:text-saffron">{c.name}</a></li>
          ))}
          <li><a href="#/shop" className="text-cream/65 transition hover:text-saffron">همهٔ محصولات</a></li>
        </ul>
      </nav>

      <div>
        <h3 className="display mb-4 text-lg text-saffron">تماس</h3>
        <ul className="space-y-3 text-[0.82rem] text-cream/65">
          <li className="flex items-start gap-2.5"><IconPin className="mt-1 h-4 w-4 shrink-0 text-saffron" />تهران، بازار بزرگ، راستهٔ عطارها، پلاک ۱۴</li>
          <li className="flex items-center gap-2.5"><IconPhone className="h-4 w-4 shrink-0 text-saffron" /><bdi className="price-num">۰۲۱-۹۱۰۰۴۲۴۲</bdi></li>
          <li className="flex items-center gap-2.5"><IconMail className="h-4 w-4 shrink-0 text-saffron" /><bdi dir="ltr">hello@sohrabi-spice.ir</bdi></li>
        </ul>
        <div className="mt-5 flex gap-2.5">
          {[
            { icon: <IconShield className="h-5 w-5" />, t: "نماد اعتماد" },
            { icon: <IconLock className="h-5 w-5" />, t: "ساماندهی" },
            { icon: <IconRefresh className="h-5 w-5" />, t: "ضمانت بازگشت" },
          ].map((b) => (
            <span key={b.t} title={b.t} className="grid h-12 w-12 place-items-center rounded-lg border border-cream/15 bg-cream/5 text-cream/70 transition hover:border-saffron hover:text-saffron">{b.icon}</span>
          ))}
        </div>
      </div>
    </div>

    <div className="border-t border-cream/10">
      <div className="container-shop flex flex-col items-center justify-between gap-4 py-5 text-[0.7rem] text-cream/45 sm:flex-row">
        <p>© ۱۴۰۴ ادویه‌سرای سهرابی — همهٔ حقوق محفوظ است.</p>
        <DownloadThemeButton variant="footer" />
        <p>ساخته‌شده با وسواس، مثل خودِ ادویه‌ها.</p>
      </div>
    </div>
  </footer>
);
