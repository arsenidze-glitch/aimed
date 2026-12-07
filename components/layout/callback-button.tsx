"use client";
import { useRef, useState } from "react";
import { PhoneCall, X } from "lucide-react";

export default function CallbackButton({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  return (
    <>
      <button type="button" onClick={() => { setSent(false); setError(""); ref.current?.showModal(); }} className={`btn-accent min-h-9 px-4 text-sm ${className}`}>
        <PhoneCall className="size-4" aria-hidden="true" />
        Зворотний дзвінок
      </button>
      <dialog ref={ref} aria-labelledby="cb-title" className="m-auto w-[min(92vw,400px)] rounded-lg p-0 text-foreground shadow-2xl">
        <div className="flex items-center justify-between bg-primary px-5 py-3.5 text-primary-foreground">
          <h2 id="cb-title" className="font-bold">Зворотний дзвінок</h2>
          <button type="button" onClick={() => ref.current?.close()} className="-m-1 rounded p-1" aria-label="Закрити">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        {sent ? (
          <p role="status" className="p-5">Дякуємо! Фармацевт передзвонить вам протягом 15 хвилин у робочий час.</p>
        ) : (
          <form
            className="flex flex-col gap-4 p-5"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              const phone = String(new FormData(e.currentTarget).get("phone") ?? "");
              if (phone.replace(/\D/g, "").length < 12) return setError("Номер у форматі +380 XX XXX XX XX");
              setSent(true);
            }}
          >
            <p className="text-sm text-muted-foreground">Залиште номер — підкажемо з вибором і допоможемо оформити замовлення.</p>
            <div className="field">
              <label htmlFor="cb-phone">Телефон</label>
              <input id="cb-phone" name="phone" type="tel" autoComplete="tel" placeholder="+380" aria-invalid={!!error} aria-describedby={error ? "cb-err" : undefined} className="input" />
              {error && <p id="cb-err" className="text-xs font-normal text-destructive">{error}</p>}
            </div>
            <button type="submit" className="btn-accent min-h-11">Передзвоніть мені</button>
          </form>
        )}
      </dialog>
    </>
  );
}
