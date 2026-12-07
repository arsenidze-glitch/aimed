import type { Metadata } from "next";
import { SITE, absoluteUrl } from "./site";
import { type Product, getBrand, getCategory, describe } from "./data";

export const formatPrice = (n: number) => `${new Intl.NumberFormat("uk-UA").format(n)} ₴`;

type MetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
};

export function pageMetadata({ title, description, path, image = "/images/hero.webp", noindex }: MetaInput): Metadata {
  const url = absoluteUrl(path);
  const index = !noindex && !SITE.demoData;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index, follow: !noindex, googleBot: { index, follow: !noindex, "max-image-preview": "large" } },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      siteName: SITE.name,
      url,
      title,
      description,
      images: [{ url: absoluteUrl(image), width: 1200, height: 1200, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [absoluteUrl(image)] },
  };
}

export type Crumb = { name: string; path: string };

export const breadcrumbLd = (crumbs: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: absoluteUrl(c.path),
  })),
});

export const organizationLd = () => ({
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: SITE.legalName,
  url: SITE.url,
  logo: absoluteUrl("/icon.svg"),
  email: SITE.email,
  areaServed: "UA",
  sameAs: [SITE.telegram],
});

export const websiteLd = () => ({
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  name: SITE.name,
  url: SITE.url,
  inLanguage: "uk-UA",
  publisher: { "@id": absoluteUrl("/#organization") },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: absoluteUrl("/poshuk?q={search_term_string}") },
    "query-input": "required name=search_term_string",
  },
});

export const webPageLd = (name: string, path: string, description: string, type = "WebPage") => ({
  "@type": type,
  "@id": absoluteUrl(path) + "#webpage",
  url: absoluteUrl(path),
  name,
  description,
  inLanguage: "uk-UA",
  isPartOf: { "@id": absoluteUrl("/#website") },
});

export const itemListLd = (list: Product[], name: string) => ({
  "@type": "ItemList",
  name,
  numberOfItems: list.length,
  itemListElement: list.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: absoluteUrl(`/tovar/${p.slug}`),
    name: p.name,
  })),
});

const availability = { in: "InStock", low: "LimitedAvailability", out: "OutOfStock" } as const;

export function productLd(p: Product) {
  const brand = getBrand(p.brand)!;
  const url = absoluteUrl(`/tovar/${p.slug}`);
  const base = {
    "@type": "Product",
    "@id": url + "#product",
    name: p.name,
    sku: p.sku,
    url,
    image: p.images.map((i) => absoluteUrl(i)),
    description: describe(p).intro,
    category: getCategory(p.category)!.name,
    brand: { "@type": "Brand", name: brand.name },
  };
  if (SITE.demoData) return base;
  const verified = p.reviews.filter((r) => r.verified);
  return {
    ...base,
    offers: p.variants.map((v) => ({
      "@type": "Offer",
      name: v.label,
      sku: `${p.sku}-${v.id}`,
      url,
      price: v.price.toFixed(2),
      priceCurrency: "UAH",
      availability: `https://schema.org/${availability[v.stock]}`,
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": absoluteUrl("/#organization") },
    })),
    ...(verified.length && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: (verified.reduce((s, r) => s + r.rating, 0) / verified.length).toFixed(1),
        reviewCount: verified.length,
        bestRating: 5,
        worstRating: 1,
      },
      review: verified.slice(0, 10).map((r) => ({
        "@type": "Review",
        author: { "@type": "Person", name: r.author },
        datePublished: r.date,
        reviewBody: r.text,
        reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
      })),
    }),
  };
}

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
