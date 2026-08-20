import { useMemo, useRef, useState } from "react";
import { bySlug, faNum, FREE_SHIPPING_THRESHOLD, money, productPrice, SHIPPING_METHODS } from "../data/catalog";
import { navigate, saveOrder, useCart, useToast, type Order } from "../lib/store";
import { IconCard, IconChevronDown, IconLock, IconPhone, IconShield, IconTruck, IconWallet } from "../components/icons";
import { Button, TransactionHeader, TrustMini } from "../components/ui";

const toEn = (s: string) => s.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

type Form = { name: string; phone: string; city: string; address: string; postal: string; note: string };
const EMPTY: Form = { name: "", phone: "", city: "", address: "", postal: "", note: "" };

const validate = (f: Form) => {
  const e: Partial<Record<keyof Form, string>> = {};
  if (f.name.trim().length < 3) e.name = "نام و نام خانوادگی را کامل وارد کنید (حداقل ۳ حرف).";
  if (!/^09\d{9}$/.test(toEn(f.phone).trim())) e.phone = "شمارهٔ موبایل واردشده معتبر نیست؛ نمونهٔ درست: ۰۹۱۲۳۴۵۶۷۸۹";
  if (f.city.trim().length < 2) e.city = "نام شهر را وارد کنید.";
  if (f.address.trim().length < 10) e.address = "آدرس باید دقیق‌تر باشد؛ حداقل ۱۰ حرف با جزئیاتی مثل پلاک و واحد.";
  if (f.postal.trim() && !/^\d{10}$/.test(toEn(f.postal).trim())) e.postal = "کد پستی باید دقیقاً ۱۰ رقم باشد.";
  return e;
};

const Field = ({ id, label, required, error, children }: { id: string; label: string; required?: boolean; error?: string; children: React.ReactNode }) => (
  <div>
    <label htmlFor={id} className="field-label">
      {label} {required && <span className="text-paprika">*</span>} {error && <span className="mr-1 text-[0.68rem] font-bold text-paprika">— {error}</span>}
    </label>
    {children}
  </div>
);

