"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight, Phone } from "lucide-react";
import { categories } from "@/lib/data";
import { SITE, footerMenu } from "@/lib/site";

export default function MobileMenu() {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    ref.current?.close();
  }, [pathname]);
  return (
    <>
      <button type="button" className="-ml-2 rounded-lg p-2 hover:bg-muted md:hidden" aria-label="Відкрити меню" onClick={() => ref.current?.showModal()}>
        <Menu className="size-6" aria-hidden="true" />
      </button>
      <dialog
        ref={ref}
        aria-label="Меню"
        onClick={(e) => e.target === ref.current && ref.current?.close()}
        className="m-0 h-dvh max-h-none w-[86vw] max-w-sm bg-background p-0 text-foreground"
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <span className="font-semibold">Меню</span>
          <button type="button" onClick={() => ref.current?.close()} className="rounded-lg p-2 hover:bg-muted" aria-label="Закрити меню">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Мобільне меню" className="flex flex-col gap-6 p-4">
          <div>
            <p className="eyebrow mb-2">Каталог</p>
            <ul className="flex flex-col">
              <li>
                <Link href="/katalog" className="flex items-center justify-between border-b border-border py-3 font-semibold">
                  Усі товари <ChevronRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/katalog/${c.slug}`} className="flex items-center justify-between border-b border-border py-3">
                    {c.name} <ChevronRight className="size-4 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/brendy" className="flex items-center justify-between border-b border-border py-3">
                  Бренди <ChevronRight className="size-4 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
          {footerMenu.map((g) => (
            <div key={g.title}>
              <p className="eyebrow mb-2">{g.title}</p>
              <ul className="flex flex-col gap-2 text-sm">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block py-1">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <a href={SITE.phoneHref} className="btn-outline">
            <Phone className="size-4" aria-hidden="true" /> {SITE.phone}
          </a>
        </nav>
      </dialog>
    </>
  );
}
