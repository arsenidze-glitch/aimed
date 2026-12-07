"use client";
import { useState, useSyncExternalStore, useEffect } from "react";
import {
  Grid2X2,
  Search,
  Heart,
  ShoppingBag,
  ChevronRight,
  MapPin,
  Truck,
  Mail,
  Plus,
  ArrowRight,
} from "lucide-react";
import HomeView from "./home";
import { Catalog, Product, Cards } from "./catalog-views";
import Checkout from "./checkout";
import { categories, catUrl, type Item } from "@/lib/catalog";
const subscribe = (fn: () => void) => {
  window.addEventListener("hashchange", fn);
  return () => window.removeEventListener("hashchange", fn);
};
const snapshot = () => window.location.hash.slice(1) || "home";
const info: Record<string, [string, string]> = {
  about: [
    "Об аптеке",
    "AiMed — онлайн-аптека с каталогом лекарств, медицинской техники и средств для ежедневного ухода. Это отдельная демонстрационная версия нового дизайна.",
  ],
  delivery: [
    "Доставка и оплата",
    "В демоверсии можно выбрать доставку в отделение или курьером и оплату при получении. Действующие условия и стоимость доставки уточняйте в аптеке до заказа.",
  ],
  contacts: [
    "Контакты",
    "По вопросам действующего магазина: info@aimed.com.ua. Пн–Пт: 09:00–19:00.",
  ],
};
function Logo() {
  return (
    <a className="logo" href="#home" aria-label="AiMed — на главную">
      <span className="mark" aria-hidden="true" />
      AiMed<span className="logo-dot">.</span>
    </a>
  );
}
export default function Store() {
  const route = useSyncExternalStore(subscribe, snapshot, () => "home");
  const [kind, ...parts] = route.split("/");
  let arg = "";
  try {
    arg = decodeURIComponent(parts.join("/"));
  } catch {}
  const [query, Q] = useState(""),
    [cart, C] = useState<Item[]>([]),
    [likes, L] = useState<number[]>([]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);
  const toggle = (id: number) =>
    L((a) => (a.includes(id) ? a.filter((i) => i !== id) : [...a, id]));
  const add = (id: number, variant: number) =>
    C((a) =>
      a.some((x) => x.id === id && x.variant === variant)
        ? a.map((x) =>
            x.id === id && x.variant === variant ? { ...x, qty: x.qty + 1 } : x,
          )
        : [...a, { id, variant, qty: 1 }],
    );
  return (
    <>
      <header>
        <div className="utility">
          <div className="wrap row">
            <span>
              <MapPin size={14} /> Украина
            </span>
            <nav>
              <a href="#about">Об аптеке</a>
              <a href="#delivery">Доставка и оплата</a>
              <a href="#contacts">Контакты</a>
              <span className="lang">RU</span>
            </nav>
          </div>
        </div>
        <div className="wrap mainbar">
          <Logo />
          <a className="catalog-btn" href="#catalog">
            <Grid2X2 size={18} /> Каталог
          </a>
          <form
            className="search"
            onSubmit={(e) => {
              e.preventDefault();
              location.hash = query.trim()
                ? "search/" + encodeURIComponent(query.trim())
                : "catalog";
            }}
          >
            <Search size={19} />
            <input
              type="search"
              value={query}
              onChange={(e) => Q(e.target.value)}
              placeholder="Найти лекарство или товар"
              aria-label="Поиск товаров"
            />
            <button aria-label="Искать">
              <ArrowRight size={17} />
            </button>
          </form>
          <div className="tools">
            <a href="#favorites" aria-label={"Избранное: " + likes.length}>
              <Heart />
              {likes.length > 0 && <sup>{likes.length}</sup>}
            </a>
            <i />
            <a href="#cart" aria-label="Корзина">
              <ShoppingBag />
              <span>Корзина</span>
              <em>{cart.reduce((s, x) => s + x.qty, 0)}</em>
            </a>
          </div>
        </div>
        <div className="navline">
          <nav className="wrap navcats">
            {categories.map((n, i) => (
              <a key={n} href={catUrl(i)}>
                {n}
              </a>
            ))}
            <a href="#catalog">
              Все категории <ChevronRight size={14} />
            </a>
            <span>
              <i /> Аптека онлайн
            </span>
          </nav>
        </div>
      </header>
      <main className="wrap">
        {kind === "home" ? (
          <>
            <HomeView />
            <section className="more">
              <div className="eyebrow">
                <Plus size={14} /> ВЫБОР AIMED
              </div>
              <h2>Для домашней аптечки</h2>
              <Cards ids={[0, 1, 2, 3]} likes={likes} toggle={toggle} />
            </section>
          </>
        ) : kind === "product" ? (
          <Product
            key={arg}
            id={Number(arg)}
            add={add}
            likes={likes}
            toggle={toggle}
          />
        ) : kind === "cart" ? (
          <Checkout
            cart={cart}
            update={(i, q) =>
              C((a) =>
                a
                  .map((x, j) => (i === j ? { ...x, qty: q } : x))
                  .filter((x) => x.qty > 0),
              )
            }
            clear={() => C([])}
          />
        ) : info[kind] ? (
          <section className="inner info">
            <small>
              <a href="#home">Главная</a> / Информация
            </small>
            <h1>{info[kind][0]}</h1>
            <p>{info[kind][1]}</p>
            {kind === "contacts" && (
              <a className="btn" href="mailto:info@aimed.com.ua">
                <Mail size={18} /> Написать в аптеку
              </a>
            )}
          </section>
        ) : (
          <Catalog
            key={route}
            kind={kind}
            arg={arg}
            likes={likes}
            toggle={toggle}
          />
        )}
      </main>
      <footer>
        <div className="wrap row">
          <Logo />
          <small>
            Демонстрационная витрина · Не является публичной офертой
          </small>
          <a href="#contacts">Контакты</a>
        </div>
      </footer>
    </>
  );
}
