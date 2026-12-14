import { useTranslations } from "next-intl";
import { EXPERIENCE } from "@/lib/content";
import Section from "./Section";

export default function Experience() {
  const t = useTranslations("experience");

  return (
    <Section id="experiencia" title={t("title")} intro={t("intro")}>
      <ol className="relative border-l border-line">
        {EXPERIENCE.map((id, i) => {
          const points = t.raw(`items.${id}.points`) as string[];
          const current = i === 0;
          return (
            <li key={id} className="relative pb-12 pl-8 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute -left-[5px] top-2 size-[9px] rounded-full border ${
                  current ? "border-signal bg-signal" : "border-line bg-ink"
                }`}
              />
              <p className="text-sm text-muted">{t(`items.${id}.period`)}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                {t(`items.${id}.company`)}
              </h3>
              <p className="mt-1 text-signal-soft">{t(`items.${id}.role`)}</p>
              <ul className="mt-4 max-w-[64ch] space-y-2 text-paper/80">
                {points.map((p) => (
                  <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-muted">
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
      <p className="mt-12 max-w-[64ch] border-t border-line pt-6 text-sm text-muted">{t("earlier")}</p>
    </Section>
  );
}
