"use client";
import { useSyncExternalStore } from "react";

export type CartLine = { productId: number; variantId: string; qty: number };
type State = { lines: CartLine[]; lastAdded: CartLine | null };

const KEY = "aimed-cart";
const MAX_QTY = 99;
let state: State = { lines: [], lastAdded: null };
let loaded = false;
const listeners = new Set<() => void>();
const EMPTY: State = { lines: [], lastAdded: null };

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (Array.isArray(raw)) {
      state = {
        ...state,
        lines: raw.filter(
          (l): l is CartLine =>
            typeof l?.productId === "number" && typeof l?.variantId === "string" && Number.isInteger(l?.qty) && l.qty > 0,
        ),
      };
    }
  } catch {}
}

function set(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state.lines));
  } catch {}
  listeners.forEach((l) => l());
}

export const cart = {
  add(productId: number, variantId: string, qty = 1) {
    load();
    const exists = state.lines.find((l) => l.productId === productId && l.variantId === variantId);
    const lines = exists
      ? state.lines.map((l) => (l === exists ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
      : [...state.lines, { productId, variantId, qty: Math.min(MAX_QTY, qty) }];
    set({ lines, lastAdded: { productId, variantId, qty } });
  },
  setQty(variantId: string, qty: number) {
    load();
    set({
      ...state,
      lines: state.lines.map((l) => (l.variantId === variantId ? { ...l, qty: Math.max(1, Math.min(MAX_QTY, qty)) } : l)),
    });
  },
  remove(variantId: string) {
    load();
    set({ ...state, lines: state.lines.filter((l) => l.variantId !== variantId) });
  },
  clear() {
    set({ lines: [], lastAdded: null });
  },
  dismiss() {
    set({ ...state, lastAdded: null });
  },
};

const subscribe = (fn: () => void) => {
  load();
  listeners.add(fn);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      fn();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
};

export function useCart() {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return state;
    },
    () => EMPTY,
  );
}

export function flyToCart(source: HTMLImageElement | null | undefined) {
  const target = [...document.querySelectorAll<HTMLElement>("[data-cart-target]")].find((el) => el.offsetParent);
  if (!source || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve();
  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const size = Math.min(from.width, from.height, 220);
  const clone = document.createElement("img");
  clone.src = source.currentSrc || source.src;
  clone.alt = "";
  clone.setAttribute("aria-hidden", "true");
  Object.assign(clone.style, {
    position: "fixed",
    left: `${from.left + (from.width - size) / 2}px`,
    top: `${from.top + (from.height - size) / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    objectFit: "cover",
    borderRadius: "16px",
    zIndex: "100",
    pointerEvents: "none",
    boxShadow: "0 18px 40px rgb(16 62 64 / 0.25)",
  });
  document.body.appendChild(clone);
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  const anim = clone.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1, borderRadius: "16px" },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 60}px) scale(0.5)`, opacity: 0.95, offset: 0.6 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.08)`, opacity: 0.4, borderRadius: "50%" },
    ],
    { duration: 750, easing: "cubic-bezier(.55,.05,.35,1)" },
  );
  return anim.finished.then(() => {
    clone.remove();
    target.animate([{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }], { duration: 320 });
  });
}
