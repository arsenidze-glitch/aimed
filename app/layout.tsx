import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import AddedToCartDialog from "@/components/cart/added-dialog";
import JsonLd from "@/components/json-ld";
import { SITE } from "@/lib/site";
import { graph, organizationLd, websiteLd } from "@/lib/seo";

const roboto = Roboto({ subsets: ["cyrillic", "latin"], weight: ["400", "500", "700"], variable: "--font-roboto", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "AiMed — інтернет-аптека з доставкою по Україні", template: "%s | AiMed" },
  description: SITE.description,
  applicationName: SITE.name,
  formatDetection: { telephone: false },
  openGraph: { type: "website", locale: SITE.locale, siteName: SITE.name },
};

export const viewport: Viewport = {
  themeColor: "#0a9bf0",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${roboto.variable} bg-background`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2">
          Перейти до вмісту
        </a>
        <JsonLd data={graph(organizationLd(), websiteLd())} />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <AddedToCartDialog />
      </body>
    </html>
  );
}
