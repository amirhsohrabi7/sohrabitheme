import { useMemo } from "react";
import { CATEGORIES, HERO_IMAGE, isAvailable, PRODUCTS, faNum } from "../data/catalog";
import { useReveal } from "../lib/store";
import { ProductCard } from "../components/ProductCard";
import { IconLeaf, IconMortar, IconRefresh, IconShield, IconStar, IconTruck } from "../components/icons";
import { SectionHead } from "../components/ui";

const TICKER = ["زعفران قائن", "فلفل سیاه تازه‌آسیاب", "ادویهٔ پلویی خانگی", "سماق زاگرس", "دارچین سیلان", "لیموعمانی جهرم", "زردچوبهٔ ارگانیک", "پودر سیر همدان"];

export const HomePage = () => {
  const ref = useReveal();
  const featured = useMemo(() => [...PRODUCTS].filter(isAvailable).sort((a, b) => b.popularity - a.popularity).slice(0, 4), []);
  const bestsellers = useMemo(() => [...PRODUCTS].filter(isAvailable).sort((a, b) => b.reviewCount - a.reviewCount).slice(4, 8), []);

  return (
    <div ref={ref}>
      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden" aria-label="معرفی ادویه‌سرای سهرابی">
        {/* ambient layers */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-saffron/15 blur-3xl" />
          <div className="absolute top-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-pine/10 blur-3xl" />
          <p className="display absolute -bottom-10 left-0 select-none text-[16rem] leading-none text-ink/[0.035]">ادویه</p>
        </div>

        <div className="container-shop relative grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
          <div data-reveal>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-saffron/40 bg-saffron-soft px-4 py-1.5 text-xs font-bold text-[#8a5f14]">
              <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
              سه نسل عطار، یک فروشگاه آنلاین
            </p>
            <h1 className="display text-[2.6rem] leading-[1.3] text-ink sm:text-[3.4rem] lg:text-[3.9rem]">
              عطرِ بازار،
              <br />
              سرِ <span className="relative inline-block text-pine">سفرهٔ شما
                <svg className="absolute -bottom-1 right-0 w-full" height="10" viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true"><path d="M2 7c40-5 120-5 196-2" stroke="#d9962b" strokeWidth="3.5" strokeLinecap="round" fill="none" /></svg>
              </span>
            </h1>
            <p className="mt-5 max-w-md text-[0.95rem] leading-8 text-ink-soft">
              هر ادویه‌ای که اینجا می‌بینید، همان هفته آسیاب و دربسته شده است — بدون رنگ، بدون آرد، بدون قولِ اضافه. فقط طعمِ واقعی.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#/shop" className="group inline-flex h-[3.25rem] items-center gap-2.5 rounded-xl bg-pine px-7 text-[0.95rem] font-bold text-cream shadow-(--shadow-lift) transition-all duration-200 hover:bg-pine-deep active:scale-[0.98]">
                مشاهدهٔ محصولات
                <svg className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
              </a>
              <a href="#/product/saffron-sargol" className="inline-flex h-[3.25rem] items-center rounded-xl border border-line bg-cream px-6 text-sm font-bold text-ink transition hover:border-saffron hover:text-[#8a5f14]">
                زعفران سرگلِ امسال
              </a>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-2 text-[0.78rem] font-semibold text-ink-soft">
              <li className="flex items-center gap-2"><IconMortar className="h-4.5 w-4.5 text-saffron" />آسیاب هفتگی</li>
              <li className="flex items-center gap-2"><IconLeaf className="h-4.5 w-4.5 text-saffron" />بدون افزودنی</li>
              <li className="flex items-center gap-2"><IconTruck className="h-4.5 w-4.5 text-saffron" />ارسال سراسری</li>
            </ul>
          </div>

          {/* hero visual */}
          <div className="relative" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <div className="relative overflow-hidden rounded-[2rem] border border-line shadow-(--shadow-float)">
              <img src={HERO_IMAGE} alt="سفره‌ای از ادویه‌های ایرانی؛ زعفران، زردچوبه، سماق و لیموعمانی" width={1024} height={1280} className="aspect-[4/5] w-full object-cover sm:aspect-[5/5] lg:aspect-[4/4.6]" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/45 via-transparent to-transparent" />
              <p className="display absolute bottom-5 right-6 text-lg text-cream/90">برداشتِ امسال، همین حالا در قفسه</p>
            </div>
            {/* floating mini-card */}
            <div className="absolute -bottom-6 right-4 flex items-center gap-3 rounded-xl border border-line bg-cream p-3 shadow-(--shadow-float) sm:-right-6">
              <img src={PRODUCTS[0].image} alt="" width={52} height={52} className="h-13 w-13 rounded-lg object-cover" />
              <div>
                <p className="text-xs font-bold text-ink">زعفران سرگل ممتاز</p>
                <p className="price-num mt-0.5 text-sm text-paprika">۲۶۸٬۰۰۰ <span className="text-[0.6rem] text-ink-faint">تومان / یک گرم</span></p>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-pine text-cream"><IconStar className="h-4 w-4" /></span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Spice ticker ─── */}
      <div className="overflow-hidden border-y border-line bg-cream py-3" aria-hidden="true">
        <div className="anim-marquee flex w-max items-center gap-8">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap text-[0.8rem] font-bold text-ink-soft">
              {t}
              <span className="text-saffron">✳</span>
            </span>
          ))}
        </div>
      </div>

      {/* ─── Categories ─── */}
      <section className="container-shop pt-20" aria-label="دسته‌بندی‌ها">
        <div data-reveal>
          <SectionHead kicker="قفسه‌های بازار" title="از کدام قفسه شروع کنیم؟" action={{ label: "همهٔ محصولات", href: "#/shop" }} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => {
            const count = PRODUCTS.filter((p) => p.categoryId === c.id).length;
            return (
              <a key={c.id} href={`#/shop?cat=${c.id}`} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
                className="group relative block overflow-hidden rounded-2xl border border-line">
                <img src={c.image} alt="" width={640} height={420} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                <div className="absolute inset-0 bg-gradient-to-t from-night/75 via-night/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <div>
                    <h3 className="display text-xl text-cream">{c.name}</h3>
                    <p className="mt-0.5 text-[0.75rem] text-cream/75">{c.desc}</p>
                  </div>
                  <span className="mb-1 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-saffron text-night transition-transform duration-300 group-hover:-translate-x-1">
                    <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
                  </span>
                </div>
                <span className="absolute top-4 right-4 rounded-full bg-cream/90 px-2.5 py-1 text-[0.65rem] font-bold text-ink">{faNum(count)} محصول</span>
              </a>
            );
          })}
        </div>
      </section>

      {/* ─── Featured ─── */}
      <section className="container-shop pt-20" aria-label="محصولات منتخب">
        <div data-reveal>
          <SectionHead kicker="انتخابِ این ماه" title="دست‌چینِ سهرابی" action={{ label: "مشاهدهٔ فروشگاه", href: "#/shop" }} />
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {featured.map((p, i) => (
            <div key={p.slug} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 4) * 80}ms` }}>
              <ProductCard product={p} eager={i < 2} />
            </div>
          ))}
        </div>
      </section>

      {/* ─── Story band ─── */}
      <section className="mt-24 bg-pine text-cream" aria-label="داستان برند">
        <div className="container-shop grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">
          <div data-reveal>
            <p className="mb-3 flex items-center gap-2 text-xs font-bold text-saffron"><span className="inline-block h-[3px] w-6 rounded-full bg-saffron" />داستان ما</p>
            <h2 className="display text-[2rem] leading-[1.35] sm:text-[2.4rem]">
              سه نسل، یک دکهٔ ادویه
              <br />
              در راستهٔ عطارها
            </h2>
            <p className="mt-5 max-w-lg text-[0.92rem] leading-8 text-cream/75">
              پدربزرگ سهرابی می‌گفت ادویه مثل خبر است؛ اگر تازه نباشد، به‌درد نمی‌خورد. برای همین هنوز هم هر هفته فقط به‌اندازهٔ فروش آسیاب می‌کنیم، بسته‌ها را دربستهٔ عطر می‌پیچیم و تاریخ آسیاب را رویش می‌زنیم. فرمول‌ها همان است؛ فقط راهِ رسیدن به خانهٔ شما کوتاه‌تر شده.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-4">
              {[
                { v: "۶۰+", t: "سال تجربه" },
                { v: "۳", t: "نسل عطار" },
                { v: "هفتگی", t: "آسیاب تازه" },
              ].map((s) => (
                <div key={s.t} className="rounded-xl border border-cream/15 bg-cream/5 px-4 py-4 text-center">
                  <dt className="order-2 mt-1 block text-[0.68rem] text-cream/60">{s.t}</dt>
                  <dd className="display text-2xl text-saffron">{s.v}</dd>
                </div>
              ))}
            </dl>
            <a href="#/about" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-saffron transition hover:text-cream">
              خواندن کامل داستان
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
            </a>
          </div>

          {/* numbered advantages — not cards, a ledger */}
          <ul className="space-y-2.5" data-reveal style={{ ["--reveal-delay" as string]: "140ms" }}>
            {[
              { n: "۰۱", icon: <IconMortar className="h-5.5 w-5.5" />, t: "آسیاب هفتگی، سنگی و آرام", d: "ادویه نمی‌سوزد و عطرش نمی‌پرد؛ تاریخ آسیاب روی هر بسته." },
              { n: "۰۲", icon: <IconLeaf className="h-5.5 w-5.5" />, t: "بدون رنگ و افزودنی", d: "خلوص ۱۰۰٪؛ نتیجهٔ آزمایش هر محموله منتشر می‌شود." },
              { n: "۰۳", icon: <IconShield className="h-5.5 w-5.5" />, t: "ضمانت بازگشت ۷ روزه", d: "اگر از عطر و طعم راضی نبودید، بدون سؤال پس می‌گیریم." },
              { n: "۰۴", icon: <IconTruck className="h-5.5 w-5.5" />, t: "بسته‌بندی دربستهٔ عطر", d: "سه‌لایه با زیپ؛ رایگان برای خرید بالای ۵۰۰ هزار تومان." },
            ].map((a) => (
              <li key={a.n} className="group flex items-start gap-4 rounded-xl border border-cream/12 bg-cream/[0.04] p-4.5 transition-all duration-300 hover:border-saffron/50 hover:bg-cream/[0.08]">
                <span className="price-num mt-0.5 text-lg text-saffron/70">{a.n}</span>
                <span className="mt-0.5 text-saffron transition-transform duration-300 group-hover:scale-110">{a.icon}</span>
                <span>
                  <span className="block text-[0.92rem] font-bold">{a.t}</span>
                  <span className="mt-0.5 block text-[0.78rem] leading-6 text-cream/60">{a.d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── Bestsellers ─── */}
      <section className="container-shop pt-20" aria-label="پرفروش‌ترین‌ها">
        <div data-reveal>
          <SectionHead kicker="بیشترین سفارش این ماه" title="پرفروش‌های بازارچه" action={{ label: "همه را ببینید", href: "#/shop" }} />
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {bestsellers.map((p, i) => (
            <div key={p.slug} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 4) * 80}ms` }}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* ─── Customer quotes ─── */}
      <section className="container-shop pt-20" aria-label="نظر مشتری‌ها">
        <div data-reveal>
          <SectionHead kicker="حرفِ مشتری‌ها" title="از سفره‌های شما شنیده‌ایم" />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { n: "مریم ک.", c: "تهران", t: "با دو رشته زعفرانشان کل برنج رنگ گرفت. عطرش را که در قوطی را باز کردم باورم نشد." },
            { n: "سارا ا.", c: "اصفهان", t: "ادویهٔ پلویی‌شان عطر رستوران به مهمانی‌ام داد. همه پرسیدند فرمولش چیست!" },
            { n: "کیان د.", c: "شیراز", t: "بالاخره فلفلی که واقعاً تند است! بسته‌بندی هم طوری است که عطرش توی کابینت نمی‌پیچد." },
          ].map((q, i) => (
            <figure key={q.n} data-reveal style={{ ["--reveal-delay" as string]: `${i * 100}ms` }} className="relative rounded-2xl border border-line bg-cream p-6">
              <span className="display absolute -top-4 right-5 text-5xl leading-none text-saffron">”</span>
              <blockquote className="text-[0.88rem] leading-7 text-ink">{q.t}</blockquote>
              <figcaption className="mt-4 flex items-center gap-3 border-t border-line-soft pt-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-pine text-sm font-extrabold text-cream">{q.n[0]}</span>
                <span>
                  <span className="block text-sm font-bold text-ink">{q.n}</span>
                  <span className="flex items-center gap-1 text-[0.68rem] text-ink-faint">{q.c}<span className="mx-1">·</span><IconStar className="h-3 w-3 text-saffron" />خرید تأییدشده</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
