"use client";
import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { cart, flyToCart } from "@/lib/cart-store";

type Props = { productId: number; variantId: string; qty?: number; compact?: boolean; label?: string; disabled?: boolean };

export default function AddToCartButton({ productId, variantId, qty = 1, compact, label, disabled }: Props) {
  const [busy, setBusy] = useState(false);
  async function add(e: React.MouseEvent<HTMLButtonElement>) {
    setBusy(true);
    const root = e.currentTarget.closest("[data-fly-root]");
    await flyToCart(root?.querySelector<HTMLImageElement>("[data-fly-image] img, img"));
    cart.add(productId, variantId, qty);
    setBusy(false);
  }
  if (compact) {
    return (
      <button type="button" onClick={add} disabled={busy || disabled} aria-label={label ?? "Додати у кошик"} className="btn-accent min-h-10 w-full text-sm disabled:opacity-60">
        <ShoppingCart className="size-4" aria-hidden="true" />
        Купити
      </button>
    );
  }
  return (
    <button type="button" onClick={add} disabled={busy || disabled} className="btn-accent min-h-12 flex-1 px-8 text-base sm:flex-none">
      <ShoppingCart className="size-5" aria-hidden="true" />
      {disabled ? "Немає в наявності" : "Додати у кошик"}
    </button>
  );
}
