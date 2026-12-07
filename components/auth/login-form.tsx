"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function LoginForm() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <div className="flex flex-col gap-5">
      <div role="tablist" aria-label="Вхід або реєстрація" className="grid grid-cols-2 rounded-lg bg-muted p-1">
        {(["login", "register"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => {
              setMode(m);
              setMessage("");
            }}
            className={`min-h-10 rounded-md text-sm font-semibold transition-colors ${mode === m ? "bg-background shadow-sm" : "text-muted-foreground"}`}
          >
            {m === "login" ? "Вхід" : "Реєстрація"}
          </button>
        ))}
      </div>
      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          setMessage("Це демо-форма: авторизацію буде підключено на сервері.");
        }}
      >
        {mode === "register" && (
          <label className="field">
            Ім’я та прізвище
            <input name="name" required autoComplete="name" className="input" />
          </label>
        )}
        <label className="field">
          Телефон або email
          <input name="login" required autoComplete="username" className="input" />
        </label>
        <div className="field">
          <label htmlFor="password">Пароль</label>
          <div className="relative">
            <input id="password" name="password" type={show ? "text" : "password"} required minLength={6} autoComplete={mode === "login" ? "current-password" : "new-password"} className="input pr-11" />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted-foreground" aria-label={show ? "Сховати пароль" : "Показати пароль"}>
              {show ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
        {mode === "login" && (
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" name="remember" className="size-4 accent-primary" />
              Запам’ятати мене
            </label>
            <button type="button" onClick={() => setMessage("Посилання для відновлення буде надіслано, коли підключимо сервер.")} className="font-medium text-link hover:underline">
              Забули пароль?
            </button>
          </div>
        )}
        <button type="submit" className="btn-primary min-h-12 text-base">
          {mode === "login" ? "Увійти" : "Створити акаунт"}
        </button>
        {message && (
          <p role="status" className="rounded-lg bg-secondary px-4 py-3 text-sm">
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
