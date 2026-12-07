import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { type Product, allForms, brands, categories } from "@/lib/data";
import { type RawParams, activeCount, applyFilters, parseParams, toQuery } from "@/lib/listing";
import { type Crumb, breadcrumbLd, graph, itemListLd, webPageLd } from "@/lib/seo";
import Breadcrumbs from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import ProductCard from "@/components/product/product-card";
import FiltersForm from "./filters-form";
import Pagination from "./pagination";

type Props = {
  list: Product[];
  params: RawParams;
  basePath: string;
  title: string;
  intro?: string;
  crumbs: Crumb[];
  activeCategory?: string;
  hideBrand?: boolean;
  children?: React.ReactNode;
};

export default function Listing({ list, params, basePath, title, intro, crumbs, activeCategory, hideBrand, children }: Props) {
  const f = parseParams(params);
  const { items, total, pages, page } = applyFilters(list, f);
  const count = activeCount(f);
  const availableBrands = brands.filter((b) => list.some((p) => p.brand === b.slug));
  const path = basePath + (page > 1 ? `?page=${page}` : "");
  const filtersForm = (
    <FiltersForm
      action={basePath}
      filters={f}
      brands={hideBrand ? [] : availableBrands.map((b) => ({ value: b.slug, label: b.name }))}
      forms={allForms(list)}
      resetHref={basePath}
    />
  );

  return (
    <div className="container-x">
      <JsonLd data={graph(webPageLd(title, path, intro ?? title, "CollectionPage"), breadcrumbLd(crumbs), itemListLd(items, title))} />
      <Breadcrumbs items={crumbs} />
      <header className="flex flex-col gap-2 pb-5">
        <h1 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h1>
        {intro && <p className="max-w-3xl text-pretty text-muted-foreground">{intro}</p>}
      </header>

      {activeCategory !== undefined && (
        <nav aria-label="Категорії каталогу" className="no-scrollbar -mx-4 mb-5 overflow-x-auto px-4">
          <ul className="flex gap-2">
            <li>
              <Link href="/katalog" aria-current={activeCategory === "" ? "page" : undefined} className="block rounded-lg border border-border px-4 py-2 text-sm font-medium whitespace-nowrap aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground">
                Усі товари
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/katalog/${c.slug}`} aria-current={activeCategory === c.slug ? "page" : undefined} className="block rounded-lg border border-border px-4 py-2 text-sm font-medium whitespace-nowrap hover:border-primary aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside aria-label="Фільтри" className="hidden lg:block">{filtersForm}</aside>
        <details className="group rounded-lg border border-border lg:hidden" open={count > 0 || undefined}>
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-semibold [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-2">
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              Фільтри і сортування{count > 0 && ` (${count})`}
            </span>
            <span className="text-sm font-medium text-muted-foreground group-open:hidden">Показати</span>
            <span className="hidden text-sm font-medium text-muted-foreground group-open:inline">Сховати</span>
          </summary>
          {filtersForm}
        </details>

        <section aria-labelledby="results-title" className="flex flex-col gap-5">
          <h2 id="results-title" className="text-sm text-muted-foreground">
            Знайдено товарів: <span className="font-semibold text-foreground">{total}</span>
            {pages > 1 && ` · сторінка ${page} з ${pages}`}
          </h2>
          {items.length ? (
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
              {items.map((p, i) => (
                <li key={p.id}>
                  <ProductCard product={p} priority={i < 3} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-start gap-3 rounded-lg border border-dashed border-border p-8">
              <p className="font-semibold">За обраними фільтрами товарів не знайдено.</p>
              <Link href={basePath} className="btn-outline">Скинути фільтри</Link>
            </div>
          )}
          <Pagination page={page} pages={pages} href={(n) => basePath + toQuery(f, { page: n })} />
        </section>
      </div>
      {children}
    </div>
  );
}
