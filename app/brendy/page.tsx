import Link from "next/link";
import { brands, products } from "@/lib/data";
import { breadcrumbLd, graph, pageMetadata, webPageLd } from "@/lib/seo";
import Breadcrumbs from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";

const title = "Бренди інтернет-аптеки AiMed";
const description = "Усі бренди в каталозі AiMed: виробники ліків, вітамінів, медичної техніки та аптечної косметики. Оберіть бренд, щоб переглянути його товари.";
export const metadata = pageMetadata({ title, description, path: "/brendy" });

export default function BrandsPage() {
  const crumbs = [{ name: "Головна", path: "/" }, { name: "Бренди", path: "/brendy" }];
  return (
    <div className="container-x pb-12">
      <JsonLd data={graph(webPageLd(title, "/brendy", description, "CollectionPage"), breadcrumbLd(crumbs))} />
      <Breadcrumbs items={crumbs} />
      <h1 className="pb-6 text-3xl font-semibold tracking-tight md:text-4xl">Бренди</h1>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((b) => (
          <li key={b.slug}>
            <Link href={`/brendy/${b.slug}`} className="flex h-full flex-col gap-2 rounded-lg border border-border p-5 hover:border-primary">
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-lg font-semibold">{b.name}</span>
                <span className="text-xs text-muted-foreground">{b.country}</span>
              </span>
              <span className="text-sm leading-relaxed text-muted-foreground">{b.description}</span>
              <span className="mt-auto pt-2 text-sm font-semibold">{products.filter((p) => p.brand === b.slug).length} товарів →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
