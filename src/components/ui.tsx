import React, { useEffect } from "react";
import { BADGE_LABEL, discountPercent, faNum, money, type BadgeKind, type Variant } from "../data/catalog";
import { navigate, useRoute } from "../lib/store";
import { IconBasket, IconCheck, IconChevronDown, IconClose, IconLock, IconMinus, IconPhone, IconPlus, IconShield, IconSpinner, IconStar } from "./icons";

/* ─── Logo ─────────────────────────────────────────────────────────── */
export const Logo = ({ compact = false, dark = false }: { compact?: boolean; dark?: boolean }) => (
  <a href="#/" className="group flex items-center gap-2.5" aria-label="ادویه‌سرای سهرابی — صفحهٔ اصلی">
    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 ${dark ? "bg-saffron text-night" : "bg-pine text-saffron"}`}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 10.5h15c0 3.6-2.2 6.3-5.5 7.2V20h-4v-2.3c-3.3-.9-5.5-3.6-5.5-7.2Z" />
        <path d="M12 10.5V6.2M12 6.2 16.8 4.6" />
        <path d="M8 10.5c.6-1.4 1-2 2.2-2.9" opacity="0.55" />
      </svg>
    </span>
    {!compact && (
      <span className="leading-none">
        <span className={`display block text-[1.35rem] ${dark ? "text-cream" : "text-ink"}`}>ادویه‌سرای سهرابی</span>
        <span className={`mt-0.5 block text-[0.65rem] font-medium tracking-[0.08em] ${dark ? "text-cream/60" : "text-ink-faint"}`}>از ۱۳۴۲ در بازار بزرگ</span>
      </span>
    )}
  </a>
);

/* ─── Buttons ──────────────────────────────────────────────────────── */
type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost" | "saffron";
  loading?: boolean;
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
};

export const Button = ({ variant = "primary", loading, size = "md", icon, className = "", children, disabled, ...rest }: BtnProps) => {
  const base = "inline-flex items-center justify-center gap-2 rounded-xl font-bold transition-all duration-200 select-none disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]";
  const sizes = { sm: "h-9 px-3.5 text-xs", md: "h-11 px-5 text-sm", lg: "h-[3.25rem] px-7 text-[0.95rem]" };
  const variants = {
    primary: "bg-pine text-cream hover:bg-pine-deep shadow-[0_1px_0_rgb(255_255_255/0.15)_inset]",
    saffron: "bg-saffron text-night hover:bg-[#c4861f]",
    outline: "border border-line bg-cream text-ink hover:border-ink-faint hover:bg-paper",
    ghost: "text-pine hover:bg-pine-soft",
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} disabled={disabled || loading} {...rest}>
      {loading ? <IconSpinner className="h-4.5 w-4.5" /> : icon}
      {children}
    </button>
  );
};

/* ─── Product badges ───────────────────────────────────────────────── */
const badgeTone: Record<BadgeKind, string> = {
  new: "bg-pine text-cream",
  bestseller: "bg-saffron text-night",
  sale: "bg-paprika text-cream",
  hot: "bg-night text-saffron",
  natural: "bg-moss text-cream",
};

export const ProductBadge = ({ kind }: { kind: BadgeKind }) => (
  <span className={`rounded-md px-2 py-0.5 text-[0.68rem] font-bold ${badgeTone[kind]}`}>{BADGE_LABEL[kind]}</span>
);

export const DiscountChip = ({ variant, size = "sm" }: { variant: Variant; size?: "sm" | "md" }) => {
  const d = discountPercent(variant);
  if (!d) return null;
  return (
    <span className={`inline-flex items-center rounded-md bg-paprika text-cream font-bold leading-none ${size === "sm" ? "px-1.5 py-1 text-[0.68rem]" : "px-2 py-1.5 text-xs"}`}>
      ٪{faNum(d)}
    </span>
  );
};

/* ─── Price ────────────────────────────────────────────────────────── */
export const PriceTag = ({ variant, size = "md", showOld = true }: { variant: Variant; size?: "sm" | "md" | "lg"; showOld?: boolean }) => {
  const current = variant.salePrice ?? variant.price;
  const sizes = {
    sm: { now: "text-[0.95rem]", old: "text-[0.7rem]", unit: "text-[0.62rem]" },
    md: { now: "text-[1.2rem]", old: "text-[0.78rem]", unit: "text-[0.68rem]" },
    lg: { now: "text-[1.7rem]", old: "text-[0.95rem]", unit: "text-[0.78rem]" },
  }[size];
  if (variant.stock === 0 && !variant.salePrice) {
    return <span className="text-sm font-bold text-ink-faint">ناموجود</span>;
  }
  return (
    <span className="inline-flex items-end gap-1.5 leading-none">
      {variant.salePrice && showOld && (
        <del className={`price-num text-ink-faint ${sizes.old}`}>{money(variant.price)}</del>
      )}
      <bdi className={`price-num ${variant.salePrice ? "text-paprika" : "text-ink"} ${sizes.now}`}>{money(current)}</bdi>
      <span className={`mb-0.5 font-medium text-ink-faint ${sizes.unit}`}>تومان</span>
    </span>
  );
};

/* ─── Rating ───────────────────────────────────────────────────────── */
export const Rating = ({ value, count, size = "sm" }: { value: number; count?: number; size?: "sm" | "md" }) => {
  const pct = (value / 5) * 100;
  const starCls = size === "sm" ? "h-3.5 w-3.5" : "h-4.5 w-4.5";
  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`امتیاز ${faNum(Math.round(value * 10) / 10)} از ۵`}>
      <span className="relative inline-flex" dir="ltr">
        <span className="flex gap-0.5 text-line">
          {[...Array(5)].map((_, i) => <IconStar key={i} className={starCls} />)}
        </span>
        <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pct}%` }}>
          <span className="flex gap-0.5 text-saffron">
            {[...Array(5)].map((_, i) => <IconStar key={i} className={starCls} />)}
          </span>
        </span>
      </span>
      <span className={`font-bold ${size === "sm" ? "text-[0.72rem]" : "text-xs"} text-ink`}>{faNum(Math.round(value * 10) / 10)}</span>
      {count !== undefined && <span className={`text-ink-faint ${size === "sm" ? "text-[0.68rem]" : "text-[0.75rem]"}`}>({faNum(count)} دیدگاه)</span>}
    </span>
  );
};

