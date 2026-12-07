"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

/** Застосовує чекбокси й сортування одразу; поля ціни — після введення. Без JS працює кнопка «Застосувати». */
export default function AutoSubmit() {
  const ref = useRef<HTMLSpanElement>(null);
  const router = useRouter();
  useEffect(() => {
    const form = ref.current?.closest("form");
    if (!form) return;
    let t: ReturnType<typeof setTimeout>;
    const go = () => {
      const q = new URLSearchParams();
      new FormData(form).forEach((v, k) => {
        const s = String(v).trim();
        if (s && !(k === "sort" && s === "popular")) q.append(k, s);
      });
      const s = q.toString();
      router.push(form.getAttribute("action")! + (s ? `?${s}` : ""), { scroll: false });
    };
    const onChange = (e: Event) => {
      clearTimeout(t);
      t = setTimeout(go, (e.target as HTMLInputElement).type === "number" ? 600 : 0);
    };
    const onSubmit = (e: Event) => {
      e.preventDefault();
      go();
    };
    form.addEventListener("change", onChange);
    form.addEventListener("submit", onSubmit);
    return () => {
      clearTimeout(t);
      form.removeEventListener("change", onChange);
      form.removeEventListener("submit", onSubmit);
    };
  }, [router]);
  return <span ref={ref} hidden />;
}
