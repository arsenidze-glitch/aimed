import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/data";
import ProductCard from "./product-card";

type Props = { id: string; title: string; eyebrow?: string; products: Product[]; href?: string; linkLabel?: string };

export default function ProductRail({ id, title, eyebrow, products, href, linkLabel = "Дивитися всі" }: Props) {
  return (
    <section aria-labelledby={id} className="container-x py-8 md:py-12">
      <div className="mb-5 flex items-end justify-between gap-4 border-b-2 border-primary pb-2">
        <div className="flex flex-col gap-0.5">
          {eyebrow && <p className="text-xs font-medium text-muted-foreground uppercase">{eyebrow}</p>}
          <h2 id={id} className="text-2xl font-bold text-balance md:text-3xl">{title}</h2>
        </div>
        {href && (
          <Link href={href} className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-link hover:underline">
            {linkLabel} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        )}
      </div>
      <ul className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-3 md:overflow-visible md:px-0 lg:grid-cols-5">
        {products.map((p) => (
          <li key={p.id} className="w-[46vw] shrink-0 snap-start sm:w-[38vw] md:w-auto">
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
