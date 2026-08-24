import { useState } from "react";
import { bySlug, categoryOf, faNum, FREE_SHIPPING_THRESHOLD, money, productPrice } from "../data/catalog";
import { navigate, useCart, useToast } from "../lib/store";
import { IconBasket, IconClose, IconLock, IconShield, IconTag, IconTrash, IconTruck } from "../components/icons";
import { Button, EmptyState, Stepper, TransactionHeader, TrustMini } from "../components/ui";

export const CartPage = () => {
  const { items, setQty, removeItem, subtotal, savings, coupon, couponDiscount, applyCoupon, removeCoupon } = useCart();
  const toast = useToast();
  const [code, setCode] = useState("");
  const [couponError, setCouponError] = useState("");
  const [applying, setApplying] = useState(false);

  const rows = items
    .map((i) => {
      const p = bySlug(i.slug);
      if (!p) return null;
      const v = productPrice(p, i.variantId);
      return { item: i, product: p, variant: v, unit: v.salePrice ?? v.price, total: (v.salePrice ?? v.price) * i.qty };
    })
    .filter(Boolean) as { item: { slug: string; variantId: string; qty: number }; product: NonNullable<ReturnType<typeof bySlug>>; variant: ReturnType<typeof productPrice>; unit: number; total: number }[];

  const payable = Math.max(subtotal - couponDiscount, 0);
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0);
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  const onRemove = (slug: string, variantId: string) => {
    const row = rows.find((r) => r.item.slug === slug && r.item.variantId === variantId);
    removeItem(slug, variantId);
    if (row) {
      toast.push({
        kind: "info",
        title: "از سبد حذف شد",
        desc: row.product.name,
        action: { label: "بازگردانی", onClick: () => setQty(slug, variantId, row.item.qty) },
      });
    }
  };

  const onApplyCoupon = async () => {
    if (!code.trim()) {
      setCouponError("کد تخفیف را وارد کنید.");
      return;
    }
    setApplying(true);
    await new Promise((r) => setTimeout(r, 500));
    const res = applyCoupon(code);
    setApplying(false);
    if (res.ok) {
      setCouponError("");
      setCode("");
      toast.push({ kind: "success", title: "کد تخفیف اعمال شد", desc: res.message });
    } else {
      setCouponError(res.message);
    }
  };

  return (
    <div className="min-h-screen bg-paper">
      <TransactionHeader />

      <main className="container-cart py-8 sm:py-10">
        {rows.length === 0 ? (
          <EmptyState
            icon={<IconBasket className="h-7 w-7" />}
            title="سبد خریدتان خالی است"
            desc="هنوز ادویه‌ای انتخاب نکرده‌اید. از قفسه‌های فروشگاه شروع کنید؛ عطر بازار منتظر است."
            action={
              <div className="flex flex-wrap justify-center gap-3">
                <Button size="lg" onClick={() => navigate("/shop")}>مشاهدهٔ فروشگاه</Button>
                <Button size="lg" variant="outline" onClick={() => navigate("/product/saffron-sargol")}>پیشنهاد ویژه: زعفران سرگل</Button>
              </div>
            }
          />
        ) : (
          <div className="anim-rise grid gap-6 lg:grid-cols-[1fr_330px]">
            {/* items */}
            <section aria-label="اقلام سبد خرید">
              <h1 className="display text-[1.7rem] text-ink sm:text-[2rem]">سبد خرید</h1>
              <p className="mt-1 text-[0.78rem] font-semibold text-ink-faint">{faNum(rows.length)} قلم کالا — {faNum(rows.reduce((s, r) => s + r.item.qty, 0))} بسته</p>

              <ul className="mt-5 divide-y divide-line-soft rounded-2xl border border-line bg-cream">
                {rows.map(({ item, product, variant, unit, total }) => (
                  <li key={`${item.slug}-${item.variantId}`} className="flex gap-4 p-4 sm:p-5">
                    <a href={`#/product/${product.slug}`} className="shrink-0">
                      <img src={product.image} alt={product.name} width={88} height={88} loading="lazy" className="h-20 w-20 rounded-xl border border-line-soft object-cover sm:h-22 sm:w-22" />
                    </a>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <a href={`#/product/${product.slug}`} className="block truncate text-[0.88rem] font-bold text-ink transition hover:text-pine">{product.name}</a>
                          <p className="mt-0.5 text-[0.7rem] font-semibold text-ink-faint">{variant.label} · {categoryOf(product).name}</p>
                        </div>
                        <button onClick={() => onRemove(item.slug, item.variantId)} aria-label={`حذف ${product.name}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-ink-faint transition hover:bg-paprika-soft hover:text-paprika">
                          <IconTrash className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                        <Stepper small value={item.qty} max={variant.stock} onChange={(v) => setQty(item.slug, item.variantId, v)} />
                        <div className="text-left">
                          {variant.salePrice && <del className="price-num ml-2 text-[0.7rem] text-ink-faint">{money(variant.price)}</del>}
                          <bdi className={`price-num text-[1.05rem] ${variant.salePrice ? "text-paprika" : "text-ink"}`}>{money(total)}</bdi>
                          <span className="mr-1 text-[0.62rem] text-ink-faint">تومان</span>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* coupon */}
              <div className="mt-5 rounded-2xl border border-line bg-cream p-5">
                <label htmlFor="coupon" className="mb-2 flex items-center gap-2 text-[0.8rem] font-extrabold text-ink">
                  <IconTag className="h-4.5 w-4.5 text-pine" />کد تخفیف دارید؟
                </label>
                {coupon ? (
                  <div className="flex items-center justify-between rounded-xl border border-moss/30 bg-moss-soft px-4 py-3">
                    <p className="text-[0.8rem] font-bold text-moss">«{coupon.code}» اعمال شد — {coupon.label}</p>
                    <button onClick={() => { removeCoupon(); toast.push({ kind: "info", title: "کد تخفیف حذف شد" }); }} aria-label="حذف کد تخفیف" className="text-moss transition hover:text-paprika">
                      <IconClose className="h-4.5 w-4.5" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex gap-2.5">
                      <input id="coupon" value={code} onChange={(e) => { setCode(e.target.value); setCouponError(""); }} onKeyDown={(e) => e.key === "Enter" && onApplyCoupon()}
                        placeholder="مثلاً SOHRABI10" className="field flex-1" dir="ltr" style={{ textAlign: "left" }} aria-invalid={!!couponError} aria-describedby={couponError ? "coupon-error" : undefined} />
                      <Button variant="outline" onClick={onApplyCoupon} loading={applying} className="shrink-0">اعمال کد</Button>
                    </div>
                    {couponError && <p id="coupon-error" role="alert" className="anim-rise mt-2 text-[0.75rem] font-bold text-paprika">{couponError}</p>}
                  </>
                )}
              </div>

              <a href="#/shop" className="mt-5 inline-flex items-center gap-2 text-[0.8rem] font-bold text-pine transition hover:text-pine-deep">
                <svg className="h-4 w-4 rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
                ادامهٔ خرید از فروشگاه
              </a>
            </section>

            {/* summary */}
            <aside aria-label="خلاصهٔ سفارش" className="lg:sticky lg:top-32 lg:self-start">
              <div className="rounded-2xl border border-line bg-cream p-6">
                <h2 className="display text-lg text-ink">خلاصهٔ سفارش</h2>

                {/* free shipping progress */}
                <div className="mt-4 rounded-xl bg-paper p-3.5">
                  <p className="flex items-center gap-1.5 text-[0.72rem] font-bold text-ink-soft">
                    <IconTruck className="h-4 w-4 text-pine" />
                    {remaining > 0 ? (
                      <>تا <b className="text-pine">ارسال رایگان</b>، {money(remaining)} تومان مانده</>
                    ) : (
                      <span className="text-moss">تبریک! ارسال این سفارش رایگان است.</span>
                    )}
                  </p>
                  <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-sand">
                    <div className="h-full rounded-full bg-pine transition-all duration-700" style={{ width: `${progress}%` }} />
                  </div>
                </div>

                <dl className="mt-5 space-y-3 text-[0.85rem]">
                  <div className="flex justify-between">
                    <dt className="text-ink-soft">جمع کالاها</dt>
                    <dd className="price-num font-bold text-ink">{money(subtotal)} <span className="text-[0.62rem] font-normal text-ink-faint">تومان</span></dd>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-moss">
                      <dt>تخفیف محصولات</dt>
                      <dd className="price-num font-bold">− {money(savings)}</dd>
                    </div>
                  )}
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-moss">
                      <dt>کد تخفیف ({coupon?.code})</dt>
                      <dd className="price-num font-bold">− {money(couponDiscount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-ink-soft">
                    <dt>هزینهٔ ارسال</dt>
                    <dd className="text-[0.75rem] font-semibold">در مرحلهٔ بعد، بر اساس شهر</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-dashed border-line pt-4">
                    <dt className="text-[0.9rem] font-extrabold text-ink">مبلغ قابل پرداخت</dt>
                    <dd><bdi className={`price-num text-[1.5rem] ${couponDiscount > 0 ? "text-paprika" : "text-ink"}`}>{money(payable)}</bdi> <span className="text-[0.68rem] text-ink-faint">تومان</span></dd>
                  </div>
                </dl>

                <Button size="lg" className="mt-6 w-full" onClick={() => navigate("/checkout")}>
                  ادامهٔ فرایند خرید
                  <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
                </Button>

                <p className="mt-4 flex items-center justify-center gap-1.5 text-[0.68rem] font-semibold text-ink-faint">
                  <IconShield className="h-3.5 w-3.5 text-moss" />بازگشت تا ۷ روز · <IconLock className="h-3.5 w-3.5 text-moss" />پرداخت امن بانکی
                </p>
              </div>
            </aside>
          </div>
        )}
      </main>

      {/* minimal transaction footer */}
      <footer className="border-t border-line bg-cream/60">
        <div className="container-cart flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <TrustMini />
          <p className="text-[0.7rem] text-ink-faint">© ادویه‌سرای سهرابی</p>
        </div>
      </footer>
    </div>
  );
};

export default CartPage;
