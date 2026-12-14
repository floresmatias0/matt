import { useTranslations } from "next-intl";
import { STACK } from "@/lib/content";
import Section from "./Section";

export default function Stack() {
  const t = useTranslations("stack");
  const groups = Object.entries(STACK) as [keyof typeof STACK, readonly string[]][];

  return (
    <Section id="stack" title={t("title")} intro={t("intro")}>
      <dl className="grid grid-cols-2 gap-x-8 gap-y-10 xl:grid-cols-3">
        {groups.map(([key, items]) => (
          <div key={key} className="border-t border-line pt-4">
            <dt className="font-display text-lg font-semibold tracking-tight">{t(`groups.${key}`)}</dt>
            <dd className="mt-3">
              <ul className="space-y-1.5 text-paper/80">
                {items.map((item) => (
                  <li key={item}>
                    {item}
                    {t.has(`notes.${item}`) && (
                      <span className="block text-sm text-muted">{t(`notes.${item}`)}</span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
