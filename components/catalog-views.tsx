"use client";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Heart,
  SlidersHorizontal,
  ShoppingBag,
} from "lucide-react";
import { categories, products, photo, money, catUrl } from "@/lib/catalog";
export type Likes = { likes: number[]; toggle: (id: number) => void };
export function Cards({ ids, likes, toggle }: { ids: number[] } & Likes) {
  return (
    <div className="cards">
      {ids.map((id) => {
        const p = products[id];
        return (
          <article key={id} className="product-card">
            <a href={"#product/" + id}>
              <img src={photo(p.cat)} alt={p.name} />
            </a>
            <button
              className="heart"
              aria-label={"Избранное: " + p.name}
              aria-pressed={likes.includes(id)}
              onClick={() => toggle(id)}
            >
              <Heart fill={likes.includes(id) ? "currentColor" : "none"} />
            </button>
            <div className="card-copy">
              <small>
                {p.form} · {p.spec}
              </small>
              <h3>
                <a href={"#product/" + id}>{p.name}</a>
              </h3>
              <div className="row">
                <b>от {money(p.prices[0])}</b>
                <a href={"#product/" + id} aria-label={"Выбрать " + p.name}>
                  <ArrowRight size={19} />
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function Catalog({
  arg,
  kind,
  ...likes
}: { arg: string; kind: string } & Likes) {
  const [limit, setLimit] = useState("");
  const [sort, setSort] = useState("");
  const [form, setForm] = useState("");
  const c = kind === "catalog" && arg !== "" ? Number(arg) : -1;
  const ids = products
    .map((_, i) => i)
    .filter((i) => {
      const p = products[i];
      return (
        (c < 0 || c === p.cat) &&
        (kind !== "search" ||
          (p.name + " " + categories[p.cat] + " " + p.spec)
            .toLowerCase()
            .includes(arg.toLowerCase())) &&
        (kind !== "favorites" || likes.likes.includes(i)) &&
        (!limit || p.prices[0] <= Number(limit)) &&
        (!form || form === p.form)
      );
    })
    .sort((a, b) =>
      sort === "asc"
        ? products[a].prices[0] - products[b].prices[0]
        : sort === "desc"
          ? products[b].prices[0] - products[a].prices[0]
          : a - b,
    );
  return (
    <section className="inner">
      <small>
        <a href="#home">Главная</a> / Каталог
      </small>
      <h1>
        {kind === "favorites"
          ? "Избранное"
          : kind === "search"
            ? `Поиск: ${arg}`
            : categories[c] || "Каталог аптеки"}
      </h1>
      <div className="chips">
        <a className={c < 0 ? "active" : ""} href="#catalog">
          Все товары
        </a>
        {categories.map((n, i) => (
          <a className={c === i ? "active" : ""} key={n} href={catUrl(i)}>
            {n}
          </a>
        ))}
      </div>
      <div className="filters">
        <b>
          <SlidersHorizontal size={18} /> Фильтры
        </b>
        <label>
          Цена до, ₴{" "}
          <input
            type="number"
            min="0"
            placeholder="Любая"
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
          />
        </label>
        <select
          aria-label="Форма выпуска"
          value={form}
          onChange={(e) => setForm(e.target.value)}
        >
          <option value="">Все формы</option>
          {["Таблетки", "Капсулы", "Крем", "Прибор"].map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
        <select
          aria-label="Сортировка"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">По умолчанию</option>
          <option value="asc">Сначала дешевле</option>
          <option value="desc">Сначала дороже</option>
        </select>
      </div>
      <p className="muted">Найдено товаров: {ids.length}</p>
      <Cards ids={ids} {...likes} />
      {!ids.length && (
        <p>
          Здесь пока нет товаров. <a href="#catalog">Открыть каталог →</a>
        </p>
      )}
    </section>
  );
}
export function Product({
  id,
  add,
  ...l
}: { id: number; add: (i: number, v: number) => void } & Likes) {
  const [v, set] = useState(0),
    [tab, T] = useState(0),
    [added, A] = useState(false);
  const p = products[id];
  if (!p) return <p>Товар не найден.</p>;
  return (
    <section className="inner">
      <small>
        <a href="#catalog">Каталог</a> /{" "}
        <a href={catUrl(p.cat)}>{categories[p.cat]}</a>
      </small>
      <div className="detail">
        <img className="detail-photo" src={photo(p.cat)} alt={p.name} />
        <div>
          <span className="eyebrow">AIMED / {categories[p.cat]}</span>
          <h1>{p.name}</h1>
          <p>
            {p.form} · {p.spec}
          </p>
          <h3>Вариант товара</h3>
          <div className="chips">
            {p.packs.map((n, i) => (
              <button
                key={n}
                className={i === v ? "active" : ""}
                onClick={() => {
                  set(i);
                  A(false);
                }}
              >
                {n}
              </button>
            ))}
          </div>
          <strong className="price">{money(p.prices[v])}</strong>
          <div className="actions">
            <button
              className="btn gold"
              onClick={() => {
                add(id, v);
                A(true);
              }}
            >
              {added ? <Check /> : <ShoppingBag />}
              {added ? "Добавить ещё" : "В корзину"}
            </button>
            <button
              className="round"
              aria-label="Избранное"
              aria-pressed={l.likes.includes(id)}
              onClick={() => l.toggle(id)}
            >
              <Heart fill={l.likes.includes(id) ? "currentColor" : "none"} />
            </button>
          </div>
          {added && (
            <a className="under" href="#cart">
              Перейти к оформлению →
            </a>
          )}
        </div>
      </div>
      <div className="tabs">
        {["Характеристики", "Отзывы"].map((x, i) => (
          <button
            className={tab === i ? "selected" : ""}
            key={x}
            onClick={() => T(i)}
          >
            {x}
          </button>
        ))}
      </div>
      {tab === 0 ? (
        <dl>
          {[
            ["Категория", categories[p.cat]],
            ["Форма", p.form],
            ["Особенности", p.spec],
            ["Упаковка", p.packs[v]],
          ].map(([k, val]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{val}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="review">
          <b>Отзыв о товаре · пример</b>
          <p>Удобно, что перед заказом можно выбрать нужную комплектацию.</p>
          <small>Демонстрационный отзыв, не оценка реального покупателя.</small>
        </div>
      )}
    </section>
  );
}
