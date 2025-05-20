import './globals.css'
import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
import { notFound } from 'next/navigation';

const locales = ['en', 'es'];

const inter = Roboto({ weight: '500', subsets: ['cyrillic'] })

const siteBaseUrl = 'https://mattdev.online'

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const { locale } = params

  if (!locales.includes(locale)) notFound()

  const isES = locale === 'es'

  return {
    title: 'Matias Leandro Flores | Frontend Developer',
    description: isES
      ? 'Portfolio de Matias Leandro Flores, desarrollador frontend con más de 3 años de experiencia en React, Next.js, React Native y tecnologías modernas.'
      : 'Portfolio of Matias Leandro Flores, frontend developer with over 3 years of experience in React, Next.js, React Native and modern technologies.',
    keywords: [
      'Matias Leandro Flores',
      'frontend developer',
      'React',
      'Next.js',
      'React Native',
      'Node.js',
      'Tailwind',
      'freelancer',
      'portfolio',
    ],
    metadataBase: new URL(siteBaseUrl),
    openGraph: {
      title: 'Matias Leandro Flores | Frontend Developer',
      description: isES
        ? 'Explora el portfolio de Matias Leandro Flores, desarrollador frontend con experiencia en React, Next.js, React Native y backend en Node.js.'
        : 'Explore the portfolio of Matias Leandro Flores, a frontend developer experienced in React, Next.js, React Native, and backend with Node.js.',
      url: siteBaseUrl + '/' + locale,
      siteName: 'MattDev Portfolio',
      images: [
        {
          url: `${siteBaseUrl}/preview.png`,
          width: 1200,
          height: 630,
          alt: isES
            ? 'Captura del portfolio de Matias Leandro Flores'
            : 'Preview of Matias Leandro Flores portfolio',
        },
      ],
      locale: isES ? 'es_ES' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Matias Leandro Flores | Frontend Developer',
      description: isES
        ? 'Descubrí proyectos desarrollados por Matias Leandro Flores en React, Next.js y más. Portfolio profesional de un frontend developer.'
        : 'Discover projects by Matias Leandro Flores built with React, Next.js and more. Professional frontend developer portfolio.',
      images: [`${siteBaseUrl}/preview-tw.png`],
    },
    themeColor: '#0f172a',
  }
}

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: {
    locale: string;
  };
};

export default function LocaleLayout({ children, params: { locale } }: LocaleLayoutProps) {
  if (!locales.includes(locale as any)) notFound();

  return (
    <html lang={locale}>
      <head>
      <link
        rel="icon"
        href="favicon.png"
        type="image/png"
        sizes="34x34"
      />
      {/* Hreflang SEO tags */}
      <link rel="alternate" href="https://mattdev.online/es" hrefLang="es" />
      <link rel="alternate" href="https://mattdev.online/en" hrefLang="en" />
      <link rel="alternate" href="https://mattdev.online" hrefLang="x-default" />
      </head>
      <body className={`${inter.className} text-merli-gray-light bg-gradient-radial`}>{children}</body>
    </html>
  )
}