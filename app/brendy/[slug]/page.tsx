import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { brands, getBrand, products } from "@/lib/data";
import { type RawParams, isFilteredView, parseParams } from "@/lib/listing";
import { pageMetadata } from "@/lib/seo";
import Listing from "@/components/catalog/listing";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<RawParams> };

export const dynamicParams = false;
export const generateStaticParams = () => brands.map((b) => ({ slug: b.slug }));

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const brand = getBrand((await params).slug);
  if (!brand) return {};
  const f = parseParams(await searchParams);
  return pageMetadata({
    title: `${brand.name} — товари бренду в інтернет-аптеці AiMed`,
    description: `Купити товари ${brand.name} (${brand.country}) онлайн. ${brand.description} Доставка Новою поштою по Україні.`,
    path: `/brendy/${brand.slug}` + (f.page > 1 ? `?page=${f.page}` : ""),
    noindex: isFilteredView(f),
  });
}

export default async function BrandPage({ params, searchParams }: Props) {
  const brand = getBrand((await params).slug);
  if (!brand) notFound();
  return (
    <Listing
      list={products.filter((p) => p.brand === brand.slug)}
      params={await searchParams}
      basePath={`/brendy/${brand.slug}`}
      title={`Товари бренду ${brand.name}`}
      intro={`${brand.description} Країна: ${brand.country}.`}
      crumbs={[
        { name: "Головна", path: "/" },
        { name: "Бренди", path: "/brendy" },
        { name: brand.name, path: `/brendy/${brand.slug}` },
      ]}
      hideBrand
    />
  );
}
