import { Star } from "lucide-react";

export default function Stars({ value, size = "size-3.5" }: { value: number; size?: string }) {
  return (
    <span className="flex items-center gap-0.5" role="img" aria-label={`Рейтинг ${value.toFixed(1)} з 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`${size} ${value >= i - 0.25 ? "fill-accent text-accent" : "fill-border text-border"}`}
        />
      ))}
    </span>
  );
}
