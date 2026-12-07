"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export default function Gallery({ images, name, badge }: { images: string[]; name: string; badge?: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const go = (d: number) => setActive((i) => (i + d + images.length) % images.length);
  const alt = (i: number) => (i === 0 ? name : `${name} — фото ${i + 1}`);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative" data-fly-image>
        <button
          type="button"
          onClick={() => dialog.current?.showModal()}
          className="group relative block aspect-square w-full overflow-hidden rounded-xl border border-border bg-muted"
          aria-label="Відкрити збільшену галерею"
        >
          <Image
            src={images[active]}
            alt={alt(active)}
            fill
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-background/90 text-foreground shadow-sm">
            <Expand className="size-4" aria-hidden="true" />
          </span>
        </button>
        {badge}
      </div>

      <ul className="grid grid-cols-4 gap-2 md:gap-3" aria-label="Мініатюри фото">
        {images.map((src, i) => (
          <li key={src}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Показати фото ${i + 1}`}
              aria-current={i === active}
              className={`relative block aspect-square w-full overflow-hidden rounded-lg border-2 bg-muted transition-colors ${
                i === active ? "border-primary" : "border-transparent hover:border-border"
              }`}
            >
              <Image src={src} alt="" fill sizes="120px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`Галерея: ${name}`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto h-[min(92vh,900px)] w-[min(96vw,1100px)] max-w-none rounded-xl bg-background p-0 text-foreground backdrop:bg-foreground/80"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
            <p className="truncate text-sm font-semibold">{name}</p>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground tabular-nums">
                {active + 1} / {images.length}
              </span>
              <button type="button" onClick={() => dialog.current?.close()} className="rounded-lg p-2 hover:bg-muted" aria-label="Закрити галерею">
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="relative flex-1">
            <Image src={images[active]} alt={alt(active)} fill sizes="96vw" className="object-contain" />
            <button type="button" onClick={() => go(-1)} className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-background shadow-md hover:bg-muted" aria-label="Попереднє фото">
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-background shadow-md hover:bg-muted" aria-label="Наступне фото">
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </div>
          <div className="flex justify-center gap-2 border-t border-border p-3">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Фото ${i + 1}`}
                className={`relative size-14 overflow-hidden rounded-md border-2 ${i === active ? "border-primary" : "border-transparent opacity-70"}`}
              >
                <Image src={src} alt="" fill sizes="56px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </div>
  );
}
