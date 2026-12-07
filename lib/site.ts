export const SITE = {
  name: "AiMed",
  legalName: "Інтернет-аптека AiMed",
  url: "https://aimed.com.ua",
  locale: "uk_UA",
  email: "info@aimed.com.ua",
  phone: "(XXX) XXX-XX-XX",
  phoneHref: "tel:+380000000000",
  telegram: "https://t.me/aimed_shop",
  viber: "viber://chat?number=%2B380000000000",
  hours: "Пн–Пт 09:00–19:00, Сб 10:00–16:00",
  description:
    "Інтернет-аптека AiMed: ліки, вітаміни, медична техніка, косметика та товари для мами й малюка. Замовлення онлайн, доставка Новою поштою по всій Україні.",
  /**
   * Каталог, ціни, рейтинги та відгуки зараз демонстраційні.
   * Поки true, комерційні поля (Offer, AggregateRating, Review) не потрапляють
   * у JSON-LD, а сторінки отримують noindex. Після підключення реальних даних — false.
   */
  demoData: true,
};

export const footerMenu: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Покупцям",
    links: [
      { label: "Оплата і доставка", href: "/oplata-i-dostavka" },
      { label: "Обмін та повернення", href: "/obmin-ta-povernennya" },
      { label: "Особистий кабінет", href: "/vkhid" },
      { label: "Кошик", href: "/koshyk" },
    ],
  },
  {
    title: "Магазин",
    links: [
      { label: "Про магазин", href: "/pro-mahazyn" },
      { label: "Контакти", href: "/kontakty" },
      { label: "Бренди", href: "/brendy" },
      { label: "Політика конфіденційності", href: "/polityka-konfidentsiinosti" },
    ],
  },
];

export const absoluteUrl = (path = "/") => new URL(path, SITE.url).toString();
