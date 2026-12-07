export type Stock = "in" | "low" | "out";

export type Variant = {
  id: string;
  label: string;
  price: number;
  oldPrice?: number;
  stock: Stock;
  swatch?: string;
};

export type Review = {
  id: string;
  author: string;
  date: string;
  rating: number;
  text: string;
  verified: boolean;
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string;
};

export type Brand = { slug: string; name: string; country: string; description: string };

export type Product = {
  id: number;
  slug: string;
  sku: string;
  name: string;
  category: string;
  brand: string;
  form: string;
  images: string[];
  variantGroup: string;
  variants: Variant[];
  hit: boolean;
  isNew: boolean;
  reviews: Review[];
  rating: number;
};

export const categories: Category[] = [
  {
    slug: "liky",
    name: "Лікарські засоби",
    short: "Ліки",
    description:
      "Безрецептурні лікарські засоби для домашньої аптечки: знеболювальні, засоби від застуди, для травлення та першої допомоги.",
    image: "/images/c0.webp",
  },
  {
    slug: "vitaminy-ta-bady",
    name: "Вітаміни та БАДи",
    short: "Вітаміни",
    description:
      "Вітаміни, мінерали та харчові добавки для щоденної підтримки організму в зручних формах і фасовках.",
    image: "/images/c1.webp",
  },
  {
    slug: "medtekhnika",
    name: "Медична техніка",
    short: "Медтехніка",
    description:
      "Тонометри, термометри, небулайзери, глюкометри та інші прилади для контролю здоров’я вдома.",
    image: "/images/c2.webp",
  },
  {
    slug: "kosmetyka-i-hihiiena",
    name: "Косметика і гігієна",
    short: "Косметика",
    description:
      "Аптечна косметика для обличчя і тіла, сонцезахисні засоби та товари для гігієни порожнини рота.",
    image: "/images/c3.webp",
  },
  {
    slug: "mama-i-maliuk",
    name: "Мама і малюк",
    short: "Мама і малюк",
    description:
      "Делікатний догляд для немовлят, дитячі вітаміни та прилади, якими зручно користуватися з першого дня.",
    image: "/images/p-baby.png",
  },
  {
    slug: "dieta-i-fitnes",
    name: "Дієта і фітнес",
    short: "Фітнес",
    description:
      "Протеїн, креатин, електроліти та клітковина для активного способу життя і збалансованого харчування.",
    image: "/images/p-powder.png",
  },
];

export const brands: Brand[] = [
  { slug: "nordpharm", name: "NordPharm", country: "Польща", description: "Європейський виробник базових безрецептурних препаратів і мінеральних комплексів." },
  { slug: "medivia", name: "Medivia", country: "Україна", description: "Український бренд засобів першої допомоги, антисептиків і витратних матеріалів для діагностики." },
  { slug: "herbalika", name: "Herbalika", country: "Україна", description: "Рослинні сиропи, пастилки та клітковина на основі стандартизованих екстрактів." },
  { slug: "aqua-derm", name: "Aqua Derm", country: "Франція", description: "Аптечна дерматокосметика для чутливої та сухої шкіри без зайвих ароматизаторів." },
  { slug: "vitalis-lab", name: "Vitalis Lab", country: "Німеччина", description: "Вітаміни, пробіотики та омега-кислоти з прозорим складом і точним дозуванням." },
  { slug: "omnis-health", name: "Omnis Health", country: "Нідерланди", description: "Комплексні вітаміни для дорослих і людей з активним способом життя." },
  { slug: "caretech", name: "CareTech", country: "Японія", description: "Прилади для домашньої діагностики: тонометри, термометри, небулайзери, пульсоксиметри." },
  { slug: "babymild", name: "BabyMild", country: "Італія", description: "Гіпоалергенні засоби догляду для немовлят і маленьких дітей." },
  { slug: "dentacare", name: "Dentacare", country: "Швейцарія", description: "Засоби для щоденної гігієни порожнини рота для дорослих і дітей." },
  { slug: "fitora", name: "Fitora", country: "Україна", description: "Спортивне харчування та добавки для відновлення й підтримки активності." },
];

