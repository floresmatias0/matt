import Image from "next/image";
import { useTranslations } from "next-intl";
import { FEATURED, OTHERS } from "@/lib/content";
import Section from "./Section";
import { ExternalIcon } from "./Icons";

function Tags({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag} className="rounded border border-line px-2 py-0.5 text-xs text-muted">
          {tag}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const t = useTranslations("projects");

  return (
    <Section id="proyectos" title={t("title")} intro={t("intro")}>
      <ul className="divide-y divide-line border-y border-line">
        {FEATURED.map((p) => {
          const name = t(`items.${p.id}.name`);
          return (
            <li key={p.id} className="grid gap-6 py-8 md:grid-cols-[1fr_15rem] md:gap-10">
              <div>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{name}</h3>
                  <p className="text-sm text-signal-soft">{t(`items.${p.id}.role`)}</p>
                </div>
                <p className="mt-3 max-w-[60ch] text-paper/80">{t(`items.${p.id}.summary`)}</p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <Tags tags={p.tags} />
                  {p.status && (
                    <span className="text-xs text-muted">{t(p.status)}</span>
                  )}
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("visitAria", { name })}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-signal underline-offset-4 hover:underline"
                    >
                      {t("visit")}
                      <ExternalIcon />
                    </a>
                  )}
                </div>
              </div>
              {p.image && (
                <div className="self-start overflow-hidden rounded-md border border-line bg-ink-raised">
                  <Image
                    src={p.image}
                    alt=""
                    width={480}
                    height={250}
                    sizes="(min-width: 768px) 240px, 100vw"
                    className="aspect-[16/9] h-auto w-full object-cover object-top"
                  />
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <h3 className="mt-14 font-display text-xl font-semibold tracking-tight">{t("othersTitle")}</h3>
      <ul className="mt-6 grid gap-8 sm:grid-cols-2">
        {OTHERS.map((p) => {
          const name = t(`items.${p.id}.name`);
          return (
            <li key={p.id}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("visitAria", { name })}
                className="group block"
              >
                <div className="overflow-hidden rounded-md border border-line bg-ink-raised transition-colors group-hover:border-muted">
                  <Image
                    src={p.image}
                    alt=""
                    width={480}
                    height={270}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="aspect-[16/9] h-auto w-full object-cover object-top"
                  />
                </div>
                <p className="mt-3 inline-flex items-center gap-1.5 font-medium group-hover:text-signal">
                  {name}
                  <ExternalIcon />
                </p>
              </a>
              <p className="mt-1 text-sm text-muted">{t(`items.${p.id}.summary`)}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
