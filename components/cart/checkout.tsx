"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShieldCheck, ShoppingCart, Trash2, Truck } from "lucide-react";
import { cart, useCart } from "@/lib/cart-store";
import { getProductById } from "@/lib/data";
import { formatPrice } from "@/lib/seo";

const FREE_FROM = 1500;
const DELIVERY = [
  { id: "np-branch", label: "Нова пошта — відділення", note: "1–2 дні", price: 70 },
  { id: "np-locker", label: "Нова пошта — поштомат", note: "1–2 дні", price: 60 },
  { id: "np-courier", label: "Нова пошта — кур’єр", note: "на адресу, 1–3 дні", price: 110 },
] as const;
const PAYMENT = [
  { id: "cod", label: "Оплата при отриманні", note: "накладений платіж Нової пошти" },
  { id: "card", label: "Карткою онлайн", note: "Visa, Mastercard, Apple Pay, Google Pay" },
  { id: "invoice", label: "Рахунок для юросіб", note: "безготівковий розрахунок" },
] as const;
const CITIES = ["Київ", "Харків", "Одеса", "Дніпро", "Львів", "Запоріжжя", "Вінниця", "Полтава", "Чернігів", "Житомир", "Івано-Франківськ", "Тернопіль", "Луцьк", "Рівне", "Ужгород", "Черкаси", "Суми", "Хмельницький", "Чернівці", "Миколаїв", "Кропивницький"];

export type PlacedOrder = { number: string; name: string; phone: string; total: number; items: number; delivery: string; payment: string; city: string };