type Seed = [
  slug: string,
  name: string,
  category: string,
  brand: string,
  form: string,
  image: string,
  group: string,
  variants: [label: string, price: number, oldPrice?: number, stock?: Stock, swatch?: string][],
  flags?: string,
];

const seeds: Seed[] = [
  ["paratsetamol-500-mh", "Парацетамол 500 мг, таблетки", "liky", "nordpharm", "Таблетки", "c0", "Фасовка", [["10 шт", 38], ["20 шт", 62, 70]], "hit"],
  ["ibuprofen-200-mh", "Ібупрофен 200 мг, таблетки вкриті оболонкою", "liky", "medivia", "Таблетки", "p-box", "Фасовка", [["20 шт", 89, 99], ["50 шт", 189]], "hit"],
  ["syrop-vid-kashliu-plushch", "Сироп від кашлю з екстрактом плюща", "liky", "herbalika", "Сироп", "p-syrup", "Об’єм", [["100 мл", 165], ["200 мл", 249]], "new"],
  ["sprei-nazalnyi-morska-voda", "Спрей назальний з морською водою", "liky", "aqua-derm", "Спрей", "p-spray", "Об’єм", [["20 мл", 112], ["30 мл", 148], ["50 мл", 199, undefined, "low"]], "hit"],
  ["ochni-krapli-zvolozhuvalni", "Очні краплі зволожувальні", "liky", "medivia", "Краплі", "p-spray", "Об’єм", [["10 мл", 189]], "new"],
  ["maz-zihrivalna-dlia-miaziv", "Мазь зігрівальна для м’язів і суглобів", "liky", "nordpharm", "Мазь", "p-box", "Фасовка", [["40 г", 135], ["80 г", 219, 249]]],
  ["vuhillia-aktyvovane", "Вугілля активоване, таблетки", "liky", "nordpharm", "Таблетки", "c0", "Фасовка", [["10 шт", 18], ["30 шт", 46], ["50 шт", 69]]],
  ["probiotyk-dlia-kyshechnyka", "Пробіотик для мікрофлори кишечника", "liky", "vitalis-lab", "Капсули", "p-capsules", "Фасовка", [["10 капсул", 210], ["30 капсул", 520, 590]], "hit"],
  ["antyseptychnyi-rozchyn", "Антисептичний розчин для обробки ран", "liky", "medivia", "Розчин", "p-spray", "Об’єм", [["50 мл", 59], ["100 мл", 94]]],
  ["pastylky-dlia-horla-med-lymon", "Пастилки для горла з медом і лимоном", "liky", "herbalika", "Пастилки", "p-capsules", "Фасовка", [["16 шт", 129], ["24 шт", 175]], "new"],
  ["vitamin-d3-2000-mo", "Вітамін D3 2000 МО, капсули", "vitaminy-ta-bady", "vitalis-lab", "Капсули", "c1", "Фасовка", [["60 капсул", 245], ["120 капсул", 420, 470]], "hit"],
  ["omeha-3-1000-mh", "Омега-3 1000 мг, риб’ячий жир", "vitaminy-ta-bady", "vitalis-lab", "Капсули", "c1", "Фасовка", [["30 капсул", 320], ["90 капсул", 780]], "hit"],
  ["mahnii-b6-kompleks", "Магній B6 комплекс, таблетки", "vitaminy-ta-bady", "nordpharm", "Таблетки", "p-capsules", "Фасовка", [["30 таблеток", 189], ["60 таблеток", 335]], "hit"],
  ["vitamin-c-1000-shypuchi", "Вітамін C 1000 мг, шипучі таблетки", "vitaminy-ta-bady", "omnis-health", "Шипучі таблетки", "p-box", "Смак", [["Апельсин", 145], ["Лимон", 145], ["Малина", 155, undefined, "out"]], "new"],
  ["multyvitaminy-dlia-doroslykh", "Мультивітаміни для дорослих", "vitaminy-ta-bady", "omnis-health", "Таблетки", "c1", "Фасовка", [["30 таблеток", 395], ["90 таблеток", 990, 1120]]],
  ["zalizo-khelat-vitamin-c", "Залізо хелат з вітаміном C", "vitaminy-ta-bady", "vitalis-lab", "Капсули", "p-capsules", "Фасовка", [["60 капсул", 289]]],
  ["tsynk-25-mh", "Цинк 25 мг, таблетки", "vitaminy-ta-bady", "nordpharm", "Таблетки", "p-capsules", "Фасовка", [["60 таблеток", 175]], "new"],
  ["kolahen-morskyi-hialuron", "Колаген морський з гіалуроновою кислотою", "vitaminy-ta-bady", "fitora", "Порошок", "p-powder", "Смак", [["Без смаку", 690], ["Ягоди", 720]], "hit"],
  ["vitaminy-hrupy-b", "Вітаміни групи B, комплекс", "vitaminy-ta-bady", "omnis-health", "Капсули", "c1", "Фасовка", [["60 капсул", 265, 299]]],
  ["melatonin-3-mh", "Мелатонін 3 мг, таблетки", "vitaminy-ta-bady", "vitalis-lab", "Таблетки", "p-box", "Фасовка", [["30 таблеток", 159], ["60 таблеток", 269]]],
  ["tonometr-avtomatychnyi-na-pleche", "Тонометр автоматичний на плече", "medtekhnika", "caretech", "Прилад", "c2", "Комплектація", [["Стандарт", 1250], ["З адаптером живлення", 1480], ["З манжетою L (32–42 см)", 1560, undefined, "low"]], "hit"],
  ["tonometr-zapiastkovyi", "Тонометр зап’ястковий компактний", "medtekhnika", "caretech", "Прилад", "c2", "Комплектація", [["Стандарт", 990, 1150]]],
  ["termometr-tsyfrovyi-hnuchkyi", "Термометр цифровий з гнучким наконечником", "medtekhnika", "caretech", "Прилад", "p-thermometer", "Колір", [["Білий", 189, undefined, "in", "#f4f6f5"], ["Блакитний", 199, undefined, "in", "#9fc7e3"], ["Рожевий", 199, undefined, "out", "#efb7c4"]], "hit"],
  ["termometr-bezkontaktnyi", "Термометр безконтактний інфрачервоний", "medtekhnika", "caretech", "Прилад", "p-thermometer", "Комплектація", [["Стандарт", 1190]], "new"],
  ["nebulaizer-kompresornyi", "Небулайзер компресорний", "medtekhnika", "caretech", "Прилад", "p-nebulizer", "Комплектація", [["Стандарт", 1890], ["З дитячою маскою", 2040]], "hit"],
  ["nebulaizer-membrannyi", "Небулайзер мембранний портативний", "medtekhnika", "caretech", "Прилад", "p-nebulizer", "Комплектація", [["Стандарт", 2350, 2690]], "new"],
  ["hliukometr-z-test-smuzhkamy", "Глюкометр з набором тест-смужок", "medtekhnika", "medivia", "Прилад", "p-glucometer", "Комплектація", [["Стартовий набір", 690], ["Набір + 50 смужок", 1050]]],
  ["test-smuzhky-dlia-hliukometra", "Тест-смужки для глюкометра", "medtekhnika", "medivia", "Витратні матеріали", "p-glucometer", "Фасовка", [["50 шт", 520], ["100 шт", 960, 1040]]],
  ["pulsoksymetr-na-palets", "Пульсоксиметр на палець", "medtekhnika", "caretech", "Прилад", "p-glucometer", "Комплектація", [["Стандарт", 590]], "hit"],
  ["plastyr-medychnyi-nabir", "Пластир медичний, набір", "medtekhnika", "medivia", "Витратні матеріали", "p-box", "Фасовка", [["20 шт", 69], ["40 шт", 119]]],
  ["krem-zvolozhuvalnyi-dlia-sukhoi-shkiry", "Крем зволожувальний для сухої шкіри", "kosmetyka-i-hihiiena", "aqua-derm", "Крем", "c3", "Об’єм", [["50 мл", 245], ["100 мл", 395]], "hit"],
  ["krem-dlia-ruk-vidnovliuvalnyi", "Крем для рук відновлювальний", "kosmetyka-i-hihiiena", "aqua-derm", "Крем", "c3", "Об’єм", [["75 мл", 139]], "new"],
  ["soncezakhysnyi-fliuid-spf-50", "Сонцезахисний флюїд SPF 50", "kosmetyka-i-hihiiena", "aqua-derm", "Флюїд", "c3", "Об’єм", [["30 мл", 459], ["50 мл", 649, 720]]],
  ["zubna-pasta-dlia-chutlyvykh-zubiv", "Зубна паста для чутливих зубів", "kosmetyka-i-hihiiena", "dentacare", "Паста", "p-hygiene", "Фасовка", [["75 мл", 115], ["2 × 75 мл", 199]], "hit"],
  ["opoliskuvach-dlia-porozhnyny-rota", "Ополіскувач для порожнини рота", "kosmetyka-i-hihiiena", "dentacare", "Рідина", "p-hygiene", "Об’єм", [["250 мл", 135], ["500 мл", 219]]],
  ["hel-dlia-vmyvannia-miakyi", "Гель для вмивання м’який", "kosmetyka-i-hihiiena", "aqua-derm", "Гель", "c3", "Об’єм", [["150 мл", 289]], "new"],
  ["shampun-proty-lupy", "Шампунь проти лупи", "kosmetyka-i-hihiiena", "aqua-derm", "Шампунь", "p-hygiene", "Об’єм", [["200 мл", 315, 350]]],
  ["krem-pid-pidhuznyk-z-tsynkom", "Крем під підгузник з цинком", "mama-i-maliuk", "babymild", "Крем", "p-baby", "Об’єм", [["50 мл", 149], ["100 мл", 239]], "hit"],
  ["aspirator-nazalnyi-dytiachyi", "Аспіратор назальний дитячий", "mama-i-maliuk", "babymild", "Прилад", "p-baby", "Комплектація", [["Стандарт", 259], ["З запасними насадками", 329]]],
  ["vitamin-d3-krapli-dlia-ditei", "Вітамін D3 краплі для дітей", "mama-i-maliuk", "vitalis-lab", "Краплі", "p-syrup", "Об’єм", [["10 мл", 235]], "hit"],
  ["dytiacha-zubna-pasta-0-3", "Дитяча зубна паста 0–3 роки", "mama-i-maliuk", "dentacare", "Паста", "p-hygiene", "Смак", [["Банан", 95], ["Полуниця", 95]], "new"],
  ["oliia-dlia-masazhu-nemovliat", "Олія для масажу немовлят", "mama-i-maliuk", "babymild", "Олія", "p-baby", "Об’єм", [["100 мл", 179, 199]]],
  ["protein-syrovatkovyi", "Протеїн сироватковий", "dieta-i-fitnes", "fitora", "Порошок", "p-powder", "Смак", [["Ваніль", 1150], ["Шоколад", 1150], ["Без смаку", 1090, undefined, "low"]], "hit"],
  ["kreatyn-monohidrat", "Креатин моногідрат", "dieta-i-fitnes", "fitora", "Порошок", "p-powder", "Вага", [["300 г", 590], ["500 г", 890]], "new"],
  ["elektrolity-shypuchi", "Електроліти, шипучі таблетки", "dieta-i-fitnes", "fitora", "Шипучі таблетки", "p-box", "Смак", [["Лимон", 189], ["Ягоди", 189]]],
  ["klitkovyna-psylium", "Клітковина псиліум", "dieta-i-fitnes", "herbalika", "Порошок", "p-powder", "Вага", [["200 г", 275, 310]]],
  ["vitaminy-dlia-aktyvnykh", "Вітаміни для активного способу життя", "dieta-i-fitnes", "omnis-health", "Таблетки", "c1", "Фасовка", [["60 таблеток", 445]], "hit"],
];

