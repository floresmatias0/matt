import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Logo from "./Logo";

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const other = locale === "es" ? "en" : "es";

  const links = [
    { href: "#experiencia", label: t("experience") },
    { href: "#proyectos", label: t("projects") },
    { href: "#stack", label: t("stack") },
    { href: "#contacto", label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-ink/85 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-signal focus:px-3 focus:py-1.5 focus:text-ink"
      >
        {t("skip")}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 md:px-10">
        <a href="#main" className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight">
          <Logo className="size-7" />
          Matías Flores
        </a>
        <nav aria-label={t("label")} className="flex items-center gap-1 text-sm">
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded px-3 py-2 text-muted transition-colors hover:text-paper">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contacto"
            className="rounded px-3 py-2 text-muted transition-colors hover:text-paper md:hidden"
          >
            {t("contact")}
          </a>
          <Link
            href="/"
            locale={other}
            aria-label={t("switchAria")}
            hrefLang={other}
            className="ml-2 rounded border border-line px-3 py-1.5 text-paper transition-colors hover:border-signal hover:text-signal"
          >
            {t("switchLabel")}
          </Link>
        </nav>
      </div>
    </header>
  );
}
