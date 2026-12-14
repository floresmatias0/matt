import Image from "next/image";
import { useTranslations } from "next-intl";
import { SOCIAL } from "@/lib/content";
import SystemMap from "./SystemMap";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-4">
            <Image
              src="/profile.webp"
              alt={t("photoAlt")}
              width={64}
              height={64}
              priority
              className="size-16 rounded-full border border-line object-cover"
            />
            <div>
              <p className="font-medium">{t("name")}</p>
              <p className="text-sm text-muted">{t("role")}</p>
            </div>
          </div>

          <h1 className="mt-10 max-w-[18ch] font-display text-[clamp(2.6rem,6vw,4.6rem)] font-semibold leading-[1.02] tracking-tight text-balance">
            {t("headline")}
          </h1>

          <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-paper/80">
            {t("intro")}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
            <div className="flex flex-wrap gap-3">
              <a
                href="#proyectos"
                className="rounded-md bg-signal px-5 py-3 font-medium text-ink transition-colors hover:bg-signal-soft"
              >
                {t("ctaProjects")}
              </a>
              <a
                href="#contacto"
                className="rounded-md border border-line px-5 py-3 font-medium transition-colors hover:border-paper"
              >
                {t("ctaContact")}
              </a>
            </div>
            <div className="flex items-center gap-1 sm:border-l sm:border-line sm:pl-4">
              <a
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded p-2 text-muted transition-colors hover:text-paper"
              >
                <LinkedInIcon className="size-6" />
              </a>
              <a
                href={SOCIAL.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded p-2 text-muted transition-colors hover:text-paper"
              >
                <GitHubIcon className="size-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <SystemMap />
        </div>
      </div>
    </section>
  );
}
