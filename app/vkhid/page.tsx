import { Heart, Package, RotateCcw } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import LoginForm from "@/components/auth/login-form";

export const metadata = pageMetadata({
  title: "Вхід в особистий кабінет",
  description: "Увійдіть в особистий кабінет AiMed, щоб відстежувати замовлення та швидко повторювати покупки.",
  path: "/vkhid",
  noindex: true,
});

const perks = [
  { icon: Package, text: "Статус і історія замовлень" },
  { icon: RotateCcw, text: "Повторне замовлення в один клік" },
  { icon: Heart, text: "Обрані товари на будь-якому пристрої" },
];

export default function LoginPage() {
  return (
    <div className="container-x grid gap-8 py-8 md:grid-cols-2 md:items-center md:py-16">
      <div className="hidden flex-col gap-6 md:flex">
        <h1 className="text-4xl font-bold text-balance">Особистий кабінет AiMed</h1>
        <ul className="flex flex-col gap-4">
          {perks.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-lg">
              <span className="grid size-11 place-items-center rounded-full bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto w-full max-w-md rounded-xl border border-border p-6 shadow-sm md:p-8">
        <h1 className="mb-5 text-2xl font-bold md:hidden">Особистий кабінет</h1>
        <LoginForm />
      </div>
    </div>
  );
}
