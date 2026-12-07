export const categories = [
  "Лекарства",
  "Витамины и БАДы",
  "Медтехника",
  "Красота и уход",
];
export const products = [
  {
    name: "Парацетамол",
    cat: 0,
    form: "Таблетки",
    spec: "500 мг",
    packs: ["10 таблеток", "20 таблеток"],
    prices: [52, 89],
  },
  {
    name: "Омега-3",
    cat: 1,
    form: "Капсулы",
    spec: "1000 мг",
    packs: ["30 капсул", "60 капсул"],
    prices: [320, 540],
  },
  {
    name: "Тонометр автоматический",
    cat: 2,
    form: "Прибор",
    spec: "Плечевая манжета",
    packs: ["Стандарт", "С адаптером"],
    prices: [1250, 1480],
  },
  {
    name: "Увлажняющий крем",
    cat: 3,
    form: "Крем",
    spec: "Без отдушки",
    packs: ["50 мл", "100 мл"],
    prices: [245, 395],
  },
  {
    name: "Аскорбиновая кислота",
    cat: 0,
    form: "Таблетки",
    spec: "50 мг",
    packs: ["50 таблеток", "100 таблеток"],
    prices: [78, 124],
  },
  {
    name: "Витамин D3",
    cat: 1,
    form: "Капсулы",
    spec: "1000 МЕ",
    packs: ["30 капсул", "60 капсул"],
    prices: [175, 295],
  },
];
export type Item = { id: number; variant: number; qty: number };
export const photo = (i: number) => `/images/c${i}.webp`;
export const money = (n: number) => `${n.toLocaleString("ru-RU")} ₴`;
export const catUrl = (i: number) => `#catalog/${i}`;
