import { type Product, brands, isAvailable, isOnSale, minVariant } from "./data";

export type RawParams = Record<string, string | string[] | undefined>;

export const SORTS = [
  { value: "popular", label: "За популярністю" },
  { value: "cheap", label: "Спочатку дешевші" },
  { value: "expensive", label: "Спочатку дорожчі" },
  { value: "rating", label: "За рейтингом" },
  { value: "new", label: "Новинки" },
  { value: "name", label: "За назвою" },
] as const;

export const PAGE_SIZE = 12;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const many = (v: string | string[] | undefined) => (Array.isArray(v) ? v : v ? [v] : []);
const num = (v: string) => {
  if (!v.trim()) return undefined;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : undefined;
};

export function parseParams(sp: RawParams) {
  const sort = SORTS.some((s) => s.value === one(sp.sort)) ? one(sp.sort) : "popular";
  return {
    sort,
    brand: many(sp.brand).filter((b) => brands.some((x) => x.slug === b)),
    form: many(sp.form).slice(0, 20),
    min: num(one(sp.min)),
    max: num(one(sp.max)),
    sale: one(sp.sale) === "1",
    stock: one(sp.stock) === "1",
    page: Math.max(1, num(one(sp.page)) ?? 1),
  };
}

export type Filters = ReturnType<typeof parseParams>;

export function applyFilters(list: Product[], f: Filters) {
  const filtered = list.filter((p) => {
    const price = minVariant(p).price;
    if (f.brand.length && !f.brand.includes(p.brand)) return false;
    if (f.form.length && !f.form.includes(p.form)) return false;
    if (f.min !== undefined && price < f.min) return false;
    if (f.max !== undefined && f.max > 0 && price > f.max) return false;
    if (f.sale && !isOnSale(p)) return false;
    if (f.stock && !isAvailable(p)) return false;
    return true;
  });
  const sorters: Record<string, (a: Product, b: Product) => number> = {
    popular: (a, b) => Number(b.hit) - Number(a.hit) || b.reviews.length - a.reviews.length,
    cheap: (a, b) => minVariant(a).price - minVariant(b).price,
    expensive: (a, b) => minVariant(b).price - minVariant(a).price,
    rating: (a, b) => b.rating - a.rating || b.reviews.length - a.reviews.length,
    new: (a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id,
    name: (a, b) => a.name.localeCompare(b.name, "uk"),
  };
  const sorted = [...filtered].sort(sorters[f.sort]);
  const pages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const page = Math.min(f.page, pages);
  return { total: sorted.length, pages, page, items: sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) };
}

export function activeCount(f: Filters) {
  return f.brand.length + f.form.length + (f.min !== undefined ? 1 : 0) + (f.max ? 1 : 0) + (f.sale ? 1 : 0) + (f.stock ? 1 : 0);
}

export function toQuery(f: Filters, overrides: Partial<Filters> = {}) {
  const m = { ...f, ...overrides };
  const q = new URLSearchParams();
  if (m.sort !== "popular") q.set("sort", m.sort);
  m.brand.forEach((b) => q.append("brand", b));
  m.form.forEach((b) => q.append("form", b));
  if (m.min !== undefined) q.set("min", String(m.min));
  if (m.max) q.set("max", String(m.max));
  if (m.sale) q.set("sale", "1");
  if (m.stock) q.set("stock", "1");
  if (m.page > 1) q.set("page", String(m.page));
  const s = q.toString();
  return s ? `?${s}` : "";
}

/** Фільтровані комбінації не індексуються; індексується лише чиста сторінка та її пагінація. */
export const isFilteredView = (f: Filters) => activeCount(f) > 0 || f.sort !== "popular";