const imagePools: Record<string, string[]> = {
  liky: ["p-box", "c0", "p-capsules", "p-syrup"],
  "vitaminy-ta-bady": ["p-capsules", "c1", "p-box", "p-powder"],
  medtekhnika: ["p-box", "c2", "p-thermometer", "p-glucometer"],
  "kosmetyka-i-hihiiena": ["c3", "p-hygiene", "p-box"],
  "mama-i-maliuk": ["p-baby", "c3", "p-hygiene"],
  "dieta-i-fitnes": ["p-powder", "c1", "p-box"],
};

const imagePath = (key: string) => (key.startsWith("c") ? `/images/${key}.webp` : `/images/${key}.png`);

const hash = (s: string) => {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return Math.abs(h);
};

const reviewers = ["Олена К.", "Андрій М.", "Ірина П.", "Сергій Л.", "Наталія Г.", "Максим Д.", "Оксана В.", "Тетяна Р.", "Василь Б.", "Юлія С.", "Дмитро Т.", "Марія Ш.", "Роман Ж.", "Катерина Ф."];
const reviewTexts: Record<number, string[]> = {
  5: [
    "Замовляю вже вдруге — все прийшло швидко, упаковка ціла, термін придатності великий. Дуже задоволена.",
    "Відправили в день замовлення, у відділенні Нової пошти забрав наступного дня. Товар повністю відповідає опису.",
    "Зручно, що можна одразу обрати потрібну фасовку. Ціна приємніша, ніж в аптеці біля дому.",
    "Менеджер передзвонив і уточнив деталі замовлення. Все чітко й ввічливо, рекомендую магазин.",
    "Користуюся близько місяця, результатом задоволена. Буду замовляти ще.",
  ],
  4: [
    "Товар хороший, але доставка зайняла на день довше, ніж я очікувала.",
    "Все відповідає опису. Хотілося б більше варіантів фасовки, а так — рекомендую.",
    "Якість влаштовує, упаковано надійно. Ставлю четвірку, бо коробка трохи пом’ята.",
  ],
  3: ["Нормально, але очікував трохи більшого. Можливо, просто не мій варіант."],
};

