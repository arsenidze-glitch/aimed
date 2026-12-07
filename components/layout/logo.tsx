import Link from "next/link";

export default function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" aria-label="AiMed — на головну" className="flex shrink-0 items-center gap-2 text-3xl leading-none font-medium tracking-tight md:text-4xl">
      <svg viewBox="0 0 40 40" className="size-8 md:size-10" aria-hidden="true">
        <circle cx="20" cy="20" r="17.5" fill="none" stroke="var(--primary)" strokeWidth="3.5" />
        <path d="M20 11v18M11 20h18" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span>
        <span className="text-primary">Ai</span>
        <span className={inverted ? "text-primary-foreground" : "text-foreground"}>Med</span>
      </span>
    </Link>
  );
}
