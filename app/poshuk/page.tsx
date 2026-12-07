import { getBrand, getCategory, products } from "@/lib/data";
import type { RawParams } from "@/lib/listing";
import { pageMetadata } from "@/lib/seo";
import Listing from "@/components/catalog/listing";

type Props = { searchParams: Promise<RawParams> };

export const metadata = pageMetadata({ title: "Пошук товарів", description: "Пошук по каталогу інтернет-аптеки AiMed.", path: "/poshuk", noindex: true });

export default async function SearchPage({ searchParams }: Props) {
  const sp = await searchParams;
  const q = String(Array.isArray(sp.q) ? sp.q[0] : (sp.q ?? "")).trim().slice(0, 80);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = words.length
    ? products.filter((p) => {
        const hay = `${p.name} ${p.form} ${getBrand(p.brand)?.name} ${getCategory(p.category)?.name}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      })
    : products;
  return (
    <Listing
      list={list}
      params={sp}
      basePath={q ? `/poshuk?q=${encodeURIComponent(q)}` : "/poshuk"}
      title={q ? `Результати пошуку: «${q}»` : "Пошук товарів"}
      intro={q && !list.length ? "Спробуйте змінити запит або перегляньте каталог." : undefined}
      crumbs={[{ name: "Головна", path: "/" }, { name: "Пошук", path: "/poshuk" }]}
    />
  );
}
