import { useState } from "react";
import { bySlug, categoryOf, faNum, isAvailable, type Product } from "../data/catalog";
import { navigate, useCart, useToast } from "../lib/store";
import { IconBasket, IconCheck, IconPlus, IconSpinner } from "./icons";
import { DiscountChip, PriceTag, ProductBadge, Rating } from "./ui";

export const AddToCartButton = ({ slug, variantId, qty = 1, full = false, label = "افزودن به سبد", size = "md" }: { slug: string; variantId?: string; qty?: number; full?: boolean; label?: string; size?: "md" | "lg" }) => {
  const [state, setState] = useState<"idle" | "adding" | "added" | "waiting">("idle");
  const { addItem } = useCart();
  const toast = useToast();
  const p = bySlug(slug);
  if (!p) return null;
  const variant = p.variants.find((v) => v.id === variantId) ?? p.variants[0];
  const unavailable = variant.stock === 0;

  const onAdd = async () => {
    if (state !== "idle") return;
    setState("adding");
    const res = await addItem(slug, variant.id, qty);
    setState(res.ok ? "added" : "idle");
    toast.push({
      kind: res.ok ? "success" : "error",
      title: res.ok ? "به سبد خرید اضافه شد" : res.message,
      desc: res.ok ? `${p.name} — ${variant.label}` : undefined,
      action: res.ok ? { label: "مشاهدهٔ سبد خرید", onClick: () => navigate("/cart") } : undefined,
    });
    if (res.ok) window.setTimeout(() => setState("idle"), 1500);
  };

  const onWaitlist = () => {
    if (state === "waiting") return;
    setState("waiting");
    toast.push({ kind: "info", title: "در لیست انتظار قرار گرفتید", desc: `به‌محض موجود شدن «${p.name}» خبرتان می‌دهیم.` });
  };

  const cls = full
    ? `flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold transition-all duration-200 active:scale-[0.98] ${
        unavailable
          ? "cursor-not-allowed bg-sand text-ink-faint"
          : state === "added"
            ? "bg-moss text-cream"
            : "bg-pine text-cream hover:bg-pine-deep shadow-(--shadow-lift)"
      }`
    : `inline-flex items-center justify-center gap-1.5 rounded-lg text-xs font-bold transition-all duration-200 active:scale-95 ${
        size === "lg" ? "h-11 px-5" : "h-9 px-3"
      } ${
        unavailable
          ? "cursor-not-allowed bg-sand text-ink-faint"
          : state === "added"
            ? "bg-moss text-cream"
            : "bg-pine text-cream hover:bg-pine-deep"
      }`;

  if (unavailable) {
    return (
      <button className={cls} onClick={onWaitlist} aria-live="polite">
        {state === "waiting" ? <IconCheck className="h-4 w-4" /> : <IconPlus className="h-4 w-4" />}
        <span className={full || size === "lg" ? "" : "hidden sm:inline"}>{state === "waiting" ? "در لیست انتظار" : "خبرم کن"}</span>
      </button>
    );
  }

  return (
    <button className={cls} onClick={onAdd} aria-label={`${label}: ${p.name} (${variant.label})`} aria-live="polite">
      {state === "adding" ? <IconSpinner className="h-4 w-4" /> : state === "added" ? <IconCheck className="h-4 w-4" /> : <IconPlus className="h-4 w-4" />}
      <span className={full || size === "lg" ? "" : "hidden sm:inline"}>
        {state === "adding" ? "در حال افزودن…" : state === "added" ? "اضافه شد" : label}
      </span>
    </button>
  );
};

export const ProductCard = ({ product, eager = false }: { product: Product; eager?: boolean }) => {
  const available = isAvailable(product);
  const defaultVariant = product.variants[0];
  const cat = categoryOf(product);
  const hasVariants = product.variants.length > 1;

  return (
    <article className="group/card relative flex flex-col overflow-hidden rounded-xl border border-line bg-cream transition-all duration-300 hover:-translate-y-1 hover:border-ink-faint/50 hover:shadow-(--shadow-lift)">
      <a href={`#/product/${product.slug}`} className="absolute inset-0 z-10" aria-label={`مشاهدهٔ ${product.name}`}>
        <span className="sr-only">مشاهدهٔ محصول</span>
      </a>

      {/* media */}
      <div className="card-media relative aspect-square overflow-hidden bg-sand/50">
        <img
          src={product.image}
          alt={product.name}
          width={640}
          height={640}
          loading={eager ? "eager" : "lazy"}
          className={`h-full w-full object-cover ${!available ? "opacity-55 saturate-50" : ""}`}
        />
        <div className="absolute top-3 right-3 z-10 flex flex-col items-start gap-1.5">
          {product.badges.map((b) => <ProductBadge key={b} kind={b} />)}
          {!available && <span className="rounded-md bg-ink/80 px-2 py-0.5 text-[0.68rem] font-bold text-cream">اتمام موجودی</span>}
        </div>
        {defaultVariant.salePrice && (
          <div className="absolute top-3 left-3 z-10"><DiscountChip variant={defaultVariant} /></div>
        )}
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-[0.68rem] font-semibold text-ink-faint">{cat.name}</p>
        <h3 className="line-clamp-2 min-h-[2.7em] text-[0.92rem] font-bold leading-[1.45] text-ink transition-colors group-hover/card:text-pine">
          {product.name}
        </h3>
        <Rating value={product.rating} count={product.reviewCount} />

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div className="flex flex-col gap-1">
            {hasVariants && <span className="text-[0.65rem] font-medium text-ink-faint">از {faNum(product.variants.length)} وزن</span>}
            <PriceTag variant={defaultVariant} size="sm" />
          </div>
          <div className="relative z-20">
            <AddToCartButton slug={product.slug} />
          </div>
        </div>
      </div>
    </article>
  );
};
