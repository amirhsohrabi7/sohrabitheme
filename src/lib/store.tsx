import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { bySlug, COUPONS, productPrice, type Coupon } from "../data/catalog";

/* ─── Hash Router ──────────────────────────────────────────────────── */
export type Route = { path: string[]; query: URLSearchParams };

const parseHash = (): Route => {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const [p, q] = raw.split("?");
  return { path: p.split("/").filter(Boolean), query: new URLSearchParams(q ?? "") };
};

export const navigate = (to: string) => {
  window.location.hash = to.startsWith("/") ? `#${to}` : `#/${to}`;
};

const RouterCtx = createContext<Route>({ path: [], query: new URLSearchParams() });
export const useRoute = () => useContext(RouterCtx);

export const RouterProvider = ({ children }: { children: React.ReactNode }) => {
  const [route, setRoute] = useState<Route>(parseHash);
  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return <RouterCtx.Provider value={route}>{children}</RouterCtx.Provider>;
};

/* ─── Cart ─────────────────────────────────────────────────────────── */
export type CartItem = { slug: string; variantId: string; qty: number };

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number; // sum of effective prices
  savings: number; // sale savings before coupon
  coupon: Coupon | null;
  couponDiscount: number;
  addItem: (slug: string, variantId: string, qty?: number) => Promise<{ ok: boolean; message: string }>;
  setQty: (slug: string, variantId: string, qty: number) => void;
  removeItem: (slug: string, variantId: string) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  clear: () => void;
};

const CartContext = createContext<CartCtx | null>(null);
export const useCart = () => useContext(CartContext)!;

