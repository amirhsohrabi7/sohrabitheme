import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, discountPercent, isAvailable, minPrice, PRODUCTS, faNum } from "../data/catalog";
import { useRoute } from "../lib/store";
import { ProductCard } from "../components/ProductCard";
import { IconClose, IconFilter, IconSearch, IconSort } from "../components/icons";
import { Button, Crumbs, Drawer, EmptyState } from "../components/ui";

const PRICE_BUCKETS = [
  { id: "all", label: "همهٔ قیمت‌ها", min: 0, max: Infinity },
  { id: "lt100", label: "تا ۱۰۰ هزار تومان", min: 0, max: 100_000 },
  { id: "100-250", label: "۱۰۰ تا ۲۵۰ هزار تومان", min: 100_000, max: 250_000 },
  { id: "gt250", label: "بالای ۲۵۰ هزار تومان", min: 250_000, max: Infinity },
];

const SORTS = [
  { id: "pop", label: "پرفروش‌ترین" },
  { id: "new", label: "جدیدترین" },
  { id: "cheap", label: "ارزان‌ترین" },
  { id: "expensive", label: "گران‌ترین" },
  { id: "discount", label: "بیشترین تخفیف" },
];

const ALL_TAGS = ["پلو", "خورش", "مرغ", "کباب", "سوپ", "سالاد", "دسر", "نوشیدنی", "صبحانه", "سس"];

type Filters = {
  cat: string;
  q: string;
  bucket: string;
  inStock: boolean;
  onSale: boolean;
  tags: string[];
  sort: string;
};

