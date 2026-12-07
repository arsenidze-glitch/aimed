import { pageMetadata } from "@/lib/seo";
import OrderSuccess from "@/components/cart/order-success";

export const metadata = pageMetadata({
  title: "Замовлення оформлено",
  description: "Дякуємо за замовлення в інтернет-аптеці AiMed.",
  path: "/zamovlennya-oformleno",
  noindex: true,
});

export default function SuccessPage() {
  return (
    <div className="container-x">
      <OrderSuccess />
    </div>
  );
}