/* ─── Quantity stepper ─────────────────────────────────────────────── */
export const Stepper = ({ value, min = 1, max, onChange, small = false }: { value: number; min?: number; max: number; onChange: (v: number) => void; small?: boolean }) => {
  const btn = `grid place-items-center text-pine transition-colors hover:bg-pine-soft active:scale-90 disabled:text-ink-faint disabled:hover:bg-transparent ${small ? "h-8 w-8" : "h-10 w-10"}`;
  return (
    <div className={`inline-flex items-center overflow-hidden rounded-xl border border-line bg-cream ${small ? "h-8" : "h-10"}`}>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="افزایش تعداد">
        <IconPlus className={small ? "h-3.5 w-3.5" : "h-4 w-4"} />
      </button>
      <span className={`price-num grid min-w-9 place-items-center text-center text-sm font-bold ${small ? "min-w-8" : ""}`}>{faNum(value)}</span>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="کاهش تعداد">
        {value <= min ? <IconBasket className="h-3.5 w-3.5" /> : <IconMinus className={small ? "h-3.5 w-3.5" : "h-4 w-4"} />}
      </button>
    </div>
  );
};

/* ─── Breadcrumbs ──────────────────────────────────────────────────── */
export const Crumbs = ({ items }: { items: { label: string; href?: string }[] }) => (
  <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-1.5 text-[0.78rem] text-ink-soft">
    {items.map((it, i) => (
      <React.Fragment key={i}>
        {i > 0 && <IconChevronDown className="h-3 w-3 -rotate-90 text-ink-faint" />}
        {it.href ? (
          <a href={it.href} className="transition hover:text-pine hover:underline underline-offset-4">{it.label}</a>
        ) : (
          <span className="font-semibold text-ink">{it.label}</span>
        )}
      </React.Fragment>
    ))}
  </nav>
);

/* ─── Section heading ──────────────────────────────────────────────── */
export const SectionHead = ({ kicker, title, action }: { kicker?: string; title: string; action?: { label: string; href: string } }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div>
      {kicker && <p className="mb-1 flex items-center gap-2 text-xs font-bold text-saffron"><span className="inline-block h-[3px] w-6 rounded-full bg-saffron" />{kicker}</p>}
      <h2 className="display text-[1.6rem] leading-snug text-ink sm:text-[2rem]">{title}</h2>
    </div>
    {action && (
      <a href={action.href} className="group inline-flex items-center gap-1.5 text-sm font-bold text-pine transition hover:text-pine-deep">
        {action.label}
        <svg className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
      </a>
    )}
  </div>
);

