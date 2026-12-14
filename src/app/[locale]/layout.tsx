import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SITE_URL, SOCIAL } from "@/lib/content";
import "./globals.css";

// IBM Plex (SIL Open Font License), incluida en el proyecto para no depender de Google Fonts
const plex = localFont({
  src: [
    { path: "../../fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../../fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500" },
    { path: "../../fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-plex",
  display: "swap",
});

const plexCondensed = localFont({
  src: [
    { path: "../../fonts/ibm-plex-sans-condensed-latin-500-normal.woff2", weight: "500" },
    { path: "../../fonts/ibm-plex-sans-condensed-latin-600-normal.woff2", weight: "600" },
    { path: "../../fonts/ibm-plex-sans-condensed-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-plex-condensed",
  display: "swap",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#0f1d2e",
};

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    keywords: [
      "Matías Flores",
      "full stack developer",
      "AWS",
      "React",
      "Next.js",
      "React Native",
      "Node.js",
      "portfolio",
    ],
    alternates: {
      canonical: `/${locale}`,
      languages: { es: "/es", en: "/en", "x-default": "/" },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      siteName: "Matías Flores",
      locale: locale === "es" ? "es_AR" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "meta" });
  const role = await getTranslations({ locale, namespace: "hero" });

  // Datos estructurados para que Google entienda quién es la persona del sitio
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Matías Flores",
    url: `${SITE_URL}/${locale}`,
    image: `${SITE_URL}/profile.webp`,
    jobTitle: role("role"),
    description: t("description"),
    sameAs: [SOCIAL.linkedin, SOCIAL.github],
    knowsAbout: ["React", "Next.js", "React Native", "TypeScript", "Node.js", "AWS"],
  };

  return (
    <html lang={locale} className={`${plex.variable} ${plexCondensed.variable}`}>
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