export const CheckoutPage = () => {
  const { items, subtotal, coupon, couponDiscount, clear } = useCart();
  const toast = useToast();
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Form, boolean>>>({});
  const [shipping, setShipping] = useState(SHIPPING_METHODS[0].id);
  const [payment, setPayment] = useState("online");
  const [paying, setPaying] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const rows = useMemo(
    () =>
      items
        .map((i) => {
          const p = bySlug(i.slug);
          if (!p) return null;
          const v = productPrice(p, i.variantId);
          return { key: `${i.slug}-${i.variantId}`, slug: i.slug, variantId: i.variantId, name: p.name, variant: v.label, image: p.image, qty: i.qty, unit: v.salePrice ?? v.price };
        })
        .filter(Boolean) as { key: string; slug: string; variantId: string; name: string; variant: string; image: string; qty: number; unit: number }[],
    [items]
  );

  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipMethod = SHIPPING_METHODS.find((m) => m.id === shipping)!;
  const shipCost = freeShipping && shipping === "pishtaz" ? 0 : shipMethod.price;
  const total = Math.max(subtotal - couponDiscount + shipCost, 0);

  if (rows.length === 0 && !paying) {
    return (
      <div className="min-h-screen bg-paper">
        <TransactionHeader />
        <main className="container-cart py-16 text-center">
          <h1 className="display text-2xl text-ink">سبد خریدی برای تکمیل نیست</h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-ink-soft">احتمالاً خرید قبلی تکمیل شده یا سبد خالی است. اول چند قلم ادویه انتخاب کنید.</p>
          <Button size="lg" className="mt-6" onClick={() => navigate("/shop")}>بازگشت به فروشگاه</Button>
        </main>
      </div>
    );
  }

  const setField = (k: keyof Form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (touched[k]) setErrors(validate({ ...form, [k]: v }));
  };
  const onBlur = (k: keyof Form) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(form));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    setTouched({ name: true, phone: true, city: true, address: true, postal: true });
    if (Object.keys(errs).length) {
      const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      toast.push({ kind: "error", title: "چند مورد را اصلاح کنید", desc: "خطاهای فرم را ببینید؛ همهٔ موارد نزدیک فیلد مربوطه نوشته شده." });
      return;
    }
    setPaying(true);
    await new Promise((r) => setTimeout(r, 1700)); // اتصال شبیه‌سازی‌شده به درگاه
    const order: Order = {
      id: `SH-${String(Math.floor(100000 + Math.random() * 900000))}`,
      date: new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(new Date()),
      items: rows.map((r) => ({ slug: r.slug, variantId: r.variantId, qty: r.qty, name: r.name, unit: r.unit })),
      total,
      status: "در حال آماده‌سازی",
      customer: { name: form.name.trim(), phone: form.phone.trim(), address: form.address.trim(), city: form.city.trim() },
      shipping: `${shipMethod.name} — ${shipMethod.days}`,
      payment: payment === "online" ? "پرداخت آنلاین (درگاه بانکی)" : "کارت به کارت",
    };
    saveOrder(order);
    clear();
    navigate(`/order/${order.id}`);
  };

  const err = (k: keyof Form) => (touched[k] ? errors[k] : undefined);

  return (
    <div className="min-h-screen bg-paper">
      <TransactionHeader />

      <main className="container-checkout py-8 sm:py-10">
        <form ref={formRef} onSubmit={onSubmit} noValidate className="anim-rise grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
          <div className="space-y-6">
            <h1 className="display text-[1.7rem] text-ink sm:text-[2rem]">تکمیل خرید</h1>

            {/* customer */}
            <section className="rounded-2xl border border-line bg-cream p-5 sm:p-6" aria-label="اطلاعات گیرنده">
              <h2 className="mb-4 flex items-center gap-2.5 text-[0.92rem] font-extrabold text-ink">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-pine text-xs font-extrabold text-cream">۱</span>
                اطلاعات گیرنده
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="f-name" label="نام و نام خانوادگی" required error={err("name")}>
                  <input id="f-name" className="field" value={form.name} onChange={(e) => setField("name", e.target.value)} onBlur={() => onBlur("name")} placeholder="مثلاً سارا سهرابی" aria-invalid={!!err("name")} autoComplete="name" />
                </Field>
                <Field id="f-phone" label="شمارهٔ موبایل" required error={err("phone")}>
                  <input id="f-phone" className="field" dir="ltr" style={{ textAlign: "right" }} inputMode="tel" value={form.phone} onChange={(e) => setField("phone", e.target.value)} onBlur={() => onBlur("phone")} placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹" aria-invalid={!!err("phone")} autoComplete="tel" />
                </Field>
              </div>
            </section>

            {/* shipping info */}
            <section className="rounded-2xl border border-line bg-cream p-5 sm:p-6" aria-label="آدرس ارسال">
              <h2 className="mb-4 flex items-center gap-2.5 text-[0.92rem] font-extrabold text-ink">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-pine text-xs font-extrabold text-cream">۲</span>
                آدرس ارسال
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="f-city" label="شهر" required error={err("city")}>
                  <input id="f-city" className="field" value={form.city} onChange={(e) => setField("city", e.target.value)} onBlur={() => onBlur("city")} placeholder="مثلاً تهران" aria-invalid={!!err("city")} autoComplete="address-level2" />
                </Field>
                <Field id="f-postal" label="کد پستی (اختیاری)" error={err("postal")}>
                  <input id="f-postal" className="field" dir="ltr" style={{ textAlign: "right" }} inputMode="numeric" value={form.postal} onChange={(e) => setField("postal", e.target.value)} onBlur={() => onBlur("postal")} placeholder="۱۰ رقم" aria-invalid={!!err("postal")} autoComplete="postal-code" />
                </Field>
              </div>
              <div className="mt-4">
                <Field id="f-address" label="آدرس کامل" required error={err("address")}>
                  <textarea id="f-address" className="field min-h-24 resize-y" value={form.address} onChange={(e) => setField("address", e.target.value)} onBlur={() => onBlur("address")} placeholder="خیابان، کوچه، پلاک، واحد…" aria-invalid={!!err("address")} autoComplete="street-address" />
                </Field>
              </div>
              <div className="mt-4">
                <Field id="f-note" label="توضیحات برای پیک (اختیاری)">
                  <input id="f-note" className="field" value={form.note} onChange={(e) => setField("note", e.target.value)} placeholder="مثلاً زنگ نزنید، تماس بگیرید" />
                </Field>
              </div>
            </section>

            {/* shipping method */}
            <section className="rounded-2xl border border-line bg-cream p-5 sm:p-6" aria-label="روش ارسال">
              <h2 className="mb-4 flex items-center gap-2.5 text-[0.92rem] font-extrabold text-ink">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-pine text-xs font-extrabold text-cream">۳</span>
                روش ارسال
              </h2>
              <div className="space-y-2.5">
                {SHIPPING_METHODS.map((m) => {
                  const cost = freeShipping && m.id === "pishtaz" ? 0 : m.price;
                  const on = shipping === m.id;
                  return (
                    <label key={m.id} className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 transition ${on ? "border-pine bg-pine-soft/60 ring-1 ring-pine/30" : "border-line bg-paper hover:border-ink-faint"}`}>
                      <span className="flex items-center gap-3">
                        <input type="radio" name="ship" checked={on} onChange={() => setShipping(m.id)} className="accent-pine" />
                        <span>
                          <span className="flex items-center gap-2 text-sm font-bold text-ink"><IconTruck className={`h-4.5 w-4.5 ${on ? "text-pine" : "text-ink-faint"}`} />{m.name}</span>
                          <span className="block text-[0.7rem] text-ink-soft">{m.desc}</span>
                        </span>
                      </span>
                      <bdi className={`price-num text-sm font-bold ${cost === 0 ? "text-moss" : "text-ink"}`}>{cost === 0 ? "رایگان" : `${money(cost)} تومان`}</bdi>
                    </label>
                  );
                })}
              </div>
            </section>

            {/* payment */}
            <section className="rounded-2xl border border-line bg-cream p-5 sm:p-6" aria-label="روش پرداخت">
              <h2 className="mb-4 flex items-center gap-2.5 text-[0.92rem] font-extrabold text-ink">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-pine text-xs font-extrabold text-cream">۴</span>
                روش پرداخت
              </h2>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {[
                  { id: "online", icon: <IconCard className="h-5 w-5" />, t: "پرداخت آنلاین", d: "درگاه امن بانکی — شاپرک" },
                  { id: "card", icon: <IconWallet className="h-5 w-5" />, t: "کارت به کارت", d: "ارسال رسید پس از ثبت سفارش" },
                ].map((p) => {
                  const on = payment === p.id;
                  return (
                    <label key={p.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${on ? "border-pine bg-pine-soft/60 ring-1 ring-pine/30" : "border-line bg-paper hover:border-ink-faint"}`}>
                      <input type="radio" name="pay" checked={on} onChange={() => setPayment(p.id)} className="accent-pine" />
                      <span className={on ? "text-pine" : "text-ink-faint"}>{p.icon}</span>
                      <span>
                        <span className="block text-sm font-bold text-ink">{p.t}</span>
                        <span className="block text-[0.68rem] text-ink-soft">{p.d}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>
          </div>

          {/* ─── Summary ─── */}
          <aside className="rounded-2xl border border-line bg-cream lg:sticky lg:top-32" aria-label="خلاصهٔ سفارش">
            <button type="button" onClick={() => setSummaryOpen((v) => !v)} aria-expanded={summaryOpen} className="flex w-full items-center justify-between p-5 lg:cursor-default">
              <h2 className="display text-lg text-ink">خلاصهٔ سفارش</h2>
              <span className="flex items-center gap-2 text-[0.7rem] font-bold text-ink-soft">
                {faNum(rows.reduce((s, r) => s + r.qty, 0))} بسته
                <IconChevronDown className={`h-4 w-4 transition-transform duration-300 lg:hidden ${summaryOpen ? "rotate-180" : ""}`} />
              </span>
            </button>

            <div className={`${summaryOpen ? "block" : "hidden"} px-5 pb-5 lg:block`}>
              <ul className="max-h-64 space-y-3 overflow-y-auto rounded-xl bg-paper p-3.5">
                {rows.map((r) => (
                  <li key={r.key} className="flex items-center gap-3">
                    <span className="relative shrink-0">
                      <img src={r.image} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 rounded-lg border border-line-soft object-cover" />
                      <span className="absolute -top-1.5 -left-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-pine px-1 text-[0.6rem] font-extrabold text-cream">{faNum(r.qty)}</span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.78rem] font-bold text-ink">{r.name}</span>
                      <span className="block text-[0.62rem] text-ink-faint">{r.variant}</span>
                    </span>
                    <bdi className="price-num text-[0.78rem] text-ink">{money(r.unit * r.qty)}</bdi>
                  </li>
                ))}
              </ul>

              <dl className="mt-4 space-y-2.5 text-[0.82rem]">
                <div className="flex justify-between"><dt className="text-ink-soft">جمع کالاها</dt><dd className="price-num font-bold">{money(subtotal)} تومان</dd></div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-moss"><dt>کد تخفیف ({coupon?.code})</dt><dd className="price-num font-bold">− {money(couponDiscount)}</dd></div>
                )}
                <div className="flex justify-between">
                  <dt className="text-ink-soft">هزینهٔ ارسال — {shipMethod.name}</dt>
                  <dd className={`price-num font-bold ${shipCost === 0 ? "text-moss" : ""}`}>{shipCost === 0 ? "رایگان" : `${money(shipCost)} تومان`}</dd>
                </div>
                <div className="flex items-center justify-between border-t border-dashed border-line pt-3.5">
                  <dt className="text-[0.9rem] font-extrabold text-ink">مبلغ قابل پرداخت</dt>
                  <dd><bdi className="price-num text-[1.45rem] text-paprika">{money(total)}</bdi> <span className="text-[0.65rem] text-ink-faint">تومان</span></dd>
                </div>
              </dl>

              <Button type="submit" size="lg" className="mt-5 w-full" loading={paying}>
                {paying ? "در حال اتصال به درگاه پرداخت…" : payment === "online" ? "پرداخت امن و ثبت سفارش" : "ثبت سفارش و دریافت شماره‌کارت"}
              </Button>
              <p className="mt-3.5 flex items-center justify-center gap-1.5 text-[0.68rem] font-semibold text-ink-faint">
                <IconLock className="h-3.5 w-3.5 text-moss" />اتصال رمزنگاری‌شده · <IconShield className="h-3.5 w-3.5 text-moss" />ضمانت بازگشت ۷ روزه
              </p>
            </div>
          </aside>
        </form>

        {/* mobile sticky pay bar */}
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 p-3 backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
            <div>
              <p className="text-[0.62rem] font-semibold text-ink-faint">قابل پرداخت</p>
              <bdi className="price-num text-lg text-paprika">{money(total)}</bdi> <span className="text-[0.62rem] text-ink-faint">تومان</span>
            </div>
            <Button size="lg" loading={paying} onClick={() => formRef.current?.requestSubmit()}>
              {paying ? "در حال پرداخت…" : "پرداخت"}
            </Button>
          </div>
        </div>
      </main>

      <footer className="border-t border-line bg-cream/60 pb-24 lg:pb-0">
        <div className="container-cart flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <TrustMini />
          <a href="tel:02191004242" className="flex items-center gap-1.5 text-[0.72rem] font-bold text-pine"><IconPhone className="h-4 w-4" />سؤالی دارید؟ <bdi className="price-num">۰۲۱-۹۱۰۰۴۲۴۲</bdi></a>
        </div>
      </footer>
    </div>
  );
};

export default CheckoutPage;
