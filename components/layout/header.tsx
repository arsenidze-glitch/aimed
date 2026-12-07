import Link from "next/link";
import { Phone, Search, UserRound } from "lucide-react";
import { categories } from "@/lib/data";
import { SITE } from "@/lib/site";
import Logo from "./logo";
import CartLink from "./cart-link";
import MobileMenu from "./mobile-menu";
import CallbackButton from "./callback-button";

const topLinks = [
  { href: "/", label: "Головна" },
  { href: "/oplata-i-dostavka", label: "Доставка та оплата" },
  { href: "/obmin-ta-povernennya", label: "Обмін і повернення" },
  { href: "/brendy", label: "Бренди" },
  { href: "/pro-mahazyn", label: "Про магазин" },
  { href: "/kontakty", label: "Контакти" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-background md:static">
      <div className="hidden border-b border-border md:block">
        <div className="container-x flex min-h-9 items-center justify-between gap-4 text-sm">
          <nav aria-label="Інформація">
            <ul className="flex items-center gap-5">
              {topLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-link hover:underline">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/vkhid" className="flex items-center gap-1.5 font-medium hover:text-link">
            <UserRound className="size-4 text-primary" aria-hidden="true" />
            Вхід
          </Link>
        </div>
      </div>

      <div className="border-b border-border md:border-0">
        <div className="container-x flex flex-wrap items-center gap-x-3 gap-y-2.5 py-2.5 md:flex-nowrap md:gap-6 md:py-4">
          <MobileMenu />
          <Logo />
          <form action="/poshuk" role="search" className="order-last flex w-full items-center rounded-md border border-border bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 md:order-none md:max-w-md md:flex-1">
            <label htmlFor="site-search" className="sr-only">Пошук товарів</label>
            <input id="site-search" name="q" type="search" required minLength={2} placeholder="Пошук товарів" className="min-h-11 flex-1 bg-transparent px-3.5 text-base outline-none placeholder:text-muted-foreground md:text-sm" />
            <button type="submit" className="grid size-11 place-items-center text-primary" aria-label="Знайти">
              <Search className="size-5" aria-hidden="true" />
            </button>
          </form>
          <a href={SITE.phoneHref} className="hidden items-center gap-2.5 xl:flex">
            <Phone className="size-6 text-primary" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="font-bold">{SITE.phone}</span>
              <span className="text-xs text-muted-foreground">Замовлення онлайн 24/7</span>
            </span>
          </a>
          <CallbackButton className="hidden lg:inline-flex" />
          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <Link href="/vkhid" className="rounded-md p-2 hover:bg-muted md:hidden" aria-label="Особистий кабінет">
              <UserRound className="size-6 text-primary" aria-hidden="true" />
            </Link>
            <CartLink />
          </div>
        </div>
      </div>

      <nav aria-label="Категорії" className="container-x hidden md:block">
        <ul className="no-scrollbar flex overflow-x-auto bg-primary text-primary-foreground">
          {categories.map((c) => (
            <li key={c.slug} className="flex-1 border-r border-primary-foreground/25 last:border-0">
              <Link href={`/katalog/${c.slug}`} className="block px-4 py-3.5 text-center text-[15px] font-medium whitespace-nowrap transition-colors hover:bg-primary-strong lg:text-base">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
