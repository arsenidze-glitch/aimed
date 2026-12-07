"use client";
import { useState } from "react";
import { Trash2, Check } from "lucide-react";
import { products, photo, money, type Item } from "@/lib/catalog";
export default function Checkout({
  cart,
  update,
  clear,
}: {
  cart: Item[];
  update: (i: number, q: number) => void;
  clear: () => void;
}) {
  const [done, D] = useState(false),
    [delivery, S] = useState("В отделение");
  const total = cart.reduce(
    (n, x) => n + products[x.id].prices[x.variant] * x.qty,
    0,
  );
  return (
    <section className="inner">
      <small>
        <a href="#home">Главная</a> / Корзина
      </small>
      <h1>{done ? "Оформление завершено" : "Корзина и оформление"}</h1>
      {done ? (
        <div className="panel">
          <Check />
          <h3>Демонстрационный заказ оформлен</h3>
          <p>Заказ не отправлен в аптеку. Оплата не списана.</p>
          <a className="btn" href="#catalog">
            Вернуться в каталог
          </a>
        </div>
      ) : !cart.length ? (
        <div className="panel">
          <h3>В корзине пока пусто</h3>
          <p>Выберите товары в каталоге, чтобы оформить заказ.</p>
          <a className="btn" href="#catalog">
            В каталог
          </a>
        </div>
      ) : (
        <div className="checkout">
          <div className="panel">
            <h2>Ваши товары</h2>
            {cart.map((x, i) => {
              const p = products[x.id];
              return (
                <div className="cartline" key={x.id + "-" + x.variant}>
                  <img src={photo(p.cat)} alt="" />
                  <div>
                    <b>{p.name}</b>
                    <small>{p.packs[x.variant]}</small>
                    <div className="qty">
                      <button
                        aria-label="Уменьшить"
                        disabled={x.qty === 1}
                        onClick={() => update(i, x.qty - 1)}
                      >
                        −
                      </button>
                      {x.qty}
                      <button
                        aria-label="Увеличить"
                        onClick={() => update(i, x.qty + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <b>{money(p.prices[x.variant] * x.qty)}</b>
                  <button
                    aria-label={"Удалить " + p.name}
                    onClick={() => update(i, 0)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              );
            })}
            <div className="row">
              <h3>Итого за товары</h3>
              <b>{money(total)}</b>
            </div>
          </div>
          <form
            className="panel fields"
            onSubmit={(e) => {
              e.preventDefault();
              D(true);
              clear();
            }}
          >
            <h2>Оформление</h2>
            <p>
              Демо: используйте вымышленные данные. Данные не отправляются,
              оплата не производится.
            </p>
            <label>
              Имя получателя
              <input required maxLength={80} placeholder="Имя и фамилия" />
            </label>
            <label>
              Телефон
              <input
                required
                type="tel"
                pattern="[+0-9 ()\-]{9,20}"
                placeholder="+380"
              />
            </label>
            <label>
              Доставка
              <select value={delivery} onChange={(e) => S(e.target.value)}>
                <option>В отделение</option>
                <option>Курьером</option>
              </select>
            </label>
            <label>
              Город
              <input required />
            </label>
            <label>
              {delivery === "В отделение"
                ? "Номер отделения"
                : "Адрес доставки"}
              <input required />
            </label>
            <p>Способ оплаты: при получении. Доставка по тарифу перевозчика.</p>
            <button className="btn gold">Завершить демозаказ</button>
          </form>
        </div>
      )}
    </section>
  );
}