/* ─── Empty state ──────────────────────────────────────────────────── */
export const EmptyState = ({ icon, title, desc, action }: { icon: React.ReactNode; title: string; desc: string; action?: React.ReactNode }) => (
  <div className="anim-rise flex flex-col items-center rounded-2xl border border-dashed border-line bg-cream/60 px-6 py-14 text-center">
    <span className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-sand text-ink-faint">{icon}</span>
    <h3 className="display text-xl text-ink">{title}</h3>
    <p className="mt-2 max-w-sm text-sm leading-7 text-ink-soft">{desc}</p>
    {action && <div className="mt-6">{action}</div>}
  </div>
);

/* ─── Drawer ───────────────────────────────────────────────────────── */
export const Drawer = ({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; footer?: React.ReactNode }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label={title}>
      <button className="anim-fade absolute inset-0 h-full w-full cursor-default bg-night/45" onClick={onClose} aria-label="بستن" />
      <div className="anim-drawer absolute inset-y-0 right-0 flex w-[min(22rem,90vw)] flex-col bg-paper shadow-(--shadow-float)">
        <div className="flex items-center justify-between border-b border-line bg-cream px-5 py-4">
          <h2 className="display text-lg text-ink">{title}</h2>
          <button onClick={onClose} aria-label="بستن" className="grid h-9 w-9 place-items-center rounded-lg text-ink-soft transition hover:bg-sand hover:text-ink">
            <IconClose className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer && <div className="border-t border-line bg-cream px-5 py-4">{footer}</div>}
      </div>
    </div>
  );
};

/* ─── Transaction header (cart / checkout isolation) ───────────────── */
export const TransactionHeader = () => {
  const route = useRoute();
  const isCheckout = route.path[0] === "checkout";
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container-cart flex h-16 items-center justify-between sm:h-[4.5rem]">
        <Logo compact />
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="hidden items-center gap-1.5 text-xs font-semibold text-moss sm:inline-flex">
            <IconLock className="h-4 w-4" />
            خرید امن و رمزنگاری‌شده
          </span>
          <a href="tel:02191004242" className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-cream px-3 py-1.5 text-xs font-bold text-ink transition hover:border-pine hover:text-pine">
            <IconPhone className="h-4 w-4" />
            <span className="hidden sm:inline">پشتیبانی خرید</span>
            <bdi className="price-num">۰۲۱-۹۱۰۰۴۲۴۲</bdi>
          </a>
        </div>
      </div>
      {/* progress hint — brand continuity, zero distraction */}
      <div className="container-cart pb-3">
        <ol className="flex items-center gap-2 text-[0.7rem] font-bold" aria-label="مراحل خرید">
          {[{ t: "سبد خرید", done: true }, { t: "اطلاعات و پرداخت", done: isCheckout, current: isCheckout }, { t: "تأیید سفارش", done: false }].map((s, i) => (
            <li key={i} className="flex items-center gap-2">
              {i > 0 && <span className={`h-px w-6 sm:w-10 ${s.done || s.current ? "bg-pine" : "bg-line"}`} />}
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${s.current ? "bg-pine text-cream" : s.done ? "text-pine" : "text-ink-faint"}`}>
                {s.done && !s.current ? <IconCheck className="h-3 w-3" /> : <span className={`grid h-3.5 w-3.5 place-items-center rounded-full border text-[0.55rem] leading-none ${s.current ? "border-cream" : "border-current"}`}>{faNum(i + 1)}</span>}
                {s.t}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </header>
  );
};

/* ─── Trust strip (shared) ─────────────────────────────────────────── */
export const TrustMini = ({ className = "" }: { className?: string }) => (
  <ul className={`flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.75rem] font-semibold text-ink-soft ${className}`}>
    <li className="flex items-center gap-1.5"><IconShield className="h-4 w-4 text-pine" />ضمانت اصالت و بازگشت ۷ روزه</li>
    <li className="flex items-center gap-1.5"><IconLock className="h-4 w-4 text-pine" />درگاه پرداخت رسمی</li>
    <li className="flex items-center gap-1.5"><IconPhone className="h-4 w-4 text-pine" />پاسخ‌گویی ۸ صبح تا ۱۰ شب</li>
  </ul>
);
