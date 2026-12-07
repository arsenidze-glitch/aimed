import Image from "next/image";
import Link from "next/link";
import { type Product, getBrand, isOnSale, minVariant } from "@/lib/data";
import { formatPrice } from "@/lib/seo";
import Stars from "./stars";
import AddToCartButton from "./add-to-cart-button";

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const v = minVariant(product);
  const available = product.variants.some((x) => x.stock !== "out");
  const href = `/tovar/${product.slug}`;
  const discount = v.oldPrice ? Math.round((1 - v.price / v.oldPrice) * 100) : 0;
  return (
    <article data-fly-root className="group relative flex h-full flex-col border border-border bg-background p-2.5 transition-[border-color,box-shadow] hover:border-primary hover:shadow-[0_6px_20px_-8px_rgb(10_155_240/0.45)] md:p-3">
      <Link href={href} className="relative block aspect-square overflow-hidden rounded bg-muted" tabIndex={-1} aria-hidden="true">
        <Image
          src={product.images[0]}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="absolute top-4 left-4 flex flex-col items-start gap-1">
        {isOnSale(product) && discount > 0 && <span className="rounded-sm bg-sale px-1.5 py-0.5 text-xs font-bold text-sale-foreground">−{discount}%</span>}
        {product.hit && <span className="rounded-sm bg-accent px-1.5 py-0.5 text-[11px] font-bold text-accent-foreground uppercase">Хіт</span>}
        {product.isNew && <span className="rounded-sm bg-primary px-1.5 py-0.5 text-[11px] font-bold text-primary-foreground uppercase">Новинка</span>}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 pt-3">
        {product.reviews.length > 0 ? (
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Stars value={product.rating} />
            <span>({product.reviews.length})</span>
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">Ще немає відгуків</p>
        )}
        <h3 className="line-clamp-2 min-h-10 text-sm leading-5 font-normal">
          <Link href={href} className="after:absolute after:inset-0 after:content-[''] group-hover:text-link">
            {product.name}
          </Link>
        </h3>
        <p className="text-xs text-muted-foreground">
          {getBrand(product.brand)?.name} · {product.form}
        </p>
        <div className="mt-auto flex flex-col gap-2.5 pt-2">
          <div className="flex items-baseline gap-2">
            <span className={`text-lg leading-none font-bold md:text-xl ${v.oldPrice ? "text-sale" : ""}`}>
              {product.variants.length > 1 && <span className="text-xs font-medium">від </span>}
              {formatPrice(v.price)}
            </span>
            {v.oldPrice && <s className="text-xs text-muted-foreground">{formatPrice(v.oldPrice)}</s>}
          </div>
          <div className="relative z-10">
            {available ? (
              <AddToCartButton productId={product.id} variantId={v.id} compact label={`Купити «${product.name}»`} />
            ) : (
              <span className="flex min-h-10 items-center justify-center rounded-md bg-muted text-sm text-muted-foreground">Немає в наявності</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
