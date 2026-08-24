import React, { useEffect, useMemo, useRef, useState } from "react";
import { bySlug, CATEGORIES, PRODUCTS } from "../data/catalog";
import { navigate, useCart, useRoute } from "../lib/store";
import { IconBasket, IconChevronDown, IconClose, IconHistory, IconMenu, IconSearch, IconTag, IconTruck, IconUser } from "./icons";
import { Drawer, Logo, ProductBadge } from "./ui";

const NAV = [
  { label: "خانه", href: "#/", match: [] },
  { label: "فروشگاه", href: "#/shop", match: ["shop"] },
  { label: "دسته‌بندی‌ها", href: "#categories", match: [] },
  { label: "داستان ما", href: "#/about", match: ["about"] },
  { label: "تماس", href: "#/contact", match: ["contact"] },
];

export const Header = () => {
  const route = useRoute();
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const catRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setCatOpen(false);
    setNavOpen(false);
    setSearchOpen(false);
  }, [route]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (catRef.current && !catRef.current.contains(e.target as Node)) setCatOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const active = (m: string[]) => m.length > 0 && m.includes(route.path[0] ?? "");

  return (
    <>
      {/* announcement */}
      <div className="bg-night text-cream">
        <div className="container-shop flex h-9 items-center justify-center gap-2 text-[0.72rem] font-semibold">
          <IconTruck className="h-4 w-4 text-saffron" />
          <span>ارسال رایگان برای خرید بالای ۵۰۰ هزار تومان — آسیاب تازه، هر هفته</span>
        </div>
      </div>

      <header className={`sticky top-0 z-50 border-b bg-paper/95 backdrop-blur transition-shadow duration-300 ${scrolled ? "border-line shadow-[0_6px_24px_-16px_rgb(41_35_26/0.35)]" : "border-transparent"}`}>
        <div className="container-shop flex h-[4.25rem] items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button className="grid h-10 w-10 place-items-center rounded-lg text-ink transition hover:bg-sand lg:hidden" onClick={() => setNavOpen(true)} aria-label="منوی اصلی">
              <IconMenu className="h-5.5 w-5.5" />
            </button>
            <Logo />
          </div>

          {/* nav */}
          <nav className="hidden lg:block" aria-label="منوی اصلی">
            <ul className="flex items-center gap-1">
              {NAV.map((n) =>
                n.href === "#categories" ? (
                  <li key={n.label} className="relative" ref={catRef}>
                    <button
                      onClick={() => setCatOpen((v) => !v)}
                      aria-expanded={catOpen}
                      className={`flex h-10 items-center gap-1 rounded-lg px-3.5 text-sm font-semibold transition ${catOpen ? "bg-sand text-ink" : "text-ink-soft hover:bg-sand/70 hover:text-ink"}`}
                    >
                      {n.label}
                      <IconChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${catOpen ? "rotate-180" : ""}`} />
                    </button>
                    {catOpen && (
                      <div className="anim-rise absolute right-0 top-12 w-72 rounded-xl border border-line bg-cream p-2 shadow-(--shadow-float)">
                        {CATEGORIES.map((c) => (
                          <a key={c.id} href={`#/shop?cat=${c.id}`} className="flex items-center gap-3 rounded-lg p-2.5 transition hover:bg-paper">
                            <img src={c.image} alt="" width={44} height={44} className="h-11 w-11 rounded-lg object-cover" />
                            <span>
                              <span className="block text-sm font-bold text-ink">{c.name}</span>
                              <span className="block text-[0.68rem] text-ink-soft">{PRODUCTS.filter((p) => p.categoryId === c.id).length} محصول</span>
                            </span>
                          </a>
                        ))}
                        <a href="#/shop" className="mt-1 block rounded-lg bg-pine-soft px-3 py-2 text-center text-xs font-bold text-pine transition hover:bg-pine hover:text-cream">
                          مشاهدهٔ همهٔ محصولات
                        </a>
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={n.label}>
                    <a
                      href={n.href}
                      className={`relative flex h-10 items-center rounded-lg px-3.5 text-sm font-semibold transition ${active(n.match) ? "text-pine" : "text-ink-soft hover:bg-sand/70 hover:text-ink"}`}
                      aria-current={active(n.match) ? "page" : undefined}
                    >
                      {n.label}
                      {active(n.match) && <span className="absolute inset-x-3.5 -bottom-[0.55rem] h-0.5 rounded-full bg-saffron" />}
                    </a>
                  </li>
                )
              )}
            </ul>
          </nav>

          {/* actions */}
          <div className="flex items-center gap-1.5">
            <button onClick={() => setSearchOpen(true)} className="hidden h-10 items-center gap-2 rounded-lg border border-line bg-cream px-3.5 text-[0.8rem] text-ink-faint transition hover:border-ink-faint md:flex" aria-label="جستجو">
              <IconSearch className="h-4 w-4" />
              <span>جستجوی ادویه…</span>
              <kbd className="mr-4 rounded border border-line bg-paper px-1.5 py-0.5 text-[0.62rem] font-bold text-ink-faint">Ctrl K</kbd>
            </button>
            <button onClick={() => setSearchOpen(true)} className="grid h-10 w-10 place-items-center rounded-lg text-ink transition hover:bg-sand md:hidden" aria-label="جستجو">
              <IconSearch className="h-5 w-5" />
            </button>
            <a href="#/account" className="grid h-10 w-10 place-items-center rounded-lg text-ink transition hover:bg-sand" aria-label="حساب کاربری">
              <IconUser className="h-5 w-5" />
            </a>
            <a href="#/cart" className="relative grid h-10 w-10 place-items-center rounded-lg text-ink transition hover:bg-sand" aria-label={`سبد خرید، ${count} کالا`}>
              <IconBasket className="h-5 w-5" />
              {count > 0 && (
                <span key={count} className="anim-pop absolute -top-0.5 -left-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-saffron px-1 text-[0.62rem] font-extrabold text-night">
                  {new Intl.NumberFormat("fa-IR").format(count)}
                </span>
              )}
            </a>
          </div>
        </div>
      </header>

      {/* mobile nav drawer */}
      <Drawer open={navOpen} onClose={() => setNavOpen(false)} title="منوی فروشگاه">
        <nav aria-label="منوی موبایل">
          <ul className="space-y-1">
            {NAV.filter((n) => n.href !== "#categories").map((n) => (
              <li key={n.label}>
                <a href={n.href} className={`block rounded-lg px-3 py-2.5 text-sm font-bold transition ${active(n.match) ? "bg-pine-soft text-pine" : "text-ink hover:bg-sand"}`}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mb-2 mt-6 text-[0.68rem] font-bold text-ink-faint">دسته‌بندی‌ها</p>
          <ul className="space-y-2.5">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <a href={`#/shop?cat=${c.id}`} className="flex items-center gap-3 rounded-xl border border-line bg-cream p-2 transition hover:border-pine">
                  <img src={c.image} alt="" width={48} height={48} className="h-12 w-12 rounded-lg object-cover" />
                  <span>
                    <span className="block text-sm font-bold text-ink">{c.name}</span>
                    <span className="block text-[0.68rem] text-ink-soft">{c.desc}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Drawer>

      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </>
  );
};

/* ─── Search overlay: instant results + recent + empty state ───────── */
const SearchOverlay = ({ onClose }: { onClose: () => void }) => {
  const [q, setQ] = useState("");
  const [recent, setRecent] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("sohrabi-recent") ?? "[]");
    } catch {
      return [];
    }
  });
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const submit = (term: string) => {
    const t = term.trim();
    if (!t) return;
    const next = [t, ...recent.filter((r) => r !== t)].slice(0, 6);
    setRecent(next);
    localStorage.setItem("sohrabi-recent", JSON.stringify(next));
    navigate(`/shop?q=${encodeURIComponent(t)}`);
    onClose();
  };

  const results = useMemo(() => {
    const t = q.trim();
    if (t.length < 2) return null;
    const norm = (s: string) => s.replace(/ی/g, "ي").replace(/ک/g, "ك").toLowerCase();
    const products = PRODUCTS.filter(
      (p) => norm(p.name).includes(norm(t)) || p.tags.some((tag) => norm(tag).includes(norm(t)))
    ).slice(0, 5);
    const cats = CATEGORIES.filter((c) => norm(c.name).includes(norm(t)));
    return { products, cats, total: products.length + cats.length };
  }, [q]);

  const popular = ["زعفران", "ادویه پلو", "فلفل", "سماق"];

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="جستجو">
      <button className="anim-fade absolute inset-0 h-full w-full cursor-default bg-night/50" onClick={onClose} aria-label="بستن جستجو" />
      <div className="anim-rise absolute inset-x-0 top-0 mx-auto w-full max-w-2xl px-4 pt-[8vh]">
        <div className="overflow-hidden rounded-2xl border border-line bg-cream shadow-(--shadow-float)">
          <div className="flex items-center gap-3 border-b border-line-soft px-5">
            <IconSearch className="h-5 w-5 shrink-0 text-ink-faint" />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit(q)}
              placeholder="نام ادویه، چاشنی یا کاربردش را بنویسید…"
              className="h-14 flex-1 bg-transparent text-[0.95rem] text-ink outline-none placeholder:text-ink-faint"
              aria-label="عبارت جستجو"
            />
            {q && (
              <button onClick={() => setQ("")} aria-label="پاک کردن" className="text-ink-faint hover:text-ink"><IconClose className="h-4.5 w-4.5" /></button>
            )}
            <button onClick={onClose} className="hidden rounded-lg border border-line px-2 py-1 text-[0.65rem] font-bold text-ink-soft sm:block">Esc</button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-3">
            {/* live results */}
            {results && (
              <>
                {results.total === 0 && (
                  <div className="px-4 py-10 text-center">
                    <p className="display text-lg text-ink">چیزی برای «{q}» پیدا نشد</p>
                    <p className="mt-1.5 text-sm text-ink-soft">املای عبارت را بررسی کنید یا یکی از جستجوهای پرطرفدار را امتحان کنید.</p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      {popular.map((p) => (
                        <button key={p} onClick={() => submit(p)} className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink-soft transition hover:border-pine hover:text-pine">{p}</button>
                      ))}
                    </div>
                  </div>
                )}
                {results.cats.length > 0 && (
                  <div className="mb-2">
                    <p className="px-2 pb-1.5 text-[0.65rem] font-bold text-ink-faint">دسته‌بندی</p>
                    {results.cats.map((c) => (
                      <button key={c.id} onClick={() => { navigate(`/shop?cat=${c.id}`); onClose(); }} className="flex w-full items-center gap-3 rounded-xl p-2 text-right transition hover:bg-paper">
                        <span className="grid h-10 w-10 place-items-center rounded-lg bg-sand text-ink-soft"><IconTag className="h-4.5 w-4.5" /></span>
                        <span>
                          <span className="block text-sm font-bold text-ink">{c.name}</span>
                          <span className="block text-[0.68rem] text-ink-soft">{c.desc}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
                {results.products.length > 0 && (
                  <div>
                    <p className="px-2 pb-1.5 text-[0.65rem] font-bold text-ink-faint">محصولات</p>
                    {results.products.map((p) => (
                      <button key={p.slug} onClick={() => { navigate(`/product/${p.slug}`); onClose(); }} className="flex w-full items-center gap-3 rounded-xl p-2 text-right transition hover:bg-paper">
                        <img src={p.image} alt="" width={44} height={44} className="h-11 w-11 rounded-lg object-cover" />
                        <span className="flex-1">
                          <span className="block text-sm font-bold text-ink">{p.name}</span>
                          <span className="mt-0.5 flex gap-1">{p.badges.slice(0, 2).map((b) => <ProductBadge key={b} kind={b} />)}</span>
                        </span>
                        <span className="price-num text-sm text-pine">{new Intl.NumberFormat("fa-IR").format(p.variants[0].salePrice ?? p.variants[0].price)}</span>
                      </button>
                    ))}
                    <button onClick={() => submit(q)} className="mt-1 w-full rounded-xl bg-pine-soft py-2.5 text-center text-xs font-bold text-pine transition hover:bg-pine hover:text-cream">
                      مشاهدهٔ همهٔ نتایج در فروشگاه
                    </button>
                  </div>
                )}
              </>
            )}

            {/* idle: recent + popular */}
            {!results && (
              <div className="space-y-5 px-2 py-3">
                {recent.length > 0 && (
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <p className="flex items-center gap-1.5 text-[0.65rem] font-bold text-ink-faint"><IconHistory className="h-3.5 w-3.5" />جستجوهای اخیر</p>
                      <button onClick={() => { setRecent([]); localStorage.removeItem("sohrabi-recent"); }} className="text-[0.65rem] font-semibold text-ink-faint transition hover:text-paprika">حذف همه</button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recent.map((r) => (
                        <button key={r} onClick={() => submit(r)} className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink transition hover:border-pine hover:text-pine">{r}</button>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <p className="mb-2 text-[0.65rem] font-bold text-ink-faint">پرطرفدار این روزها</p>
                  <div className="flex flex-wrap gap-2">
                    {popular.map((p) => (
                      <button key={p} onClick={() => submit(p)} className="rounded-full bg-saffron-soft px-3.5 py-1.5 text-xs font-bold text-[#8a5f14] transition hover:bg-saffron hover:text-night">{p}</button>
                    ))}
                  </div>
                </div>
                <p className="border-t border-line-soft pt-3 text-center text-[0.68rem] text-ink-faint">
                  دنبال محصول خاصی هستید؟ <a href="#/shop" onClick={onClose} className="font-bold text-pine hover:underline">همهٔ فروشگاه را ببینید</a>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
