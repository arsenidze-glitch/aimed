import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { describe, getBrand, getCategory, getProduct, isOnSale, minVariant, products, related, specs } from "@/lib/data";
import { breadcrumbLd, formatPrice, graph, pageMetadata, productLd, webPageLd } from "@/lib/seo";
import Breadcrumbs from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import Gallery from "@/components/product/gallery";
import BuyBox from "@/components/product/buy-box";
import Reviews from "@/components/product/reviews";
import Stars from "@/components/product/stars";
import ProductRail from "@/components/product/product-rail";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const brand = getBrand(p.brand)!;
  return pageMetadata({
    title: `${p.name} — купити за ціною від ${formatPrice(minVariant(p).price)}`,
    description: `${p.name} (${brand.name}) в інтернет-аптеці AiMed. ${p.variantGroup}: ${p.variants.map((v) => v.label).join(", ")}. Відгуки, характеристики, доставка Новою поштою по Україні.`,
    path: `/tovar/${p.slug}`,
    image: p.images[0],
  });
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const cat = getCategory(p.category)!;
  const brand = getBrand(p.brand)!;
  const d = describe(p);
  const crumbs = [
    { name: "Головна", path: "/" },
    { name: cat.name, path: `/katalog/${cat.slug}` },
    { name: p.name, path: `/tovar/${p.slug}` },
  ];

  return (
    <>
      <JsonLd data={graph(webPageLd(p.name, `/tovar/${p.slug}`, d.intro, "ItemPage"), productLd(p), breadcrumbLd(crumbs))} />
      <div className="container-x pb-16">
        <Breadcrumbs items={crumbs} />

        <div data-fly-root className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
          <Gallery
            images={p.images}
            name={p.name}
            badge={
              isOnSale(p) && (
                <span className="absolute top-3 left-3 rounded-md bg-sale px-2.5 py-1 text-xs font-bold text-sale-foreground">Акція</span>
              )
            }
          />

          <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
            <div className="flex flex-col gap-3">
              <Link href={`/brendy/${brand.slug}`} className="w-fit text-sm font-semibold text-link hover:underline">
                {brand.name}
              </Link>
              <h1 className="text-2xl leading-tight font-bold text-balance md:text-3xl">{p.name}</h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <a href="#reviews" className="flex items-center gap-2 hover:underline">
                  <Stars value={p.rating} size="size-4" />
                  <span className="font-semibold">{p.rating ? p.rating.toFixed(1) : "Немає оцінок"}</span>
                  <span className="text-muted-foreground">{p.reviews.length} відгуків</span>
                </a>
                <span className="text-muted-foreground">Артикул: {p.sku}</span>
              </div>
            </div>
            <BuyBox product={p} />
          </div>
        </div>

        <section aria-labelledby="desc-title" className="mt-14 border-t border-border pt-10">
          <h2 id="desc-title" className="mb-6 text-2xl font-semibold md:text-3xl">
            Опис і характеристики
          </h2>
          <div className="flow-root">
            <aside aria-labelledby="specs-title" className="mb-8 rounded-xl border border-border bg-muted/60 p-5 md:float-right md:mb-6 md:ml-8 md:w-[380px]">
              <h3 id="specs-title" className="mb-3 text-lg font-semibold">Характеристики</h3>
              <dl className="flex flex-col text-sm">
                {specs(p).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-border py-2.5 last:border-0">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
            <div className="prose-aimed">
              <p className="text-lg">{d.intro}</p>
              <p>{d.second}</p>
              <h3>Переваги</h3>
              <ul>
                {d.benefits.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <h3>Спосіб застосування</h3>
              <p>{d.usage}</p>
              <h3>{d.extra[0]}</h3>
              <ul>
                {d.extra[1].map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <h3>Умови зберігання</h3>
              <p>{d.storage}</p>
              <p className="rounded-lg border-l-4 border-accent bg-accent/10 px-4 py-3 text-sm">
                Інформація має довідковий характер і не замінює консультацію лікаря. Перед застосуванням ознайомтеся з інструкцією виробника.
              </p>
              <p>
                Більше товарів у категорії <Link href={`/katalog/${cat.slug}`} className="font-semibold text-link hover:underline">«{cat.name}»</Link> та від
                бренду <Link href={`/brendy/${brand.slug}`} className="font-semibold text-link hover:underline">{brand.name}</Link>.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-14 border-t border-border pt-10">
          <Reviews reviews={p.reviews} rating={p.rating} />
        </div>
      </div>
      {related(p).length > 0 && <ProductRail id="related" eyebrow="Вам може сподобатися" title="Схожі товари" products={related(p)} href={`/katalog/${cat.slug}`} />}
    </>
  );
}
