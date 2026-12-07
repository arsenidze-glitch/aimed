"use client";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Truck,
  Headset,
  Cross,
} from "lucide-react";
import { categories, catUrl, photo } from "@/lib/catalog";
const slides = [
  [
    "Здоровье начинается",
    "с заботы.",
    "Лекарства, витамины и товары для здоровья —",
    "всё необходимое в одной онлайн-аптеке.",
    "Перейти в каталог",
    "#catalog",
  ],
  [
    "Домашняя",
    "медтехника.",
    "Приборы для домашней аптечки.",
    "Сравните характеристики и комплектации.",
    "Смотреть приборы",
    catUrl(2),
  ],
  [
    "Ежедневный",
    "уход.",
    "Средства для бережного ухода за кожей.",
    "Выберите подходящий формат и объём.",
    "Выбрать уход",
    catUrl(3),
  ],
];
export default function HomeView() {
  const [s, set] = useState(0);
  const t = slides[s];
  return (
    <>
      <section className={"hero slide" + s} aria-label="Подборки AiMed">
        <div
          className="hero-photo"
          style={
            s
              ? { backgroundImage: `url(${photo(s === 1 ? 2 : 3)})` }
              : undefined
          }
        />
        <div className="hero-copy">
          <span className="eyebrow pill">
            <i /> ОНЛАЙН-АПТЕКА AIMED
          </span>
          <h1>
            {t[0]}
            <br />
            {t[1]}
          </h1>
          <p>
            {t[2]}
            <br />
            {t[3]}
          </p>
          <a className="btn gold" href={t[5]}>
            {t[4]} <ArrowRight size={18} />
          </a>
        </div>
        <div className="slide-nav">
          <button
            aria-label="Предыдущая подборка"
            onClick={() => set((s + 2) % 3)}
          >
            <ChevronLeft />
          </button>
          <span>
            0{s + 1} <small>/ 03</small>
          </span>
          <button
            aria-label="Следующая подборка"
            onClick={() => set((s + 1) % 3)}
          >
            <ChevronRight />
          </button>
        </div>
      </section>
      <div className="benefits">
        {[
          [ShieldCheck, "Проверенное качество", "Сертифицированные товары"],
          [Truck, "Доставка по Украине", "В отделение или курьером"],
          [Headset, "Поддержка клиентов", "Поможем с вашим заказом"],
        ].map(([Icon, title, sub]) => {
          const I = Icon as typeof Truck;
          return (
            <div className="benefit" key={String(title)}>
              <I />
              <div>
                <b>{String(title)}</b>
                <small>{String(sub)}</small>
              </div>
            </div>
          );
        })}
      </div>
      <section className="category-section">
        <div className="eyebrow">
          <Cross size={13} /> КАТАЛОГ АПТЕКИ
        </div>
        <div className="section-heading">
          <h2>Популярные категории</h2>
          <a href="#catalog">
            Все категории <ArrowRight size={17} />
          </a>
        </div>
        <div className="category-grid">
          {categories.map((n, i) => (
            <a key={n} href={catUrl(i)} className="category">
              <img src={photo(i)} alt="" />
              <div>
                <h3>{n}</h3>
                <ArrowUpRight size={21} />
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
