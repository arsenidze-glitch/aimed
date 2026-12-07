import { pageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/breadcrumbs";
import Checkout from "@/components/cart/checkout";

export const metadata = pageMetadata({
  title: "Кошик і оформлення замовлення",
  description: "Перевірте товари в кошику та оформіть замовлення на одній сторінці. Доставка Новою поштою по всій Україні.",
  path: "/koshyk",
  noindex: true,
});

export default function CartPage() {
  return (
    <div className="container-x pb-16">
      <Breadcrumbs items={[{ name: "Головна", path: "/" }, { name: "Кошик", path: "/koshyk" }]} />
      <h1 className="mb-6 text-3xl font-bold md:text-4xl">Оформлення замовлення</h1>
      <Checkout />
    </div>
  );
}
