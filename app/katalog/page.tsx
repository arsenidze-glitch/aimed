import type { Metadata } from "next";
import { products } from "@/lib/data";
import { type RawParams, isFilteredView, parseParams } from "@/lib/listing";
import { pageMetadata } from "@/lib/seo";
import Listing from "@/components/catalog/listing";

type Props = { searchParams: Promise<RawParams> };

const title = "Каталог товарів інтернет-аптеки";
const description = "Повний каталог AiMed: ліки, вітаміни, медична техніка, косметика, товари для мами й малюка та фітнесу. Фільтри за брендом, ціною і формою випуску.";

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const f = parseParams(await searchParams);
  const suffix = f.page > 1 ? ` — сторінка ${f.page}` : "";
  return pageMetadata({
    title: title + suffix,
    description,
    path: "/katalog" + (f.page > 1 ? `?page=${f.page}` : ""),
    noindex: isFilteredView(f),
  });
}

export default async function CatalogPage({ searchParams }: Props) {
  return (
    <Listing
      list={products}
      params={await searchParams}
      basePath="/katalog"
      title={title}
      intro="Оберіть категорію або скористайтеся фільтрами, щоб швидко знайти потрібний товар."
      crumbs={[{ name: "Головна", path: "/" }, { name: "Каталог", path: "/katalog" }]}
      activeCategory=""
    />
  );
}
