"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, X } from "lucide-react";
import { cart, useCart } from "@/lib/cart-store";
import { getProductById } from "@/lib/data";
import { formatPrice } from "@/lib/seo";

export default function AddedToCartDialog() {
  const { lastAdded, lines } = useCart();
  const ref = useRef<HTMLDialogElement>(null);
  const product = lastAdded ? getProductById(lastAdded.productId) : undefined;
  const variant = product?.variants.find((v) => v.id === lastAdded?.variantId);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (product && !d.open) d.showModal();
    if (!product && d.open) d.close();
  }, [product]);

  const total = lines.reduce((s, l) => {
    const v = getProductById(l.productId)?.variants.find((x) => x.id === l.variantId);
    return s + (v?.price ?? 0) * l.qty;
  }, 0);

  return (
    <dialog
      ref={ref}
      aria-labelledby="added-title"
      onClose={() => cart.dismiss()}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-background p-0 text-foreground shadow-2xl"
    >
      {product && variant && (
        <div className="flex flex-col gap-5 p-5 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <h2 id="added-title" className="flex items-center gap-2 text-lg font-semibold">
              <CheckCircle2 className="size-5 text-primary" aria-hidden="true" />
              Товар додано в кошик
            </h2>
            <button type="button" onClick={() => ref.current?.close()} className="-m-1 rounded-lg p-1 hover:bg-muted" aria-label="Закрити">
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex gap-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
              <Image src={product.images[0]} alt="" fill sizes="80px" className="object-cover" />
            </div>
            <div className="flex flex-col gap-1 text-sm">
              <p className="font-semibold">{product.name}</p>
              <p className="text-muted-foreground">
                {product.variantGroup}: {variant.label}
              </p>
              <p className="font-bold">{formatPrice(variant.price)}</p>
            </div>
          </div>
          <p className="flex justify-between rounded-lg bg-muted px-4 py-3 text-sm">
            <span>У кошику на суму</span>
            <span className="font-bold">{formatPrice(total)}</span>
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button type="button" onClick={() => ref.current?.close()} className="btn-outline flex-1">
              Продовжити покупки
            </button>
            <Link href="/koshyk" onClick={() => ref.current?.close()} className="btn-primary flex-1">
              Оформити замовлення
            </Link>
          </div>
        </div>
      )}
    </dialog>
  );
}