export default function Checkout() {
  const { lines } = useCart();
  const router = useRouter();
  const [delivery, setDelivery] = useState<(typeof DELIVERY)[number]["id"]>("np-branch");
  const [payment, setPayment] = useState<(typeof PAYMENT)[number]["id"]>("cod");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const items = lines.flatMap((l) => {
    const product = getProductById(l.productId);
    const variant = product?.variants.find((v) => v.id === l.variantId);
    return product && variant ? [{ ...l, product, variant }] : [];
  });
  const subtotal = items.reduce((s, i) => s + i.variant.price * i.qty, 0);
  const saved = items.reduce((s, i) => s + ((i.variant.oldPrice ?? i.variant.price) - i.variant.price) * i.qty, 0);
  const method = DELIVERY.find((d) => d.id === delivery)!;
  const shipping = subtotal >= FREE_FROM ? 0 : method.price;
  const total = subtotal + shipping;
  const count = items.reduce((s, i) => s + i.qty, 0);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-border px-6 py-16 text-center">
        <ShoppingCart className="size-12 text-primary" aria-hidden="true" />
        <h2 className="text-xl font-semibold">Кошик порожній</h2>
        <p className="max-w-sm text-muted-foreground">Додайте товари з каталогу — оформлення займе одну сторінку і пару хвилин.</p>
        <Link href="/katalog" className="btn-primary">
          Перейти до каталогу
        </Link>
      </div>
    );
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next: Record<string, string> = {};
    if ((data.name ?? "").trim().split(/\s+/).length < 2) next.name = "Вкажіть ім’я та прізвище";
    if ((data.phone ?? "").replace(/\D/g, "").length < 12) next.phone = "Номер у форматі +380 XX XXX XX XX";
    if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) next.email = "Перевірте email";
    if (!(data.city ?? "").trim()) next.city = "Вкажіть місто";
    if (!(data.point ?? "").trim()) next.point = delivery === "np-courier" ? "Вкажіть адресу" : "Вкажіть номер відділення";
    setErrors(next);
    if (Object.keys(next).length) {
      document.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    setSubmitting(true);
    const order: PlacedOrder = {
      number: `AM-${Date.now().toString().slice(-7)}`,
      name: data.name.trim(),
      phone: data.phone,
      total,
      items: count,
      delivery: method.label,
      payment: PAYMENT.find((p) => p.id === payment)!.label,
      city: data.city.trim(),
    };
    sessionStorage.setItem("aimed-last-order", JSON.stringify(order));
    cart.clear();
    router.push("/zamovlennya-oformleno");
  }

  return (
    <form onSubmit={submit} noValidate className="grid items-start gap-6 pb-24 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-10 lg:pb-0">
      <div className="flex flex-col gap-6">
        <section aria-labelledby="items-title" className="border border-border">
          <div className="flex items-center justify-between border-b border-border bg-muted px-4 py-3 md:px-5">
            <h2 id="items-title" className="text-lg font-bold">Товари в кошику <span className="font-normal text-muted-foreground">({count})</span></h2>
            <button type="button" onClick={() => cart.clear()} className="text-sm text-link hover:underline">Очистити</button>
          </div>
          <div className="hidden grid-cols-[minmax(0,1fr)_120px_110px_110px_32px] gap-4 border-b border-border px-5 py-2 text-xs text-muted-foreground md:grid" aria-hidden="true">
            <span>Товар</span>
            <span>Ціна</span>
            <span>Кількість</span>
            <span className="text-right">Сума</span>
            <span />
          </div>
          <ul className="divide-y divide-border">
            {items.map((i) => (
              <li key={i.variantId} className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-4 md:grid-cols-[64px_minmax(0,1fr)_120px_110px_110px_32px] md:gap-4 md:px-5">
                <Link href={`/tovar/${i.product.slug}`} className="relative row-span-2 size-16 overflow-hidden rounded border border-border bg-muted md:row-span-1">
                  <Image src={i.product.images[0]} alt={i.product.name} fill sizes="64px" className="object-cover" />
                </Link>
                <div className="flex min-w-0 flex-col gap-1">
                  <Link href={`/tovar/${i.product.slug}`} className="line-clamp-2 text-sm leading-snug font-medium text-link hover:underline">
                    {i.product.name}
                  </Link>
                  <p className="text-xs text-muted-foreground">{i.product.variantGroup}: {i.variant.label}</p>
                </div>
                <button type="button" onClick={() => cart.remove(i.variantId)} className="-m-1 self-start rounded p-1 text-muted-foreground hover:text-destructive md:order-last md:self-center" aria-label={`Видалити ${i.product.name}`}>
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
                <span className="hidden text-sm tabular-nums md:flex md:flex-col">
                  {formatPrice(i.variant.price)}
                  {i.variant.oldPrice && <s className="text-xs text-muted-foreground">{formatPrice(i.variant.oldPrice)}</s>}
                </span>
                <div className="col-start-2 flex h-9 w-fit items-center rounded-md border border-border md:col-start-auto">
                  <button type="button" onClick={() => cart.setQty(i.variantId, i.qty - 1)} disabled={i.qty <= 1} className="grid h-full w-8 place-items-center text-primary disabled:opacity-40" aria-label="Зменшити">
                    <Minus className="size-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-8 text-center text-sm font-bold tabular-nums" aria-label="Кількість">{i.qty}</span>
                  <button type="button" onClick={() => cart.setQty(i.variantId, i.qty + 1)} className="grid h-full w-8 place-items-center text-primary" aria-label="Збільшити">
                    <Plus className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
                <span className="text-right font-bold tabular-nums">{formatPrice(i.variant.price * i.qty)}</span>
              </li>
            ))}
          </ul>
        </section>

        <Step n={1} title="Контактні дані">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Ім’я та прізвище" name="name" error={errors.name} autoComplete="name" required className="sm:col-span-2" />
            <Field label="Телефон" name="phone" type="tel" error={errors.phone} autoComplete="tel" placeholder="+380" required />
            <Field label="Email" name="email" type="email" error={errors.email} autoComplete="email" hint="для чека і статусу замовлення" />
          </div>
        </Step>

        <Step n={2} title="Доставка">
          <div className="grid gap-2 sm:grid-cols-3">
            {DELIVERY.map((d) => (
              <Choice key={d.id} name="delivery" checked={delivery === d.id} onChange={() => setDelivery(d.id)} label={d.label} note={d.note}>
                <span className="text-sm font-semibold">{subtotal >= FREE_FROM ? "Безкоштовно" : formatPrice(d.price)}</span>
              </Choice>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Місто" name="city" error={errors.city} list="cities" autoComplete="address-level2" required />
            <datalist id="cities">
              {CITIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
            <Field
              key={delivery}
              label={delivery === "np-courier" ? "Адреса доставки" : delivery === "np-locker" ? "Номер поштомату" : "Номер відділення"}
              name="point"
              error={errors.point}
              autoComplete={delivery === "np-courier" ? "street-address" : "off"}
              placeholder={delivery === "np-courier" ? "вул. Хрещатик, 1, кв. 10" : "Наприклад, 12"}
              required
            />
          </div>
        </Step>

        <Step n={3} title="Оплата">
          <div className="grid gap-2 sm:grid-cols-3">
            {PAYMENT.map((p) => (
              <Choice key={p.id} name="payment" checked={payment === p.id} onChange={() => setPayment(p.id)} label={p.label} note={p.note} />
            ))}
          </div>
          <label className="field">
            Коментар до замовлення
            <textarea name="comment" rows={3} maxLength={1000} className="input py-2.5" placeholder="Наприклад, зручний час для дзвінка" />
          </label>
        </Step>
      </div>

      <aside aria-labelledby="summary-title" className="flex flex-col border-2 border-primary bg-background lg:sticky lg:top-6">
        <div className="flex items-center justify-between bg-primary px-5 py-3.5 text-primary-foreground">
          <h2 id="summary-title" className="font-bold">Разом</h2>
          <span className="text-sm opacity-90">{count} шт.</span>
        </div>
        <div className="flex flex-col gap-2 px-5 pt-4">
          <p className="flex items-center gap-2 text-sm">
            <Truck className="size-4 text-primary" aria-hidden="true" />
            {shipping ? <span>До безкоштовної доставки: <b>{formatPrice(FREE_FROM - subtotal)}</b></span> : <b>Доставка безкоштовна</b>}
          </p>
          <div className="h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label="Прогрес до безкоштовної доставки" aria-valuemin={0} aria-valuemax={FREE_FROM} aria-valuenow={Math.min(subtotal, FREE_FROM)}>
            <div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${Math.min(100, (subtotal / FREE_FROM) * 100)}%` }} />
          </div>
        </div>
        <dl className="flex flex-col gap-2 px-5 py-4 text-sm">
          <Row k="Товари" v={formatPrice(subtotal)} />
          {saved > 0 && <Row k="Ваша знижка" v={`−${formatPrice(saved)}`} cls="text-sale" />}
          <Row k="Доставка" v={shipping ? formatPrice(shipping) : "Безкоштовно"} />
          <div className="mt-1 flex items-baseline justify-between border-t border-border pt-3">
            <dt className="font-semibold">До сплати</dt>
            <dd className="text-2xl font-bold tabular-nums">{formatPrice(total)}</dd>
          </div>
        </dl>
        <div className="hidden flex-col gap-2 px-5 pb-5 lg:flex">
          <SubmitButton submitting={submitting} />
          <Legal />
        </div>
      </aside>

      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-border bg-background px-4 py-3 shadow-[0_-8px_24px_rgb(0_0_0/0.08)] lg:hidden">
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground">До сплати</span>
          <span className="text-lg font-bold tabular-nums">{formatPrice(total)}</span>
        </div>
        <SubmitButton submitting={submitting} />
      </div>
      <div className="lg:hidden">
        <Legal />
      </div>
    </form>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`step-${n}`} className="flex flex-col gap-4 border-t-2 border-primary pt-4">
      <h2 id={`step-${n}`} className="flex items-center gap-3 text-lg font-bold">
        <span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({ label, name, error, hint, className = "", ...rest }: { label: string; name: string; error?: string; hint?: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `f-${name}`;
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>
        {label}
        {rest.required && <span className="text-destructive"> *</span>}
      </label>
      <input id={id} name={name} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={`input ${error ? "border-destructive" : ""}`} {...rest} />
      {error ? (
        <p id={`${id}-err`} className="text-xs font-normal text-destructive">
          {error}
        </p>
      ) : (
        hint && <p className="text-xs font-normal text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}

function Choice({ name, checked, onChange, label, note, children }: { name: string; checked: boolean; onChange: () => void; label: string; note: string; children?: React.ReactNode }) {
  return (
    <label className={`flex cursor-pointer flex-col gap-1 rounded-lg border-2 p-3.5 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ring ${checked ? "border-primary bg-secondary" : "border-border hover:border-primary/50"}`}>
      <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span className="flex items-start gap-2">
        <span className={`mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border-2 ${checked ? "border-primary" : "border-border"}`} aria-hidden="true">
          {checked && <span className="size-2 rounded-full bg-primary" />}
        </span>
        <span className="text-sm leading-snug font-semibold">{label}</span>
      </span>
      <span className="pl-6 text-xs text-muted-foreground">{note}</span>
      {children && <span className="pl-6">{children}</span>}
    </label>
  );
}

function Row({ k, v, cls = "" }: { k: string; v: string; cls?: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className={`font-medium tabular-nums ${cls}`}>{v}</dd>
    </div>
  );
}

function SubmitButton({ submitting }: { submitting: boolean }) {
  return (
    <button type="submit" disabled={submitting} className="btn-accent min-h-12 flex-1 text-base">
      {submitting ? "Оформлюємо…" : "Підтвердити замовлення"}
    </button>
  );
}

function Legal() {
  return (
    <p className="flex items-start gap-2 text-xs text-muted-foreground">
      <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
      <span>
        Натискаючи кнопку, ви погоджуєтеся з{" "}
        <Link href="/polityka-konfidentsiinosti" className="underline">
          політикою конфіденційності
        </Link>
        . Менеджер зателефонує для підтвердження.
      </span>
    </p>
  );
}
