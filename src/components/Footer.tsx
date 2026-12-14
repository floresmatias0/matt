import { useTranslations } from "next-intl";
import { SOCIAL } from "@/lib/content";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="mx-auto max-w-6xl px-6 md:px-10">
      <div className="flex flex-col gap-4 border-t border-line py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <div>
          <p>{t("rights", { year: new Date().getFullYear() })}</p>
          <p>{t("made")}</p>
        </div>
        <ul className="flex gap-5">
          <li><a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-paper">LinkedIn</a></li>
          <li><a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="hover:text-paper">GitHub</a></li>
          <li><a href={SOCIAL.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-paper">WhatsApp</a></li>
        </ul>
      </div>
    </footer>
  );
}