const load = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => load("sohrabi-cart", [] as CartItem[]));
  const [coupon, setCoupon] = useState<Coupon | null>(null);

  useEffect(() => {
    localStorage.setItem("sohrabi-cart", JSON.stringify(items));
  }, [items]);

  const addItem = useCallback(async (slug: string, variantId: string, qty = 1) => {
    await new Promise((r) => setTimeout(r, 550)); // simulated request
    const p = bySlug(slug);
    if (!p) return { ok: false, message: "محصول پیدا نشد." };
    const v = productPrice(p, variantId);
    if (v.stock === 0) return { ok: false, message: "این محصول فعلاً موجود نیست." };
    let message = "به سبد خرید اضافه شد";
    setItems((prev) => {
      const found = prev.find((i) => i.slug === slug && i.variantId === variantId);
      if (found) {
        const next = Math.min(found.qty + qty, v.stock);
        if (found.qty >= v.stock) message = "بیش از موجودی انبار نمی‌توان اضافه کرد.";
        return prev.map((i) => (i === found ? { ...i, qty: next } : i));
      }
      return [...prev, { slug, variantId, qty: Math.min(qty, v.stock) }];
    });
    return { ok: true, message };
  }, []);

  const setQty = useCallback((slug: string, variantId: string, qty: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.slug === slug && i.variantId === variantId ? { ...i, qty } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const removeItem = useCallback((slug: string, variantId: string) => {
    setItems((prev) => prev.filter((i) => !(i.slug === slug && i.variantId === variantId)));
  }, []);

  const applyCoupon = useCallback(
    (code: string) => {
      const c = COUPONS.find((x) => x.code.toLowerCase() === code.trim().toLowerCase());
      if (!c) return { ok: false, message: "کد تخفیف معتبر نیست." };
      if (subtotalRef.current < c.min)
        return { ok: false, message: `حداقل مبلغ خرید برای این کد ${c.min.toLocaleString("fa-IR")} تومان است.` };
      setCoupon(c);
      return { ok: true, message: c.label };
    },
    []
  );

  const subtotalRef = useRef(0);

  const { subtotal, savings, count } = useMemo(() => {
    let sub = 0;
    let save = 0;
    let cnt = 0;
    for (const i of items) {
      const p = bySlug(i.slug);
      if (!p) continue;
      const v = productPrice(p, i.variantId);
      const price = v.salePrice ?? v.price;
      sub += price * i.qty;
      if (v.salePrice) save += (v.price - v.salePrice) * i.qty;
      cnt += i.qty;
    }
    subtotalRef.current = sub;
    return { subtotal: sub, savings: save, count: cnt };
  }, [items]);

  const couponDiscount = useMemo(() => {
    if (!coupon) return 0;
    return coupon.kind === "percent" ? Math.round((subtotal * coupon.value) / 100) : Math.min(coupon.value, subtotal);
  }, [coupon, subtotal]);

  const value: CartCtx = {
    items,
    count,
    subtotal,
    savings,
    coupon,
    couponDiscount,
    addItem,
    setQty,
    removeItem,
    applyCoupon,
    removeCoupon: () => setCoupon(null),
    clear: () => {
      setItems([]);
      setCoupon(null);
    },
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

/* ─── Toasts ───────────────────────────────────────────────────────── */
export type Toast = {
  id: number;
  kind: "success" | "error" | "info";
  title: string;
  desc?: string;
  action?: { label: string; onClick: () => void };
};

const ToastCtx = createContext<{ push: (t: Omit<Toast, "id">) => void }>({ push: () => {} });
export const useToast = () => useContext(ToastCtx);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idRef = useRef(1);

  const push = useCallback((t: Omit<Toast, "id">) => {
    const id = idRef.current++;
    setToasts((prev) => [...prev.slice(-2), { ...t, id }]);
    window.setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 4200);
  }, []);

  const value = useMemo(() => ({ push }), [push]);
  return (
    <ToastCtx.Provider value={value}>
      {children}
      <div className="fixed bottom-4 left-4 right-4 z-[90] flex flex-col items-center gap-2 sm:items-start sm:left-6 sm:right-auto" role="status" aria-live="polite">
        {toasts.map((t) => (
          <ToastCard key={t.id} toast={t} onClose={() => setToasts((p) => p.filter((x) => x.id !== t.id))} />
        ))}
      </div>
    </ToastCtx.Provider>
  );
};

const ToastCard = ({ toast, onClose }: { toast: Toast; onClose: () => void }) => {
  const tone =
    toast.kind === "success"
      ? "border-moss/30 text-moss"
      : toast.kind === "error"
        ? "border-paprika/30 text-paprika"
        : "border-pine/30 text-pine";
  return (
    <div className={`anim-toast flex w-full max-w-sm items-start gap-3 rounded-xl border bg-cream px-4 py-3 shadow-(--shadow-lift) ${tone}`}>
      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-current" />
      <div className="flex-1 text-ink">
        <p className="text-sm font-bold leading-6">{toast.title}</p>
        {toast.desc && <p className="text-xs leading-5 text-ink-soft">{toast.desc}</p>}
        {toast.action && (
          <button
            onClick={() => {
              toast.action?.onClick();
              onClose();
            }}
            className="mt-1 text-xs font-bold text-pine underline underline-offset-4 hover:text-pine-deep"
          >
            {toast.action.label}
          </button>
        )}
      </div>
      <button onClick={onClose} aria-label="بستن" className="mt-1 text-ink-faint transition hover:text-ink">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
    </div>
  );
};

/* ─── Orders ───────────────────────────────────────────────────────── */
export type Order = {
  id: string;
  date: string;
  items: (CartItem & { name: string; unit: number })[];
  total: number;
  status: string;
  customer: { name: string; phone: string; address: string; city: string };
  shipping: string;
  payment: string;
};

export const saveOrder = (o: Order) => {
  const list = load<Order[]>("sohrabi-orders", []);
  localStorage.setItem("sohrabi-orders", JSON.stringify([o, ...list]));
};

export const getOrders = () => load<Order[]>("sohrabi-orders", []);

/* ─── User (mock auth) ─────────────────────────────────────────────── */
export type User = { name: string; phone: string };

const UserCtx = createContext<{ user: User | null; login: (u: User) => void; logout: () => void }>({
  user: null,
  login: () => {},
  logout: () => {},
});
export const useUser = () => useContext(UserCtx);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => load<User | null>("sohrabi-user", null));
  const login = useCallback((u: User) => {
    setUser(u);
    localStorage.setItem("sohrabi-user", JSON.stringify(u));
  }, []);
  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("sohrabi-user");
  }, []);
  return <UserCtx.Provider value={{ user, login, logout }}>{children}</UserCtx.Provider>;
};

/* ─── Scroll reveal hook ───────────────────────────────────────────── */
export const useReveal = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((t) => t.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  return ref;
};
