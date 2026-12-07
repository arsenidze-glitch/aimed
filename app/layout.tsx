import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AiMed — онлайн-аптека",
  description:
    "Каталог лекарств, витаминов, медицинской техники и средств ухода. Демоверсия обновлённой аптеки AiMed.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = {
  themeColor: "#063e42",
  colorScheme: "light",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="bg-background">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
