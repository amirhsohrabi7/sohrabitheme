import { CartProvider, RouterProvider, ToastProvider, UserProvider, useRoute } from "./lib/store";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Button, EmptyState } from "./components/ui";
import { IconSearch } from "./components/icons";
import HomePage from "./pages/Home";
import ShopPage from "./pages/Shop";
import ProductDetailPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderReceivedPage from "./pages/OrderReceived";
import AccountPage from "./pages/AccountPage";
import { AboutPage, ContactPage } from "./pages/InfoPages";

const NotFound = () => (
  <div className="container-content py-16">
    <EmptyState
      icon={<IconSearch className="h-7 w-7" />}
      title="این قفسه خالی است"
      desc="صفحه‌ای که دنبالش بودید پیدا نشد؛ شاید آدرسش عوض شده باشد."
      action={<Button onClick={() => (window.location.hash = "#/")}>بازگشت به خانه</Button>}
    />
  </div>
);

const Router = () => {
  const route = useRoute();
  const [seg, arg] = route.path;

  // Transaction environments render their own isolated shell — no nav, no footer noise
  if (seg === "cart") return <CartPage />;
  if (seg === "checkout") return <CheckoutPage />;
  if (seg === "order" && arg) return <OrderReceivedPage orderId={arg} />;

  let page: React.ReactNode;
  if (!seg) page = <HomePage />;
  else if (seg === "shop") page = <ShopPage />;
  else if (seg === "product" && arg) page = <ProductDetailPage slug={arg} key={arg} />;
  else if (seg === "account") page = <AccountPage />;
  else if (seg === "about") page = <AboutPage />;
  else if (seg === "contact") page = <ContactPage />;
  else page = <NotFound />;

  return (
    <>
      <Header />
      <main>{page}</main>
      <Footer />
    </>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <UserProvider>
        <CartProvider>
          <ToastProvider>
            <Router />
          </ToastProvider>
        </CartProvider>
      </UserProvider>
    </RouterProvider>
  );
}
