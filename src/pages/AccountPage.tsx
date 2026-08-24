import { useEffect, useState } from "react";
import { faNum, money } from "../data/catalog";
import { getOrders, useToast, useUser } from "../lib/store";
import { IconBasket, IconBox, IconLogout, IconPackage, IconUser } from "../components/icons";
import { Button, EmptyState } from "../components/ui";

const toEn = (s: string) => s.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

export const AccountPage = () => {
  const { user, login, logout } = useUser();
  const toast = useToast();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ name: "", phone: "" });
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [orders, setOrders] = useState(getOrders);
  const [openOrder, setOpenOrder] = useState<string | null>(null);

  useEffect(() => {
    if (user) setOrders(getOrders());
  }, [user]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: { name?: string; phone?: string } = {};
    if (mode === "register" && form.name.trim().length < 3) errs.name = "نام و نام خانوادگی را کامل وارد کنید.";
    if (!/^09\d{9}$/.test(toEn(form.phone).trim())) errs.phone = "شمارهٔ موبایل واردشده معتبر نیست؛ نمونه: ۰۹۱۲۳۴۵۶۷۸۹";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    login({ name: mode === "register" ? form.name.trim() : `مشتری ${toEn(form.phone).slice(-4)}`, phone: form.phone.trim() });
    toast.push({ kind: "success", title: mode === "register" ? "حساب شما ساخته شد" : "خوش آمدید!", desc: "به ادویه‌سرای سهرابی خوش آمدید." });
  };

  const saveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 3 || !/^09\d{9}$/.test(toEn(form.phone).trim())) {
      toast.push({ kind: "error", title: "اطلاعات را کامل کنید", desc: "نام حداقل ۳ حرف و موبایل باید با ۰۹ شروع شود." });
      return;
    }
    login({ name: form.name.trim(), phone: form.phone.trim() });
    toast.push({ kind: "success", title: "اطلاعات حساب ذخیره شد" });
  };

  return (
    <div className="container-form py-10 sm:py-14">
      <h1 className="display text-[1.9rem] text-ink sm:text-[2.2rem]">حساب کاربری</h1>
      <p className="mt-2 text-[0.85rem] text-ink-soft">
        {user ? "سفارش‌ها و اطلاعات حساب‌تان این‌جاست." : "برای پیگیری سفارش‌ها وارد شوید یا حساب بسازید؛ کمتر از یک دقیقه طول می‌کشد."}
      </p>

      {!user ? (
        <div className="anim-rise mt-8 rounded-2xl border border-line bg-cream p-6 sm:p-8">
          <div className="mb-6 grid grid-cols-2 rounded-xl bg-sand p-1" role="tablist">
            {(["login", "register"] as const).map((m) => (
              <button key={m} role="tab" aria-selected={mode === m} onClick={() => { setMode(m); setErrors({}); }}
                className={`rounded-lg py-2.5 text-sm font-bold transition ${mode === m ? "bg-cream text-pine shadow-sm" : "text-ink-soft hover:text-ink"}`}>
                {m === "login" ? "ورود" : "ثبت‌نام"}
              </button>
            ))}
          </div>

          <form onSubmit={submit} noValidate className="space-y-4">
            {mode === "register" && (
              <div>
                <label htmlFor="a-name" className="field-label">نام و نام خانوادگی <span className="text-paprika">*</span>{errors.name && <span className="mr-1 text-[0.68rem] font-bold text-paprika">— {errors.name}</span>}</label>
                <input id="a-name" className="field" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="مثلاً امیر سهرابی" aria-invalid={!!errors.name} autoComplete="name" />
              </div>
            )}
            <div>
              <label htmlFor="a-phone" className="field-label">شمارهٔ موبایل <span className="text-paprika">*</span>{errors.phone && <span className="mr-1 text-[0.68rem] font-bold text-paprika">— {errors.phone}</span>}</label>
              <input id="a-phone" className="field" dir="ltr" style={{ textAlign: "right" }} inputMode="tel" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹" aria-invalid={!!errors.phone} autoComplete="tel" />
              <p className="mt-2 text-[0.7rem] text-ink-faint">کد ورود با پیامک ارسال می‌شود (در این نسخهٔ نمایشی، ورود مستقیم است).</p>
            </div>
            <Button type="submit" size="lg" className="w-full">{mode === "login" ? "ورود با پیامک" : "ساخت حساب و دریافت کد"}</Button>
          </form>
        </div>
      ) : (
        <div className="anim-rise mt-8 space-y-6">
          {/* profile */}
          <section className="rounded-2xl border border-line bg-cream p-6" aria-label="اطلاعات حساب">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="flex items-center gap-2.5 text-[0.92rem] font-extrabold text-ink"><IconUser className="h-4.5 w-4.5 text-pine" />اطلاعات حساب</h2>
              <button onClick={() => { logout(); toast.push({ kind: "info", title: "از حساب خارج شدید" }); }} className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-paprika transition hover:bg-paprika-soft">
                <IconLogout className="h-4 w-4" />خروج
              </button>
            </div>
            <form onSubmit={saveDetails} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="d-name" className="field-label">نام و نام خانوادگی</label>
                <input id="d-name" className="field" value={form.name || user.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              </div>
              <div>
                <label htmlFor="d-phone" className="field-label">شمارهٔ موبایل</label>
                <input id="d-phone" className="field" dir="ltr" style={{ textAlign: "right" }} value={form.phone || user.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
              </div>
              <div className="sm:col-span-2"><Button type="submit">ذخیرهٔ تغییرات</Button></div>
            </form>
          </section>

          {/* orders */}
          <section aria-label="سفارش‌های من">
            <h2 className="mb-4 flex items-center gap-2.5 text-[0.92rem] font-extrabold text-ink"><IconPackage className="h-4.5 w-4.5 text-pine" />سفارش‌های من <span className="text-[0.68rem] font-semibold text-ink-faint">({faNum(orders.length)})</span></h2>
            {orders.length === 0 ? (
              <EmptyState icon={<IconBasket className="h-7 w-7" />} title="هنوز سفارشی ندارید" desc="اولین سفارش‌تان را ثبت کنید؛ اگر بالای ۵۰۰ هزار تومان باشد، ارسالش رایگان است."
                action={<Button onClick={() => (window.location.hash = "#/shop")}>شروع خرید</Button>} />
            ) : (
              <ul className="space-y-3">
                {orders.map((o) => {
                  const open = openOrder === o.id;
                  return (
                    <li key={o.id} className="overflow-hidden rounded-2xl border border-line bg-cream">
                      <button onClick={() => setOpenOrder(open ? null : o.id)} aria-expanded={open} className="flex w-full flex-wrap items-center justify-between gap-3 px-5 py-4 text-right transition hover:bg-paper/60">
                        <span>
                          <bdi dir="ltr" className="block text-sm font-extrabold text-ink">{o.id}</bdi>
                          <span className="block text-[0.68rem] text-ink-faint">{o.date} · {faNum(o.items.length)} قلم</span>
                        </span>
                        <span className="flex items-center gap-3">
                          <span className="rounded-full bg-moss-soft px-3 py-1 text-[0.68rem] font-bold text-moss">{o.status}</span>
                          <bdi className="price-num text-sm text-ink">{money(o.total)} <span className="text-[0.6rem] text-ink-faint">تومان</span></bdi>
                        </span>
                      </button>
                      {open && (
                        <div className="anim-fade border-t border-line-soft bg-paper px-5 py-4">
                          <ul className="space-y-2">
                            {o.items.map((it, i) => (
                              <li key={i} className="flex items-center justify-between text-[0.8rem]">
                                <span className="font-semibold text-ink">{it.name} <span className="font-normal text-ink-faint">× {faNum(it.qty)}</span></span>
                                <bdi className="price-num text-ink-soft">{money(it.unit * it.qty)}</bdi>
                              </li>
                            ))}
                          </ul>
                          <p className="mt-3 flex items-center gap-2 border-t border-dashed border-line pt-3 text-[0.72rem] text-ink-soft">
                            <IconBox className="h-4 w-4 text-pine" />{o.shipping} — {o.customer.city}
                          </p>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default AccountPage;
