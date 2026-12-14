import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";

const LOGO = `data:image/svg+xml;base64,${Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M19 22 C19 34 32 32 32 42 M45 22 C45 34 32 32 32 42" fill="none" stroke="#f0b240" stroke-width="3.5"/><rect x="10" y="12" width="18" height="12" rx="3" fill="#0f1d2e" stroke="#e4ebf3" stroke-width="3"/><rect x="36" y="12" width="18" height="12" rx="3" fill="#0f1d2e" stroke="#e4ebf3" stroke-width="3"/><rect x="21" y="40" width="22" height="13" rx="3" fill="#f0b240"/></svg>',
).toString("base64")}`;

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  const fontDir = join(process.cwd(), "src/fonts/og");
  const [regular, condensed] = await Promise.all([
    readFile(join(fontDir, "ibm-plex-sans-latin-400-normal.woff")),
    readFile(join(fontDir, "ibm-plex-sans-condensed-latin-700-normal.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0f1d2e",
          backgroundImage:
            "linear-gradient(to right, rgba(41,64,89,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(41,64,89,0.35) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#e4ebf3",
          fontFamily: "Plex",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <img src={LOGO} width={84} height={84} alt="" />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontSize: 40, fontFamily: "Plex Condensed" }}>{t("name")}</div>
            <div style={{ fontSize: 28, color: "#8ea2b8" }}>{t("role")}</div>
          </div>
        </div>
        <div style={{ fontSize: 76, fontFamily: "Plex Condensed", lineHeight: 1.02, maxWidth: 1000 }}>{t("headline")}</div>
        <div style={{ display: "flex", gap: 14 }}>
          {["React", "Next.js", "React Native", "AWS"].map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                fontSize: 24,
                padding: "8px 18px",
                borderRadius: 8,
                border: s === "AWS" ? "2px solid #f0b240" : "2px solid #294059",
                color: s === "AWS" ? "#f0b240" : "#e4ebf3",
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Plex", data: regular, weight: 400, style: "normal" },
        { name: "Plex Condensed", data: condensed, weight: 700, style: "normal" },
      ],
    },
  );
}