function makeReviews(slug: string): Review[] {
  const h = hash(slug);
  const count = h % 17 < 2 ? 0 : h % 17;
  const base = Date.UTC(2026, 10, 28);
  return Array.from({ length: count }, (_, i) => {
    const r = hash(slug + i);
    const rating = r % 10 < 7 ? 5 : r % 10 < 9 ? 4 : 3;
    const texts = reviewTexts[rating];
    return {
      id: `${slug}-${i}`,
      author: reviewers[r % reviewers.length],
      date: new Date(base - (i * 9 + (r % 7)) * 86400000).toISOString().slice(0, 10),
      rating,
      text: texts[r % texts.length],
      verified: r % 3 !== 0,
    };
  });
}

export const products: Product[] = seeds.map(([slug, name, category, brand, form, image, group, vars, flags = ""], i) => {
  const pool = imagePools[category].filter((k) => k !== image);
  const reviews = makeReviews(slug);
  return {
    id: i + 1,
    slug,
    sku: `AM-${String(10240 + i * 7)}`,
    name,
    category,
    brand,
    form,
    images: [image, ...pool.slice(0, 3)].map(imagePath),
    variantGroup: group,
    variants: vars.map(([label, price, oldPrice, stock = "in", swatch], j) => ({
      id: `${i + 1}-${j + 1}`,
      label,
      price,
      oldPrice,
      stock,
      swatch,
    })),
    hit: flags.includes("hit"),
    isNew: flags.includes("new"),
    reviews,
    rating: reviews.length ? Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10 : 0,
  };
});

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductById = (id: number) => products.find((p) => p.id === id);

