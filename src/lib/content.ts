// Datos estructurales del sitio. Los textos viven en /messages/{es,en}.json

// Dominio público del sitio. Se puede sobreescribir con NEXT_PUBLIC_SITE_URL (sin barra final).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://mfloresdev.site").replace(/\/$/, "");

export const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/matias-leandro-flores/",
  github: "https://github.com/floresmatias0",
  whatsapp: "https://wa.me/5491169047409",
} as const;

export const EXPERIENCE = ["radiomitre", "freelance"] as const;

export type FeaturedProject = {
  id: "merlina" | "nicross" | "merliteam" | "proppear" | "radiomitre" | "uniciti";
  tags: string[];
  image?: string;
  url?: string;
  status?: "inProgress" | "private";
};

export const FEATURED: FeaturedProject[] = [
  {
    id: "merlina",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "BullMQ", "Make"],
    url: "https://campaigns.merliteam.com/landing",
  },
  {
    id: "nicross",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "AWS Amplify"],
    image: "/projects/nicross.webp",
    // Dominio provisorio de Amplify: cambiar a https://nicross.com.ar cuando esté activo
    url: "https://main.d26p1rfeta5dst.amplifyapp.com/",
    status: "inProgress",
  },
  {
    id: "merliteam",
    tags: ["Next.js", "TypeScript", "next-intl", "Prisma", "PostgreSQL", "GitHub Actions"],
    image: "/projects/merliteam.webp",
    url: "https://merliteam.com/es",
  },
  { id: "proppear", tags: ["React Native", "AWS"], status: "inProgress" },
  {
    id: "radiomitre",
    tags: ["React", "Next.js", "Tailwind CSS", "AWS"],
    image: "/projects/radio-mitre.webp",
    url: "https://radiomitre.cienradios.com/",
  },
  { id: "uniciti", tags: ["React Native"], image: "/projects/uniciti.webp" },
];

export const OTHERS = [
  { id: "mindlab", image: "/projects/mindlab.webp", url: "https://mind-lab.ai/", tags: ["Next.js", "Tailwind CSS"] },
  { id: "brotherockers", image: "/projects/brotherockers.webp", url: "https://brotherockers.com/", tags: ["WordPress"] },
] as const;

export const STACK = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "SCSS"],
  mobile: ["React Native"],
  backend: ["Node.js", "APIs REST", "WebSockets", "PostgreSQL", "Prisma", "BullMQ"],
  cloud: ["Lambda", "Amplify", "S3", "VPC"],
  automation: ["Make", "WhatsApp", "Mercado Pago", "Kajabi", "HubSpot"],
  ai: ["Codex", "Claude", "Gemini"],
} as const;
