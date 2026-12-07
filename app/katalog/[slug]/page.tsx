import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { brands, categories, getCategory, products } from "@/lib/data";
import { type RawParams, isFilteredView, parseParams } from "@/lib/listing";
import { pageMetadata } from "@/lib/seo";
import Listing from "@/components/catalog/listing";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<RawParams> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const cat = getCategory((await params).slug);
  if (!cat) return {};
  const f = parseParams(await searchParams);
  const count = products.filter((p) => p.category === cat.slug).length;
  return pageMetadata({
    title: `${cat.name} — купити онлайн з доставкою по Україні${f.page > 1 ? ` — сторінка ${f.page}` : ""}`,
    description: `${cat.name} в інтернет-аптеці AiMed: ${count} товарів. ${cat.description} Доставка Новою поштою.`,
    path: `/katalog/${cat.slug}` + (f.page > 1 ? `?page=${f.page}` : ""),
    image: cat.image,
    noindex: isFilteredView(f),
  });
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const cat = getCategory((await params).slug);
  if (!cat) notFound();
  const list = products.filter((p) => p.category === cat.slug);
  const catBrands = brands.filter((b) => list.some((p) => p.brand === b.slug));
  return (
    <Listing
      list={list}
      params={await searchParams}
      basePath={`/katalog/${cat.slug}`}
      title={cat.name}
      intro={cat.description}
      crumbs={[
        { name: "Головна", path: "/" },
        { name: "Каталог", path: "/katalog" },
        { name: cat.name, path: `/katalog/${cat.slug}` },
      ]}
      activeCategory={cat.slug}
    >
      <section aria-labelledby="cat-about" className="mt-12 grid gap-4 rounded-xl border border-border p-6 md:grid-cols-[1fr_2fr] md:p-8">
        <h2 id="cat-about" className="text-xl font-semibold text-balance">{cat.name} в інтернет-аптеці AiMed</h2>
        <div className="prose-aimed">
          <p>{cat.description} У каталозі зібрано {list.length} позицій від перевірених виробників із різними варіантами фасовки та комплектації.</p>
          <p>
            Бренди в категорії:{" "}
            {catBrands.map((b, i) => (
              <span key={b.slug}>
                {i > 0 && ", "}
                <Link href={`/brendy/${b.slug}`} className="font-semibold underline-offset-4 hover:underline">{b.name}</Link>
              </span>
            ))}
            . Замовлення відправляємо Новою поштою у відділення, поштомат або кур’єром.
          </p>
        </div>
      </section>
    </Listing>
  );
}
