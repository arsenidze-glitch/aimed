import type { MetadataRoute } from "next";
import { brands, categories, products } from "@/lib/data";
import { infoPages } from "@/lib/pages";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly", images?: string[]) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
    ...(images && { images: images.map((i) => absoluteUrl(i)) }),
  });
  return [
    entry("/", 1, "daily"),
    entry("/katalog", 0.9, "daily"),
    ...categories.map((c) => entry(`/katalog/${c.slug}`, 0.9, "daily", [c.image])),
    entry("/brendy", 0.6, "weekly"),
    ...brands.map((b) => entry(`/brendy/${b.slug}`, 0.7, "weekly")),
    ...products.map((p) => entry(`/tovar/${p.slug}`, 0.8, "weekly", p.images)),
    ...infoPages.map((p) => entry(`/${p.slug}`, 0.4, "monthly")),
  ];
}
