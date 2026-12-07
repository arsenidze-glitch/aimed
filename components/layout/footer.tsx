import Link from "next/link";
import { categories } from "@/lib/data";
import { SITE, footerMenu } from "@/lib/site";
import Logo from "./logo";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-muted">
      <div className="container-x grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">
            Приймаємо замовлення онлайн і відправляємо Новою поштою по всій Україні.
          </p>
          <a href={SITE.phoneHref} className="text-lg font-semibold">{SITE.phone}</a>
          <p className="text-sm text-muted-foreground">{SITE.hours}</p>
        </div>
        <nav aria-label="Категорії в футері">
          <p className="mb-3 font-semibold">Каталог</p>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/katalog/${c.slug}`} className="hover:text-foreground">{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {footerMenu.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <p className="mb-3 font-semibold">{g.title}</p>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-foreground">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="container-x flex flex-col gap-1 py-4 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© 2026 {SITE.legalName}</p>
          <p>Самолікування може бути шкідливим для вашого здоров’я.</p>
        </div>
      </div>
    </footer>
  );
}