export const minVariant = (p: Product) =>
  [...p.variants].sort((a, b) => a.price - b.price).find((v) => v.stock !== "out") ?? p.variants[0];
export const isOnSale = (p: Product) => p.variants.some((v) => v.oldPrice);
export const isAvailable = (p: Product) => p.variants.some((v) => v.stock !== "out");

export const hits = () => products.filter((p) => p.hit).slice(0, 8);
export const novelties = () => products.filter((p) => p.isNew).slice(0, 8);
export const sales = () => products.filter(isOnSale).slice(0, 8);
export const related = (p: Product) => products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);

export function describe(p: Product) {
  const cat = getCategory(p.category)!;
  const brand = getBrand(p.brand)!;
  const lower = p.name.charAt(0).toLowerCase() + p.name.slice(1);
  const byCategory: Record<string, { benefits: string[]; usage: string; extra: [string, string[]] }> = {
    liky: {
      benefits: ["Точне дозування в кожній одиниці", "Зручна форма для домашньої аптечки", "Кілька варіантів фасовки на вибір", "Виготовлено відповідно до стандартів GMP"],
      usage: "Застосовуйте відповідно до інструкції виробника, що вкладена в упаковку. Не перевищуйте рекомендовану дозу. Якщо симптоми не минають протягом кількох днів, зверніться до лікаря.",
      extra: ["Протипоказання", ["Підвищена чутливість до компонентів", "Вагітність і період годування — лише після консультації з лікарем", "Дитячий вік — згідно з інструкцією"]],
    },
    "vitaminy-ta-bady": {
      benefits: ["Добова доза в одній одиниці", "Форма, що добре засвоюється", "Без штучних барвників", "Курс на 1–3 місяці залежно від фасовки"],
      usage: "Приймайте під час їди, запиваючи достатньою кількістю води. Тривалість курсу визначайте разом з лікарем. Не є лікарським засобом.",
      extra: ["Кому підійде", ["Дорослим для щоденної підтримки організму", "У період підвищених навантажень", "При незбалансованому раціоні"]],
    },
    medtekhnika: {
      benefits: ["Простий запуск однією кнопкою", "Чіткий дисплей з великими символами", "Пам’ять останніх вимірювань", "Гарантія виробника"],
      usage: "Перед першим використанням ознайомтеся з інструкцією. Проводьте вимірювання в спокійному стані, в один і той самий час доби для порівнянних результатів.",
      extra: ["Комплектація", ["Прилад", "Інструкція українською мовою", "Гарантійний талон", "Футляр для зберігання (залежно від комплектації)"]],
    },
    "kosmetyka-i-hihiiena": {
      benefits: ["Підходить для чутливої шкіри", "Без різких ароматизаторів", "Дерматологічно протестовано", "Економна витрата"],
      usage: "Наносіть на чисту шкіру легкими масажними рухами до повного вбирання. Для щоденного використання вранці та ввечері.",
      extra: ["Особливості", ["pH, близький до природного рівня шкіри", "Не залишає липкості", "Не тестується на тваринах"]],
    },
    "mama-i-maliuk": {
      benefits: ["Гіпоалергенна формула", "Підходить з перших днів життя", "Без парабенів і барвників", "Зручна упаковка для подорожей"],
      usage: "Використовуйте відповідно до інструкції. Перед першим застосуванням рекомендуємо проконсультуватися з педіатром.",
      extra: ["Чому батьки обирають", ["Делікатна дія без подразнень", "Перевірений склад", "Зручно брати з собою"]],
    },
    "dieta-i-fitnes": {
      benefits: ["Чистий склад без зайвих добавок", "Легко розчиняється у воді", "Зручне дозування мірною ложкою", "Підходить для щоденного раціону"],
      usage: "Розчиніть одну порцію в 250–300 мл води або напою. Вживайте 1–2 рази на день, наприклад після тренування.",
      extra: ["Поживна цінність", ["Порція: відповідно до вказівок на упаковці", "Без доданого цукру", "Не містить ГМО"]],
    },
  };
  const t = byCategory[p.category];
  return {
    intro: `${p.name} від бренду ${brand.name} — продукт із категорії «${cat.name}», який зручно мати під рукою вдома. Ми зібрали всю важливу інформацію про ${lower}, щоб ви могли швидко обрати потрібний варіант.`,
    second: `Товар доступний у кількох варіантах (${p.variantGroup.toLowerCase()}: ${p.variants.map((v) => v.label).join(", ")}), тож ви можете обрати оптимальну кількість на курс або для всієї родини. Ціна змінюється залежно від обраного варіанту.`,
    benefits: t.benefits,
    usage: t.usage,
    extra: t.extra,
    storage: "Зберігайте в оригінальній упаковці при температурі від +15 до +25 °C у недоступному для дітей місці.",
  };
}

export function specs(p: Product): [string, string][] {
  const brand = getBrand(p.brand)!;
  return [
    ["Бренд", brand.name],
    ["Країна виробника", brand.country],
    ["Категорія", getCategory(p.category)!.name],
    ["Форма випуску", p.form],
    [p.variantGroup, p.variants.map((v) => v.label).join(", ")],
    ["Артикул", p.sku],
    ["Відпуск", "Без рецепта"],
    ["Термін придатності", "24 місяці"],
    ["Умови зберігання", "+15…+25 °C"],
  ];
}

export const allForms = (list: Product[]) => [...new Set(list.map((p) => p.form))].sort();
