import { useTranslations } from "next-intl";
import { SOCIAL } from "@/lib/content";
import Section from "./Section";
import ContactForm from "./ContactForm";
import { LinkedInIcon, WhatsAppIcon } from "./Icons";

export default function Contact() {
  const t = useTranslations("contact");

  return (
    <Section id="contacto" title={t("title")} intro={t("intro")}>
      <ContactForm />
      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-6 text-sm text-muted">
        <span>{t("alt")}</span>
        <a
          href={SOCIAL.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-paper hover:text-signal"
        >
          <WhatsAppIcon className="size-4" /> WhatsApp
        </a>
        <a
          href={SOCIAL.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-paper hover:text-signal"
        >
          <LinkedInIcon className="size-4" /> LinkedIn
        </a>
      </div>
    </Section>
  );
}
