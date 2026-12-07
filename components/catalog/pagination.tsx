import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function pageList(page: number, pages: number): (number | "…")[] {
  const set = new Set([1, pages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pages));
  const sorted = [...set].sort((a, b) => a - b);
  return sorted.flatMap((n, i) => (i > 0 && n - sorted[i - 1] > 1 ? ["…" as const, n] : [n]));
}

type Props = { page: number; pages: number; href?: (n: number) => string; onPage?: (n: number) => void; label?: string };

export default function Pagination({ page, pages, href, onPage, label = "Сторінки каталогу" }: Props) {
  if (pages <= 1) return null;
  const cls = "grid min-w-10 h-10 place-items-center rounded-lg border border-border px-3 text-sm font-medium hover:border-primary";
  const item = (n: number, children: React.ReactNode, aria?: string) =>
    href ? (
      <Link href={href(n)} scroll={false} aria-label={aria} className={cls}>{children}</Link>
    ) : (
      <button type="button" onClick={() => onPage?.(n)} aria-label={aria} className={cls}>{children}</button>
    );
  return (
    <nav aria-label={label} className="flex justify-center pt-2">
      <ul className="flex flex-wrap items-center gap-1.5">
        {page > 1 && <li>{item(page - 1, <ChevronLeft className="size-4" aria-hidden="true" />, "Попередня сторінка")}</li>}
        {pageList(page, pages).map((n, i) => (
          <li key={i}>
            {n === "…" ? (
              <span className="px-1 text-muted-foreground">…</span>
            ) : n === page ? (
              <span aria-current="page" className={`${cls} border-primary bg-primary text-primary-foreground`}>{n}</span>
            ) : (
              item(n, n, `Сторінка ${n}`)
            )}
          </li>
        ))}
        {page < pages && <li>{item(page + 1, <ChevronRight className="size-4" aria-hidden="true" />, "Наступна сторінка")}</li>}
      </ul>
    </nav>
  );
}
