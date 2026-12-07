"use client";
import { useState } from "react";
import { BadgeCheck, Star } from "lucide-react";
import type { Review } from "@/lib/data";
import Stars from "./stars";

const PER_PAGE = 4;
const dateFmt = new Intl.DateTimeFormat("uk-UA", { day: "numeric", month: "long", year: "numeric" });

export default function Reviews({ reviews, rating }: { reviews: Review[]; rating: number }) {
  const [page, setPage] = useState(1);
  const [pending, setPending] = useState<Review[]>([]);
  const pages = Math.max(1, Math.ceil(reviews.length / PER_PAGE));
  const visible = reviews.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const dist = [5, 4, 3, 2, 1].map((s) => [s, reviews.filter((r) => r.rating === s).length] as const);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-28">
      <h2 id="reviews-title" className="mb-6 text-2xl font-semibold md:text-3xl">
        Відгуки покупців <span className="text-muted-foreground">({reviews.length})</span>
      </h2>
      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-4 rounded-xl bg-muted p-5">
            <p className="text-5xl font-bold tabular-nums">{rating ? rating.toFixed(1) : "—"}</p>
            <div className="flex flex-col gap-1">
              <Stars value={rating} size="size-5" />
              <p className="text-sm text-muted-foreground">на основі {reviews.length} відгуків</p>
            </div>
          </div>
          {reviews.length > 0 && (
            <ul className="flex flex-col gap-2 text-sm">
              {dist.map(([s, n]) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="w-3 tabular-nums">{s}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                    <span className="block h-full rounded-full bg-star" style={{ width: `${(n / reviews.length) * 100}%` }} />
                  </span>
                  <span className="w-6 text-right text-muted-foreground tabular-nums">{n}</span>
                </li>
              ))}
            </ul>
          )}
          <ReviewForm onSubmit={(r) => setPending((p) => [r, ...p])} />
        </aside>

        <div className="flex flex-col gap-4">
          {pending.map((r) => (
            <ReviewItem key={r.id} r={r} note="Дякуємо! Відгук з’явиться після модерації." />
          ))}
          {reviews.length === 0 && pending.length === 0 && (
            <p className="rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">
              Відгуків ще немає. Будьте першим, хто поділиться враженнями.
            </p>
          )}
          <ol className="flex flex-col gap-4">
            {visible.map((r) => (
              <li key={r.id}>
                <ReviewItem r={r} />
              </li>
            ))}
          </ol>
          {pages > 1 && (
            <nav aria-label="Сторінки відгуків" className="flex flex-wrap items-center gap-2 pt-2">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    setPage(n);
                    document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  aria-current={n === page ? "page" : undefined}
                  className={`grid size-10 place-items-center rounded-lg border text-sm font-semibold ${
                    n === page ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-muted"
                  }`}
                >
                  {n}
                </button>
              ))}
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}

function ReviewItem({ r, note }: { r: Review; note?: string }) {
  return (
    <article className="flex flex-col gap-3 rounded-xl border border-border bg-background p-5">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-secondary font-semibold text-secondary-foreground" aria-hidden="true">
            {r.author.charAt(0)}
          </span>
          <div className="flex flex-col">
            <p className="flex items-center gap-1.5 font-semibold">
              {r.author}
              {r.verified && (
                <span className="flex items-center gap-1 text-xs font-medium text-success">
                  <BadgeCheck className="size-3.5" aria-hidden="true" />
                  Купив у нас
                </span>
              )}
            </p>
            <time dateTime={r.date} className="text-xs text-muted-foreground">
              {dateFmt.format(new Date(r.date))}
            </time>
          </div>
        </div>
        <Stars value={r.rating} />
      </header>
      <p className="leading-relaxed text-pretty text-foreground/85">{r.text}</p>
      {note && <p className="rounded-lg bg-secondary px-3 py-2 text-sm">{note}</p>}
    </article>
  );
}

function ReviewForm({ onSubmit }: { onSubmit: (r: Review) => void }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [error, setError] = useState("");

  return (
    <form
      className="flex flex-col gap-3 rounded-xl border border-border p-5"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const author = String(data.get("author") ?? "").trim();
        const text = String(data.get("text") ?? "").trim();
        if (!rating) return setError("Оберіть оцінку від 1 до 5 зірок.");
        if (author.length < 2 || text.length < 10) return setError("Вкажіть ім’я та напишіть щонайменше 10 символів.");
        onSubmit({ id: `new-${Date.now()}`, author, text, rating, date: new Date().toISOString().slice(0, 10), verified: false });
        form.reset();
        setRating(0);
        setError("");
      }}
    >
      <h3 className="text-lg font-semibold">Залишити відгук</h3>
      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">Ваша оцінка</legend>
        <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((s) => (
            <label key={s} className="cursor-pointer rounded has-focus-visible:ring-2 has-focus-visible:ring-ring" onMouseEnter={() => setHover(s)}>
              <input type="radio" name="rating" value={s} checked={rating === s} onChange={() => setRating(s)} className="sr-only" />
              <span className="sr-only">{s} з 5</span>
              <Star aria-hidden="true" className={`size-7 transition-colors ${(hover || rating) >= s ? "fill-star text-star" : "fill-muted text-border"}`} />
            </label>
          ))}
        </div>
      </fieldset>
      <label className="field">
        Ім’я
        <input name="author" required maxLength={60} autoComplete="given-name" className="input" />
      </label>
      <label className="field">
        Відгук
        <textarea name="text" required minLength={10} maxLength={1500} rows={4} className="input py-2.5" />
      </label>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <button type="submit" className="btn-primary">
        Надіслати відгук
      </button>
    </form>
  );
}
