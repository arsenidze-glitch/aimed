import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, MessageCircle, BadgePercent, CreditCard } from "lucide-react";
import { brands, categories, hits, novelties, sales, products } from "@/lib/data";
import { SITE } from "@/lib/site";
import { graph, itemListLd, pageMetadata, webPageLd } from "@/lib/seo";
import ProductRail from "@/components/product/product-rail";
import JsonLd from "@/components/json-ld";

const title = "AiMed — інтернет-аптека з доставкою по Україні";
export const metadata = pageMetadata({ title, description: SITE.description, path: "/" });

const perks = [
  { icon: ShieldCheck, title: "Сертифіковані товари", text: "Напряму від дистриб’юторів" },
  { icon: Truck, title: "Нова пошта", text: "Відділення, поштомат, кур’єр" },
  { icon: CreditCard, title: "Оплата при отриманні", text: "Або карткою онлайн" },
  { icon: MessageCircle, title: "Консультація", text: "Telegram і Viber" },
];

export default function HomePage() {
  const hitList = hits();
  const saleCount = sales().length;
  return (
    <>
      <JsonLd data={graph(webPageLd(title, "/", SITE.description), itemListLd(hitList, "Хіти продажу"))} />

      <section aria-labelledby="hero-title" className="container-x grid gap-3 pt-4 md:pt-5 lg:grid-cols-[2fr_1fr]">
        <div className="relative grid overflow-hidden bg-primary text-primary-foreground md:min-h-[400px] md:grid-cols-[1.1fr_1fr]">
          <div className="relative z-10 flex flex-col items-start justify-center gap-4 p-6 md:p-10">
            <p className="rounded-sm bg-accent px-2 py-1 text-xs font-bold text-accent-foreground uppercase">Доставка по всій Україні</p>
            <h1 id="hero-title" className="text-3xl leading-tight font-bold text-balance md:text-5xl">
              Інтернет-аптека AiMed
            </h1>
            <p className="max-w-sm text-pretty text-primary-foreground/90 md:text-lg">
              Ліки, вітаміни та медтехніка з доставкою у відділення, поштомат або кур’єром.
            </p>
            <Link href="/katalog" className="btn-accent min-h-12 px-6 text-base">
              Перейти до каталогу <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="relative aspect-[4/3] md:aspect-auto">
            <Image
              src="/images/hero.webp"
              alt="Флакони та упаковка товарів AiMed на світлому подіумі з гілкою евкаліпта"
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-[70%_center]"
            />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <Link href="/katalog?sale=1" className="group flex flex-col justify-between gap-6 bg-accent p-6 text-accent-foreground">
            <BadgePercent className="size-9" aria-hidden="true" />
            <span className="flex flex-col gap-1">
              <span className="text-2xl font-bold">Акції тижня</span>
              <span className="flex items-center gap-1.5 text-sm font-medium">
                {saleCount} товарів зі знижкою <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </span>
          </Link>
          <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="group flex flex-col justify-between gap-6 border-2 border-primary bg-secondary p-6">
            <MessageCircle className="size-9 text-primary" aria-hidden="true" />
            <span className="flex flex-col gap-1">
              <span className="text-2xl font-bold">Запитайте фармацевта</span>
              <span className="flex items-center gap-1.5 text-sm font-medium text-link">
                Написати в Telegram <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </span>
          </a>
        </div>
      </section>

      <section aria-label="Переваги" className="container-x">
        <ul className="grid grid-cols-2 border-x border-b border-border lg:grid-cols-4">
          {perks.map(({ icon: I, title: t, text }) => (
            <li key={t} className="flex items-center gap-3 border-border p-4 not-last:border-r max-lg:odd:border-r max-lg:nth-[n+3]:border-t max-lg:even:border-r-0">
              <I className="size-7 shrink-0 text-primary" aria-hidden="true" />
              <span className="flex flex-col text-sm">
                <span className="font-bold">{t}</span>
                <span className="text-muted-foreground">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cats-title" className="container-x py-8 md:py-12">
        <div className="mb-6 flex items-end justify-between gap-4 border-b-2 border-primary pb-2">
          <h2 id="cats-title" className="text-2xl font-bold md:text-3xl">Категорії товарів</h2>
          <Link href="/katalog" className="flex items-center gap-1.5 text-sm font-medium text-link hover:underline">
            Весь каталог <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid grid-cols-3 gap-x-3 gap-y-6 md:grid-cols-6">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/katalog/${c.slug}`} className="group flex flex-col items-center gap-2.5 text-center">
                <span className="relative aspect-square w-full max-w-36 overflow-hidden rounded-full border-4 border-secondary transition-colors group-hover:border-primary">
                  <Image src={c.image} alt="" fill sizes="(min-width: 768px) 144px, 30vw" className="object-cover" />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-bold group-hover:text-link md:text-base">{c.name}</span>
                  <span className="text-xs text-muted-foreground">{products.filter((p) => p.category === c.slug).length} товарів</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ProductRail id="hits" eyebrow="Найчастіше замовляють" title="Хіти продажу" products={hitList} href="/katalog?sort=popular" />
      <ProductRail id="new" eyebrow="Щойно в каталозі" title="Новинки" products={novelties()} href="/katalog?sort=new" />

      <section className="bg-secondary py-2">
        <ProductRail id="sale" eyebrow="Ціни знижено" title="Акції та знижки" products={sales()} href="/katalog?sale=1" />
      </section>

      <section aria-labelledby="brands-title" className="container-x py-8 md:py-12">
        <h2 id="brands-title" className="mb-6 border-b-2 border-primary pb-2 text-2xl font-bold md:text-3xl">Популярні бренди</h2>
        <ul className="grid grid-cols-2 border-t border-l border-border sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((b) => (
            <li key={b.slug} className="border-r border-b border-border">
              <Link href={`/brendy/${b.slug}`} className="flex min-h-20 items-center justify-center px-4 text-center text-lg font-bold text-muted-foreground transition-colors hover:bg-secondary hover:text-primary">
                {b.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="about-title" className="container-x pb-10 md:pb-14">
        <div className="grid gap-6 bg-muted p-6 md:grid-cols-[1fr_2fr] md:p-10">
          <h2 id="about-title" className="text-2xl font-bold text-balance md:text-3xl">Про інтернет-аптеку AiMed</h2>
          <div className="prose-aimed">
            <p>
              AiMed — онлайн-магазин товарів для здоров’я. Ми приймаємо замовлення на сайті цілодобово, а менеджер підтверджує їх у робочий час телефоном або в месенджері.
            </p>
            <p>
              Відправляємо замовлення Новою поштою у будь-яке місто України: у відділення, поштомат або кур’єром до дверей. Оплатити можна під час отримання або карткою онлайн.
            </p>
            <p>
              Маєте питання щодо товару чи замовлення? Напишіть нам у{" "}
              <a href={SITE.telegram} className="font-semibold text-link underline">Telegram</a> або{" "}
              <a href={SITE.viber} className="font-semibold text-link underline">Viber</a> — відповімо й допоможемо обрати.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
