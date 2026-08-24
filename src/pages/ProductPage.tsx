import { useMemo, useState } from "react";
import { bySlug, categoryOf, discountPercent, faNum, isAvailable, PRODUCTS, REVIEWS } from "../data/catalog";
import { navigate, useCart, useToast } from "../lib/store";
import { AddToCartButton, ProductCard } from "../components/ProductCard";
import { IconCheck, IconChevronDown, IconFlame, IconLeaf, IconLock, IconShield, IconTruck } from "../components/icons";
import { Button, Crumbs, DiscountChip, PriceTag, ProductBadge, Rating, SectionHead, Stepper, TrustMini } from "../components/ui";

const VIEWS = [
  { id: "full", label: "نمای کامل", scale: 1, pos: "50% 50%" },
  { id: "zoom", label: "بافت و رنگ", scale: 1.65, pos: "50% 42%" },
  { id: "close", label: "نمای نزدیک", scale: 2.1, pos: "50% 78%" },
];

const TABS = [
  { id: "desc", label: "توضیحات" },
  { id: "specs", label: "مشخصات" },
  { id: "reviews", label: "دیدگاه‌ها" },
  { id: "faq", label: "پرسش‌ها" },
];

export const ProductDetailPage = ({ slug }: { slug: string }) => {
  const product = bySlug(slug);
  const [view, setView] = useState(VIEWS[0]);
  const [variantId, setVariantId] = useState(product?.variants[0]?.id);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("desc");
  const [faqOpen, setFaqOpen] = useState(0);
  const toast = useToast();

  const related = useMemo(() => {
    if (!product) return [];
    return [...PRODUCTS].filter((p) => p.slug !== product.slug).sort((a, b) => Number(b.categoryId === product.categoryId) - Number(a.categoryId === product.categoryId)).slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="container-content py-24 text-center">
        <h1 className="display text-3xl text-ink">محصول پیدا نشد</h1>
        <p className="mt-3 text-sm text-ink-soft">ممکن است آدرس تغییر کرده باشد.</p>
        <Button className="mt-6" onClick={() => navigate("/shop")}>بازگشت به فروشگاه</Button>
      </div>
    );
  }

  const cat = categoryOf(product);
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const available = isAvailable(product);
  const inStock = variant.stock > 0;
  const reviews = REVIEWS[product.slug] ?? [];
  const heatLabel = ["ملایم", "کم‌تند", "تند", "خیلی تند"][product.heat];

  return (
    <div className="container-product pb-24 pt-8 lg:pb-10">
      <Crumbs items={[{ label: "خانه", href: "#/" }, { label: "فروشگاه", href: "#/shop" }, { label: cat.name, href: `#/shop?cat=${cat.id}` }, { label: product.name }]} />

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        {/* ─── Gallery ─── */}
        <div className="anim-rise">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-cream">
            <div className="aspect-square overflow-hidden">
              <img
                src={product.image}
                alt={`${product.name} — ${view.label}`}
                width={1024}
                height={1024}
                className={`h-full w-full object-cover transition-transform duration-700 ease-out ${!available ? "opacity-60 saturate-50" : ""}`}
                style={{ transform: `scale(${view.scale})`, transformOrigin: view.pos }}
              />
            </div>
            <div className="absolute top-4 right-4 flex flex-col items-start gap-1.5">
              {product.badges.map((b) => <ProductBadge key={b} kind={b} />)}
              {!available && <span className="rounded-md bg-ink/80 px-2 py-0.5 text-[0.68rem] font-bold text-cream">اتمام موجودی</span>}
            </div>
            {variant.salePrice && <div className="absolute top-4 left-4"><DiscountChip variant={variant} size="md" /></div>}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3" role="tablist" aria-label="نماهای محصول">
            {VIEWS.map((v) => (
              <button key={v.id} role="tab" aria-selected={view.id === v.id} onClick={() => setView(v)}
                className={`overflow-hidden rounded-xl border transition ${view.id === v.id ? "border-pine ring-2 ring-pine/25" : "border-line opacity-75 hover:opacity-100"}`}>
                <span className="block aspect-[4/3] overflow-hidden">
                  <img src={product.image} alt="" width={320} height={240} loading="lazy" className="h-full w-full object-cover" style={{ transform: `scale(${v.scale})`, transformOrigin: v.pos }} />
                </span>
                <span className={`block py-1.5 text-center text-[0.62rem] font-bold ${view.id === v.id ? "text-pine" : "text-ink-faint"}`}>{v.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ─── Info ─── */}
        <div className="anim-rise" style={{ animationDelay: "90ms" }}>
          <p className="text-xs font-bold text-saffron">{cat.name}</p>
          <h1 className="display mt-2 text-[1.8rem] leading-snug text-ink sm:text-[2.2rem]">{product.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Rating value={product.rating} count={product.reviewCount} size="md" />
            <span className="flex items-center gap-1.5 text-[0.72rem] font-bold text-ink-soft">
              <IconFlame className={`h-4 w-4 ${product.heat >= 2 ? "text-paprika" : "text-ink-faint"}`} />
              تندی: {heatLabel}
            </span>
            <span className="flex items-center gap-1.5 text-[0.72rem] font-bold text-ink-soft">
              <IconLeaf className="h-4 w-4 text-moss" />
              طبع {product.temper}
            </span>
          </div>

          <p className="mt-5 text-[0.92rem] leading-8 text-ink-soft">{product.short}</p>

          {/* price */}
          <div className="mt-6 flex items-end gap-3 rounded-xl border border-line bg-cream p-4">
            <PriceTag variant={variant} size="lg" />
            {discountPercent(variant) > 0 && <span className="mb-1 text-[0.7rem] font-bold text-paprika">سود شما از این خرید: {faNum(variant.price - (variant.salePrice ?? 0))} تومان</span>}
          </div>

          {/* variants */}
          <fieldset className="mt-6">
            <legend className="mb-2.5 text-[0.78rem] font-extrabold text-ink">وزن و بسته‌بندی</legend>
            <div className="flex flex-wrap gap-2.5">
              {product.variants.map((v) => {
                const on = v.id === variant.id;
                return (
                  <button key={v.id} onClick={() => { setVariantId(v.id); setQty(1); }} aria-pressed={on}
                    className={`rounded-xl border px-4 py-2.5 text-right transition-all duration-200 ${on ? "border-pine bg-pine text-cream shadow-(--shadow-lift)" : v.stock === 0 ? "border-dashed border-line text-ink-faint" : "border-line bg-cream text-ink hover:border-pine"}`}>
                    <span className="block text-xs font-bold">{v.label}</span>
                    <span className={`price-num block text-[0.72rem] ${on ? "text-cream/85" : v.stock === 0 ? "line-through" : "text-ink-soft"}`}>{faNum(v.salePrice ?? v.price)} تومان</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* qty + cta */}
          {available ? (
            <>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Stepper value={qty} max={variant.stock} onChange={setQty} />
                <span className="text-[0.7rem] font-semibold text-ink-faint">موجودی: {faNum(variant.stock)} بسته</span>
              </div>
              <div className="mt-4 hidden sm:block">
                <AddToCartButton slug={product.slug} variantId={variant.id} qty={qty} full />
              </div>
            </>
          ) : (
            <div className="mt-6 rounded-xl border border-warn/30 bg-saffron-soft px-4 py-3.5 text-[0.82rem] font-semibold text-[#7a5510]">
              این محصول فعلاً تمام شده؛ محمولهٔ تازه تا دو هفتهٔ دیگر می‌رسد.
            </div>
          )}

          {/* tags */}
          <div className="mt-6 flex flex-wrap items-center gap-2 text-[0.72rem]">
            <span className="font-bold text-ink-faint">مناسب برای:</span>
            {product.tags.map((t) => (
              <a key={t} href={`#/shop?q=${encodeURIComponent(t)}`} className="rounded-full bg-sand px-3 py-1 font-semibold text-ink-soft transition hover:bg-pine hover:text-cream">{t}</a>
            ))}
          </div>

          <TrustMini className="mt-7 border-t border-line-soft pt-6" />
        </div>
      </div>

      {/* ─── Tabs ─── */}
      <section className="mt-14" aria-label="جزئیات محصول">
        <div className="flex flex-wrap gap-2 border-b border-line" role="tablist">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
              className={`relative -mb-px rounded-t-lg px-5 py-3 text-sm font-bold transition ${tab === t.id ? "border border-b-0 border-line bg-cream text-pine" : "text-ink-soft hover:text-ink"}`}>
              {t.label}
              {t.id === "reviews" && <span className="mr-1.5 rounded-full bg-sand px-1.5 text-[0.62rem]">{faNum(reviews.length)}</span>}
            </button>
          ))}
        </div>

        <div className="rounded-b-2xl border border-t-0 border-line bg-cream p-6 sm:p-8">
          {tab === "desc" && (
            <div className="anim-fade max-w-3xl space-y-6">
              <div>
                <h3 className="display text-lg text-ink">توضیحات</h3>
                <p className="mt-2.5 text-[0.9rem] leading-8 text-ink-soft">{product.description}</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl bg-paper p-5">
                  <h4 className="text-[0.8rem] font-extrabold text-pine">ترکیبات</h4>
                  <p className="mt-2 text-[0.82rem] leading-7 text-ink-soft">{product.ingredients}</p>
                </div>
                <div className="rounded-xl bg-paper p-5">
                  <h4 className="text-[0.8rem] font-extrabold text-pine">نحوهٔ مصرف</h4>
                  <p className="mt-2 text-[0.82rem] leading-7 text-ink-soft">{product.usage}</p>
                </div>
              </div>
            </div>
          )}

          {tab === "specs" && (
            <div className="anim-fade max-w-2xl">
              <h3 className="display text-lg text-ink">مشخصات</h3>
              <dl className="mt-4 divide-y divide-line-soft">
                {product.specs.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[130px_1fr] gap-4 py-3 text-[0.85rem]">
                    <dt className="font-bold text-ink-faint">{k}</dt>
                    <dd className="text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {tab === "reviews" && (
            <div className="anim-fade">
              <div className="flex flex-wrap items-center gap-6 border-b border-line-soft pb-5">
                <div className="text-center">
                  <p className="price-num text-4xl text-ink">{faNum(Math.round(product.rating * 10) / 10)}</p>
                  <Rating value={product.rating} size="md" />
                </div>
                <p className="max-w-xs text-[0.78rem] leading-6 text-ink-soft">بر اساس {faNum(product.reviewCount)} خرید تأییدشده؛ دیدگاه‌ها فقط از مشتری‌های واقعی گرفته می‌شود.</p>
              </div>
              <ul className="mt-5 grid gap-5 md:grid-cols-2">
                {reviews.map((r) => (
                  <li key={r.name} className="rounded-xl border border-line-soft bg-paper p-5">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2.5">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-pine text-xs font-extrabold text-cream">{r.name[0]}</span>
                        <span className="text-sm font-bold text-ink">{r.name}</span>
                      </span>
                      <span className="text-[0.65rem] text-ink-faint">{r.date}</span>
                    </div>
                    <div className="mt-3"><Rating value={r.rating} /></div>
                    <p className="mt-2.5 text-[0.82rem] leading-7 text-ink-soft">{r.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === "faq" && (
            <div className="anim-fade max-w-2xl space-y-3">
              <h3 className="display text-lg text-ink">پرسش‌های پرتکرار</h3>
              {product.faqs.map((f, i) => {
                const open = faqOpen === i;
                return (
                  <div key={i} className="overflow-hidden rounded-xl border border-line-soft">
                    <button onClick={() => setFaqOpen(open ? -1 : i)} aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 bg-paper px-5 py-3.5 text-right text-[0.85rem] font-bold text-ink transition hover:bg-sand/60">
                      {f.q}
                      <IconChevronDown className={`h-4 w-4 shrink-0 text-pine transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                    </button>
                    {open && <p className="anim-fade border-t border-line-soft bg-cream px-5 py-4 text-[0.82rem] leading-7 text-ink-soft">{f.a}</p>}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ─── Related ─── */}
      <section className="mt-16" aria-label="محصولات مرتبط">
        <SectionHead kicker="کنار این قفسه" title="شاید این‌ها هم به دردتان بخورد" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {related.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* ─── Mobile sticky CTA ─── */}
      {available && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 p-3 backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-xl items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[0.68rem] font-semibold text-ink-faint">{variant.label}</p>
              <PriceTag variant={variant} size="sm" />
            </div>
            <AddToCartButton slug={product.slug} variantId={variant.id} qty={qty} size="lg" label="افزودن به سبد" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;
