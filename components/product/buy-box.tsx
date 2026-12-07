"use client";
import { useState } from "react";
import { Check, Minus, Phone, Plus, Truck } from "lucide-react";
import type { Product } from "@/lib/data";
import { formatPrice } from "@/lib/seo";
import { SITE } from "@/lib/site";
import AddToCartButton from "./add-to-cart-button";

const stockLabel = {
  in: { text: "Є в наявності", cls: "text-success" },
  low: { text: "Закінчується", cls: "text-warning" },
  out: { text: "Немає в наявності", cls: "text-muted-foreground" },
} as const;

export default function BuyBox({ product }: { product: Product }) {
  const firstAvailable = product.variants.find((v) => v.stock !== "out") ?? product.variants[0];
  const [variantId, setVariantId] = useState(firstAvailable.id);
  const [qty, setQty] = useState(1);
  const variant = product.variants.find((v) => v.id === variantId)!;
  const stock = stockLabel[variant.stock];
  const discount = variant.oldPrice ? Math.round((1 - variant.price / variant.oldPrice) * 100) : 0;

  return (
    <div className="flex flex-col gap-5">
      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 text-sm font-semibold">
          {product.variantGroup}: <span className="font-normal text-muted-foreground">{variant.label}</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {product.variants.map((v) => {
            const selected = v.id === variantId;
            return (
              <label
                key={v.id}
                className={`relative flex cursor-pointer items-center gap-2 rounded-lg border-2 px-3.5 py-2 text-sm transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ring ${
                  selected ? "border-primary bg-secondary" : "border-border hover:border-primary/50"
                } ${v.stock === "out" ? "opacity-55" : ""}`}
              >
                <input type="radio" name="variant" value={v.id} checked={selected} onChange={() => setVariantId(v.id)} className="sr-only" />
                {v.swatch && <span className="size-4 rounded-full border border-border" style={{ background: v.swatch }} aria-hidden="true" />}
                <span className="flex flex-col leading-tight">
                  <span className="font-semibold">{v.label}</span>
                  <span className="text-xs text-muted-foreground">{v.stock === "out" ? "немає" : formatPrice(v.price)}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5 rounded-xl bg-muted p-4 md:p-5">
        <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
          <p className="text-3xl font-bold tracking-tight md:text-4xl" aria-live="polite">
            {formatPrice(variant.price)}
          </p>
          {variant.oldPrice && (
            <>
              <s className="pb-1 text-base text-muted-foreground">{formatPrice(variant.oldPrice)}</s>
              <span className="mb-1 rounded-md bg-sale px-2 py-0.5 text-xs font-bold text-sale-foreground">−{discount}%</span>
            </>
          )}
        </div>
        <p className={`flex items-center gap-1.5 text-sm font-medium ${stock.cls}`}>
          <Check className="size-4" aria-hidden="true" />
          {stock.text}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <div className="flex h-12 items-center rounded-lg border border-border bg-background">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} className="grid h-full w-11 place-items-center disabled:opacity-40" aria-label="Зменшити кількість">
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <label className="sr-only" htmlFor="qty">Кількість</label>
            <input
              id="qty"
              inputMode="numeric"
              value={qty}
              onChange={(e) => {
                const n = Number(e.target.value.replace(/\D/g, ""));
                setQty(Math.max(1, Math.min(99, n || 1)));
              }}
              className="h-full w-10 bg-transparent text-center font-semibold tabular-nums focus:outline-none"
            />
            <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} className="grid h-full w-11 place-items-center" aria-label="Збільшити кількість">
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
          <AddToCartButton productId={product.id} variantId={variant.id} qty={qty} disabled={variant.stock === "out"} />
        </div>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <Truck className="size-4 shrink-0" aria-hidden="true" />
          Відправка Новою поштою по всій Україні в день замовлення до 15:00
        </p>
      </div>

      <section aria-labelledby="ask-title" className="flex flex-col gap-3 rounded-xl border border-border p-4">
        <h2 id="ask-title" className="text-sm font-semibold">Є запитання? Напишіть нам у:</h2>
        <div className="grid grid-cols-2 gap-2">
          <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="btn bg-telegram text-telegram-foreground hover:brightness-110">
            <TelegramIcon />
            Telegram
          </a>
          <a href={SITE.viber} className="btn bg-viber text-viber-foreground hover:brightness-110">
            <ViberIcon />
            Viber
          </a>
        </div>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="size-4" aria-hidden="true" />
          Або зателефонуйте:{" "}
          <a href={SITE.phoneHref} className="font-semibold text-foreground hover:underline">
            {SITE.phone}
          </a>
        </p>
      </section>
    </div>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
    </svg>
  );
}

function ViberIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      <path d="M11.4 1C8.3 1 3.1 1.6 2.2 6.2c-.6 2.9-.6 6 .1 8.9.6 2.5 2.3 4 4.6 4.6v3.1c0 .6.7.9 1.1.5l2.4-2.6c4.6.3 9.3-.6 10.8-4.3 1-2.6 1-7.2.1-9.8C20.2 2 15.5 1 11.4 1zm.2 2c3.4 0 7.4.8 8.1 3.2.7 2.2.7 6.2-.1 8.4-1.1 2.8-5.3 3.4-9 3.1l-2.2 2.4v-2.8c-2-.4-3.4-1.5-3.8-3.4-.6-2.5-.6-5.3-.1-7.9C5.3 3.6 9.4 3 11.6 3zm-3 2.9c-.3 0-.7.1-1 .4-.6.6-1 1.4-.7 2.2 1.2 3.4 3.6 5.9 7 7.2.8.3 1.7-.1 2.2-.8.4-.5.3-1.1-.2-1.5l-1.4-1c-.5-.3-1.1-.2-1.4.2l-.4.5c-1.4-.6-2.5-1.7-3.1-3.1l.5-.4c.4-.3.5-.9.2-1.4l-1-1.4c-.2-.3-.5-.5-.7-.5zm3.5.2a.4.4 0 000 .8 4 4 0 013.6 3.6.4.4 0 00.8 0 4.8 4.8 0 00-4.4-4.4zm.2 1.6a.4.4 0 000 .8c.9.1 1.6.8 1.7 1.7a.4.4 0 00.8 0 2.6 2.6 0 00-2.5-2.5z" />
    </svg>
  );
}
