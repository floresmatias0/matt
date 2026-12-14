# Matías Flores · Portfolio

Sitio personal en [mfloresdev.site](https://mfloresdev.site), en español e inglés.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- next-intl 4 para los idiomas (`/es`, `/en`)
- Server Action + Nodemailer + Zod para el formulario de contacto
- IBM Plex Sans incluida en el proyecto (`src/fonts`), sin depender de Google Fonts

## Desarrollo

```bash
npm install
cp .env.example .env.local   # completar las variables
npm run dev
```

Abrí <http://localhost:3000>. La raíz redirige a `/en` o `/es` según el idioma del navegador.

## Variables de entorno

| Variable | Para qué sirve |
|---|---|
| `GMAIL_EMAIL_ADDRESS` | Cuenta de Gmail que envía los mensajes del formulario |
| `GMAIL_APP_PASSWORD` | [Contraseña de aplicación](https://myaccount.google.com/apppasswords) de esa cuenta |
| `CONTACT_TO_EMAIL` | Casilla que recibe los mensajes (si falta, usa `GMAIL_EMAIL_ADDRESS`) |
| `NEXT_PUBLIC_SITE_URL` | Opcional. Dominio público, usado en la imagen para redes, canonical y sitemap (por defecto `https://mfloresdev.site`) |

## Dónde editar el contenido

- **Textos:** `messages/es.json` y `messages/en.json`
- **Proyectos, links, stack y redes:** `src/lib/content.ts`
- **Capturas de proyectos:** `public/projects/*.webp` (1600 px de ancho)
- **Colores y tipografía:** bloque `@theme` en `src/app/[locale]/globals.css`

## Estructura

```
src/
  app/
    [locale]/            layout, página, estilos e imagen para redes (opengraph-image)
    actions/contact.ts   envío del formulario (validación, anti-spam, mail)
    icon.png             favicon
  components/            secciones del sitio
  i18n/                  configuración de next-intl
  lib/                   contenido y esquema del formulario
  proxy.ts               redirección por idioma
messages/                textos por idioma
```

## Scripts

- `npm run dev`: servidor de desarrollo
- `npm run build`: build de producción
- `npm run lint`: ESLint
