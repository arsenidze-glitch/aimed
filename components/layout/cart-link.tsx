"use client";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { getProductById } from "@/lib/data";
import { formatPrice } from "@/lib/seo";

export default function CartLink() {
  const { lines } = useCart();
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + (getProductById(l.productId)?.variants.find((v) => v.id === l.variantId)?.price ?? 0) * l.qty, 0);
  return (
    <Link href="/koshyk" className="flex items-center gap-2.5 rounded-md p-1.5 hover:bg-muted" aria-label={`Кошик, товарів: ${count}${count ? `, на суму ${formatPrice(total)}` : ""}`}>
      <span data-cart-target className="relative mr-1.5 inline-flex">
        <ShoppingCart className="size-7 text-accent md:size-8" strokeWidth={2.2} aria-hidden="true" />
        {count > 0 && (
          <span className="absolute -top-1.5 -right-2 grid min-w-5 place-items-center rounded-full bg-sale px-1 text-[11px] leading-5 font-bold text-sale-foreground">{count}</span>
        )}
      </span>
      <span className="hidden flex-col leading-tight lg:flex">
        <span className="font-bold">Кошик</span>
        <span className="text-sm text-muted-foreground">{count ? formatPrice(total) : "Кошик порожній"}</span>
      </span>
    </Link>
  );
}
