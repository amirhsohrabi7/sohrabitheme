import { faNum, money } from "../data/catalog";
import { getOrders, navigate, useToast } from "../lib/store";
import { IconBox, IconCard, IconCheck, IconPackage, IconPin, IconTruck } from "../components/icons";
import { Button, TransactionHeader, TrustMini } from "../components/ui";

export const OrderReceivedPage = ({ orderId }: { orderId: string }) => {
  const toast = useToast();
  const order = getOrders().find((o) => o.id === orderId);

  return (
    <div className="min-h-screen bg-paper">
      <TransactionHeader />
      <main className="container-cart py-10 sm:py-14">
        <div className="anim-rise text-center">
          <span className="anim-check mx-auto grid h-20 w-20 place-items-center rounded-full bg-moss-soft">
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#3e7c4f" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m4.5 12.5 5 5 10-11" />
            </svg>
          </span>
          <h1 className="display mt-6 text-[2rem] leading-snug text-ink sm:text-[2.4rem]">سفارش شما ثبت شد؛ عطرش راه افتاد!</h1>
          <p className="mx-auto mt-3 max-w-md text-[0.9rem] leading-8 text-ink-soft">
            {order ? `${order.customer.name} عزیز، سفارش شما با موفقیت ثبت شد و به‌زودی از انبارِ بازار بزرگ راهی ${order.customer.city} می‌شود.` : "جزئیات این سفارش در دسترس نیست؛ اگر خطایی می‌بینید با پشتیبانی تماس بگیرید."}
          </p>
        </div>

        {order && (
          <div className="anim-rise mx-auto mt-10 max-w-2xl" style={{ animationDelay: "120ms" }}>
            <div className="overflow-hidden rounded-2xl border border-line bg-cream">
              {/* meta */}
              <div className="grid grid-cols-2 gap-4 border-b border-line-soft bg-paper px-6 py-5 sm:grid-cols-4">
                {[
                  { icon: <IconBox className="h-4.5 w-4.5" />, k: "شمارهٔ سفارش", v: <bdi dir="ltr">{order.id}</bdi> },
                  { icon: <IconPackage className="h-4.5 w-4.5" />, k: "تاریخ ثبت", v: order.date },
                  { icon: <IconTruck className="h-4.5 w-4.5" />, k: "ارسال", v: order.shipping.split("—")[0].trim() },
                  { icon: <IconCard className="h-4.5 w-4.5" />, k: "پرداخت", v: order.payment.includes("آنلاین") ? "آنلاین" : "کارت به کارت" },
                ].map((m) => (
                  <div key={m.k}>
                    <p className="flex items-center gap-1.5 text-[0.65rem] font-bold text-ink-faint">{m.icon}{m.k}</p>
                    <p className="mt-1 text-[0.8rem] font-extrabold text-ink">{m.v}</p>
                  </div>
                ))}
              </div>

              {/* items */}
              <ul className="divide-y divide-line-soft px-6">
                {order.items.map((it, i) => (
                  <li key={i} className="flex items-center justify-between gap-3 py-3.5 text-[0.85rem]">
                    <span className="font-bold text-ink">{it.name} <span className="font-normal text-ink-faint">× {faNum(it.qty)}</span></span>
                    <bdi className="price-num text-ink">{money(it.unit * it.qty)} <span className="text-[0.6rem] text-ink-faint">تومان</span></bdi>
                  </li>
                ))}
                <li className="flex items-center justify-between py-4">
                  <span className="text-[0.9rem] font-extrabold text-ink">مبلغ پرداخت‌شده</span>
                  <bdi className="price-num text-[1.35rem] text-paprika">{money(order.total)} <span className="text-[0.65rem] text-ink-faint">تومان</span></bdi>
                </li>
              </ul>

              {/* address */}
              <div className="flex items-start gap-3 border-t border-line-soft bg-paper px-6 py-5">
                <IconPin className="mt-1 h-4.5 w-4.5 shrink-0 text-pine" />
                <p className="text-[0.8rem] leading-7 text-ink-soft">
                  <b className="text-ink">{order.customer.city} — </b>{order.customer.address}
                  <span className="mr-2 text-ink-faint">· تحویل به {order.customer.name}</span>
                </p>
              </div>
            </div>

            {/* what's next */}
            <ol className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { t: "آماده‌سازی", d: "ادویه‌ها همین هفته آسیاب و دربسته می‌شوند", now: true },
                { t: "ارسال", d: "کد رهگیری با پیامک ارسال می‌شود" },
                { t: "تحویل", d: "درب منزل، همراه فاکتور رسمی" },
              ].map((s, i) => (
                <li key={i} className={`rounded-xl border p-4 ${s.now ? "border-pine/40 bg-pine-soft/50" : "border-line bg-cream"}`}>
                  <p className={`flex items-center gap-2 text-[0.8rem] font-extrabold ${s.now ? "text-pine" : "text-ink"}`}>
                    <span className={`grid h-5 w-5 place-items-center rounded-full text-[0.6rem] ${s.now ? "bg-pine text-cream" : "bg-sand text-ink-soft"}`}>{s.now ? <IconCheck className="h-3 w-3" /> : faNum(i + 1)}</span>
                    {s.t}
                  </p>
                  <p className="mt-1.5 pr-7 text-[0.68rem] leading-6 text-ink-soft">{s.d}</p>
                </li>
              ))}
            </ol>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" onClick={() => navigate("/shop")}>بازگشت به فروشگاه</Button>
              <Button size="lg" variant="outline" onClick={() => { navigator.clipboard?.writeText(order.id).catch(() => {}); toast.push({ kind: "success", title: "شمارهٔ سفارش کپی شد", desc: order.id }); }}>
                کپی شمارهٔ سفارش
              </Button>
              <Button size="lg" variant="ghost" onClick={() => navigate("/account")}>مشاهدهٔ سفارش‌ها</Button>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-line bg-cream/60">
        <div className="container-cart flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <TrustMini />
          <p className="text-[0.7rem] text-ink-faint">© ادویه‌سرای سهرابی</p>
        </div>
      </footer>
    </div>
  );
};

export default OrderReceivedPage;
