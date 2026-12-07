"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { formatPrice } from "@/lib/seo";
import type { PlacedOrder } from "./checkout";

const KEY = "aimed-last-order";
const read = () => sessionStorage.getItem(KEY);

export default function OrderSuccess() {
  const raw = useSyncExternalStore(() => () => {}, read, () => null);
  let order: PlacedOrder | null = null;
  try {
    order = raw ? JSON.parse(raw) : null;
  } catch {}

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 py-10 text-center md:py-16">
      <span className="grid size-20 place-items-center rounded-full bg-secondary">
        <CheckCircle2 className="size-11 text-success" aria-hidden="true" />
      </span>
      <h1 className="text-3xl font-bold text-balance md:text-4xl">Дякуємо, замовлення прийнято!</h1>
      <p className="text-pretty text-muted-foreground">
        {order ? `${order.name.split(" ")[0]}, менеджер` : "Менеджер"} зателефонує вам протягом 15 хвилин у робочий час, щоб підтвердити замовлення.
      </p>
      {order && (
        <dl className="w-full overflow-hidden rounded-xl border border-border text-left text-sm">
          {[
            ["Номер замовлення", order.number],
            ["Товарів", `${order.items} шт.`],
            ["Доставка", `${order.delivery}, ${order.city}`],
            ["Оплата", order.payment],
            ["Телефон", order.phone],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-border px-5 py-3">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="text-right font-medium">{v}</dd>
            </div>
          ))}
          <div className="flex items-baseline justify-between bg-muted px-5 py-4">
            <dt className="font-semibold">Сума</dt>
            <dd className="text-xl font-bold">{formatPrice(order.total)}</dd>
          </div>
        </dl>
      )}
      <div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
        <Link href="/katalog" className="btn-primary">
          Продовжити покупки
        </Link>
        <Link href="/vkhid" className="btn-outline">
          Особистий кабінет
        </Link>
      </div>
    </div>
  );
}