export const ShopPage = () => {
  const route = useRoute();
  const catParam = route.query.get("cat") ?? "";
  const qParam = route.query.get("q") ?? "";

  const [filters, setFilters] = useState<Filters>({ cat: catParam, q: qParam, bucket: "all", inStock: false, onSale: false, tags: [], sort: "pop" });
  const [visible, setVisible] = useState(6);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setFilters((f) => ({ ...f, cat: catParam, q: qParam }));
    setVisible(6);
  }, [catParam, qParam]);

  useEffect(() => {
    setVisible(6);
  }, [filters]);

  const set = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }));

  const results = useMemo(() => {
    const bucket = PRICE_BUCKETS.find((b) => b.id === filters.bucket)!;
    const norm = (s: string) => s.replace(/ی/g, "ي").replace(/ک/g, "ك");
    let list = PRODUCTS.filter((p) => {
      if (filters.cat && p.categoryId !== filters.cat) return false;
      if (filters.q) {
        const t = norm(filters.q);
        const hit = norm(p.name).includes(t) || p.tags.some((x) => norm(x).includes(t)) || norm(CATEGORIES.find((c) => c.id === p.categoryId)?.name ?? "").includes(t);
        if (!hit) return false;
      }
      const price = minPrice(p);
      if (price < bucket.min || price >= bucket.max) return false;
      if (filters.inStock && !isAvailable(p)) return false;
      if (filters.onSale && !p.variants.some((v) => v.salePrice)) return false;
      if (filters.tags.length && !filters.tags.every((t) => p.tags.includes(t))) return false;
      return true;
    });
    const d = (p: (typeof PRODUCTS)[number]) => Math.max(...p.variants.map(discountPercent));
    list = [...list].sort((a, b) => {
      switch (filters.sort) {
        case "new": return b.createdAt - a.createdAt;
        case "cheap": return minPrice(a) - minPrice(b);
        case "expensive": return minPrice(b) - minPrice(a);
        case "discount": return d(b) - d(a);
        default: return b.popularity - a.popularity;
      }
    });
    return list;
  }, [filters]);

  const activeCat = CATEGORIES.find((c) => c.id === filters.cat);
  const title = filters.q ? `نتایج جستجو برای «${filters.q}»` : activeCat ? activeCat.name : "فروشگاه ادویه‌سرای سهرابی";
  const desc = activeCat ? activeCat.desc : filters.q ? "" : "همهٔ ادویه‌ها و چاشنی‌های سهرابی؛ آسیابِ هفتهٔ جاری، دربستهٔ عطر.";
  const activeCount = (filters.cat ? 1 : 0) + (filters.bucket !== "all" ? 1 : 0) + (filters.inStock ? 1 : 0) + (filters.onSale ? 1 : 0) + filters.tags.length;

  const clearAll = () => {
    setFilters({ cat: "", q: "", bucket: "all", inStock: false, onSale: false, tags: [], sort: filters.sort });
    window.history.replaceState(null, "", "#/shop");
  };

  const filterPanel = (
    <div className="space-y-7">
      <fieldset>
        <legend className="mb-3 text-[0.78rem] font-extrabold text-ink">دسته‌بندی</legend>
        <div className="space-y-1">
          {[{ id: "", name: "همهٔ محصولات" }, ...CATEGORIES].map((c) => (
            <label key={c.id || "all"} className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm transition ${filters.cat === c.id ? "bg-pine-soft font-bold text-pine" : "text-ink-soft hover:bg-sand/70"}`}>
              <span className="flex items-center gap-2.5">
                <input type="radio" name="cat" checked={filters.cat === c.id} onChange={() => {
                  set({ cat: c.id });
                  window.history.replaceState(null, "", c.id ? `#/shop?cat=${c.id}` : "#/shop");
                }} className="accent-pine" />
                {c.name}
              </span>
              <span className="text-[0.65rem] text-ink-faint">{faNum(c.id ? PRODUCTS.filter((p) => p.categoryId === c.id).length : PRODUCTS.length)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-[0.78rem] font-extrabold text-ink">قیمت</legend>
        <div className="space-y-1">
          {PRICE_BUCKETS.map((b) => (
            <label key={b.id} className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition ${filters.bucket === b.id ? "bg-pine-soft font-bold text-pine" : "text-ink-soft hover:bg-sand/70"}`}>
              <input type="radio" name="bucket" checked={filters.bucket === b.id} onChange={() => set({ bucket: b.id })} className="accent-pine" />
              {b.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-[0.78rem] font-extrabold text-ink">وضعیت</legend>
        <div className="space-y-1">
          <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink-soft transition hover:bg-sand/70">
            <input type="checkbox" checked={filters.inStock} onChange={(e) => set({ inStock: e.target.checked })} className="accent-pine" />
            فقط کالاهای موجود
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink-soft transition hover:bg-sand/70">
            <input type="checkbox" checked={filters.onSale} onChange={(e) => set({ onSale: e.target.checked })} className="accent-pine" />
            فقط تخفیف‌دارها
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-[0.78rem] font-extrabold text-ink">مناسب برای</legend>
        <div className="flex flex-wrap gap-2">
          {ALL_TAGS.map((t) => {
            const on = filters.tags.includes(t);
            return (
              <button key={t} onClick={() => set({ tags: on ? filters.tags.filter((x) => x !== t) : [...filters.tags, t] })}
                aria-pressed={on}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${on ? "border-pine bg-pine text-cream" : "border-line bg-cream text-ink-soft hover:border-pine hover:text-pine"}`}>
                {t}
              </button>
            );
          })}
        </div>
      </fieldset>

      {activeCount > 0 && (
        <button onClick={clearAll} className="flex w-full items-center justify-center gap-2 rounded-lg border border-paprika/30 bg-paprika-soft px-3 py-2.5 text-xs font-bold text-paprika transition hover:bg-paprika hover:text-cream">
          <IconClose className="h-3.5 w-3.5" />
          پاک کردن همهٔ فیلترها ({faNum(activeCount)})
        </button>
      )}
    </div>
  );

  return (
    <div className="container-shop pb-4 pt-8">
      <Crumbs items={[{ label: "خانه", href: "#/" }, { label: "فروشگاه", href: "#/shop" }, ...(activeCat ? [{ label: activeCat.name }] : filters.q ? [{ label: "جستجو" }] : [])]} />

      <header className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-[1.9rem] leading-tight text-ink sm:text-[2.3rem]">{title}</h1>
          {desc && <p className="mt-2 max-w-xl text-[0.88rem] leading-7 text-ink-soft">{desc}</p>}
        </div>
        <p className="text-[0.78rem] font-semibold text-ink-faint" aria-live="polite">
          {faNum(results.length)} {results.length === 1 ? "محصول" : "محصول"}
        </p>
      </header>

      {/* category chips */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {[{ id: "", name: "همه" }, ...CATEGORIES].map((c) => (
          <a key={c.id || "all"} href={c.id ? `#/shop?cat=${c.id}` : "#/shop"}
            className={`rounded-full px-4 py-2 text-[0.78rem] font-bold transition ${filters.cat === c.id ? "bg-ink text-cream" : "border border-line bg-cream text-ink-soft hover:border-ink hover:text-ink"}`}>
            {c.name}
          </a>
        ))}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* sidebar (desktop) */}
        <aside className="hidden lg:block" aria-label="فیلترها">
          <div className="sticky top-24 rounded-2xl border border-line bg-cream p-5">
            <p className="mb-5 flex items-center gap-2 text-sm font-extrabold text-ink"><IconFilter className="h-4.5 w-4.5 text-pine" />فیلترها</p>
            {filterPanel}
          </div>
        </aside>

        <div>
          {/* toolbar */}
          <div className="mb-5 flex items-center justify-between gap-3">
            <button onClick={() => setDrawerOpen(true)} className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-cream px-4 text-xs font-bold text-ink transition hover:border-pine lg:hidden">
              <IconFilter className="h-4 w-4" />
              فیلترها
              {activeCount > 0 && <span className="grid h-5 w-5 place-items-center rounded-full bg-pine text-[0.6rem] text-cream">{faNum(activeCount)}</span>}
            </button>
            <label className="ms-auto flex h-10 items-center gap-2 rounded-xl border border-line bg-cream px-3.5 text-xs font-bold text-ink-soft">
              <IconSort className="h-4 w-4 text-pine" />
              مرتب‌سازی:
              <select value={filters.sort} onChange={(e) => set({ sort: e.target.value })} className="bg-transparent text-xs font-bold text-ink outline-none" aria-label="مرتب‌سازی محصولات">
                {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </label>
          </div>

          {/* grid */}
          {results.length === 0 ? (
            <EmptyState
              icon={<IconSearch className="h-7 w-7" />}
              title="محصولی با این مشخصات نیست"
              desc={filters.q ? `برای «${filters.q}» نتیجه‌ای پیدا نشد. املای عبارت را بررسی کنید یا فیلترها را کم کنید.` : "ترکیب فیلترهای انتخابی نتیجه‌ای ندارد. یکی از فیلترها را تغییر دهید."}
              action={<Button variant="outline" onClick={clearAll}>پاک کردن فیلترها</Button>}
            />
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 xl:grid-cols-3 xl:gap-5">
                {results.slice(0, visible).map((p, i) => (
                  <div key={p.slug} className="anim-rise" style={{ animationDelay: `${(i % 3) * 60}ms` }}>
                    <ProductCard product={p} eager={i < 3} />
                  </div>
                ))}
              </div>
              {visible < results.length && (
                <div className="mt-10 flex flex-col items-center gap-2">
                  <Button variant="outline" size="lg" onClick={() => setVisible((v) => v + 6)} className="w-full sm:w-64">
                    بارگذاری محصولات بیشتر ({faNum(results.length - visible)} باقی‌مانده)
                  </Button>
                </div>
              )}
            </>
          )}

          {/* crawlable category copy */}
          {activeCat && (
            <section className="mt-12 rounded-2xl border border-line-soft bg-cream/60 p-6" aria-label={`درباره ${activeCat.name}`}>
              <h2 className="display text-lg text-ink">دربارهٔ {activeCat.name}</h2>
              <p className="mt-2 text-[0.85rem] leading-8 text-ink-soft">
                {activeCat.desc}. همهٔ محصولات این قفسه در راستهٔ عطارها و به‌صورت هفتگی آسیاب و بسته‌بندی می‌شوند؛ تاریخ آسیاب روی هر بسته درج شده و خلوص هر محموله پیش از عرضه آزمایش می‌شود. اگر بین دو محصول مردد هستید، پشتیبانی ما از ۸ صبح تا ۱۰ شب پاسخ‌گو است.
              </p>
            </section>
          )}
        </div>
      </div>

      {/* mobile filter drawer */}
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="فیلترها"
        footer={
          <div className="flex items-center gap-3">
            <Button className="flex-1" onClick={() => setDrawerOpen(false)}>نمایش {faNum(results.length)} محصول</Button>
            <Button variant="outline" onClick={clearAll}>پاک کردن</Button>
          </div>
        }>
        {filterPanel}
      </Drawer>
    </div>
  );
};

export default ShopPage;
