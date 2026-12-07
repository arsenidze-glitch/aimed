import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getInfoPage, infoPages } from "@/lib/pages";
import { breadcrumbLd, graph, pageMetadata, webPageLd } from "@/lib/seo";
import Breadcrumbs from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";

type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => infoPages.map((p) => ({ page: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getInfoPage((await params).page);
  return p ? pageMetadata({ title: p.title, description: p.description, path: `/${p.slug}` }) : {};
}

export default async function InfoPage({ params }: Props) {
  const p = getInfoPage((await params).page);
  if (!p) notFound();
  const crumbs = [
    { name: "Головна", path: "/" },
    { name: p.title, path: `/${p.slug}` },
  ];
  const type = p.slug === "kontakty" ? "ContactPage" : p.slug === "pro-mahazyn" ? "AboutPage" : "WebPage";

  return (
    <div className="container-x pb-16">
      <JsonLd data={graph(webPageLd(p.title, `/${p.slug}`, p.description, type), breadcrumbLd(crumbs))} />
      <Breadcrumbs items={crumbs} />
      <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
        <nav aria-label="Інформація" className="order-last lg:order-first">
          <ul className="flex flex-col overflow-hidden rounded-xl border border-border text-sm">
            {infoPages.map((x) => (
              <li key={x.slug} className="border-b border-border last:border-0">
                <Link href={`/${x.slug}`} aria-current={x.slug === p.slug ? "page" : undefined} className={`block px-4 py-3 ${x.slug === p.slug ? "bg-primary font-semibold text-primary-foreground" : "hover:bg-muted"}`}>
                  {x.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <article className="max-w-3xl">
          <h1 className="mb-3 text-3xl font-bold md:text-4xl">{p.title}</h1>
          <p className="mb-8 text-lg text-muted-foreground text-pretty">{p.lead}</p>
          <div className="prose-aimed">
            {p.blocks.map((b) => (
              <section key={b.h}>
                <h2>{b.h}</h2>
                {b.p?.map((t) => <p key={t}>{t}</p>)}
                {b.ul && (
                  <ul>
                    {b.ul.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
