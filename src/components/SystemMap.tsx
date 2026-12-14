import { useTranslations } from "next-intl";

type NodeDef = { key: string; x: number; y: number; accent?: boolean };

const W = 104;
const H = 40;

const NODES: NodeDef[] = [
  { key: "web", x: 250, y: 50 },
  { key: "app", x: 400, y: 50 },
  { key: "api", x: 250, y: 165 },
  { key: "sockets", x: 400, y: 165 },
  { key: "amplify", x: 150, y: 290 },
  { key: "lambda", x: 285, y: 290, accent: true },
  { key: "s3", x: 410, y: 290 },
  { key: "make", x: 340, y: 410 },
];

const WIRES: { d: string; dashed?: boolean }[] = [
  { d: "M250 70 V145" },
  { d: "M400 70 C400 112 250 104 250 145" },
  { d: "M400 70 V145" },
  { d: "M250 185 C250 232 285 222 285 270" },
  { d: "M400 185 C400 232 285 222 285 270" },
  { d: "M337 290 H358" },
  { d: "M285 310 C285 360 340 350 340 390" },
  { d: "M150 270 V50 H198", dashed: true },
];

const BANDS = [
  { key: "client", y: 0 },
  { key: "services", y: 112 },
  { key: "cloud", y: 232 },
  { key: "ops", y: 354 },
];

/** El elemento memorable del sitio: cómo se arma un proyecto de punta a punta. */
export default function SystemMap() {
  const t = useTranslations("hero");

  return (
    <figure className="w-full">
      <svg
        viewBox="0 0 480 450"
        role="img"
        aria-labelledby="map-title"
        className="h-auto w-full"
      >
        <title id="map-title">{t("mapTitle")}</title>

        {BANDS.map((b, i) => (
          <g key={b.key}>
            {i > 0 && (
              <line x1="0" x2="480" y1={b.y} y2={b.y} stroke="var(--color-line)" strokeDasharray="2 6" />
            )}
            <text x="0" y={b.y + 22} fill="var(--color-muted)" fontSize="14">
              {t(`layers.${b.key}`)}
            </text>
          </g>
        ))}

        {/* VPC: red privada que envuelve Lambda y S3 */}
        <g className="map-node" style={{ "--i": 5 } as React.CSSProperties}>
          <rect
            x="222"
            y="244"
            width="252"
            height="92"
            rx="8"
            fill="none"
            stroke="var(--color-line)"
            strokeDasharray="5 4"
          />
          <text x="232" y="262" fill="var(--color-muted)" fontSize="12">
            {t("nodes.vpc")}
          </text>
        </g>

        {WIRES.map((w, i) => (
          <path
            key={w.d}
            d={w.d}
            fill="none"
            stroke="var(--color-signal)"
            strokeOpacity={w.dashed ? 0.55 : 0.9}
            strokeWidth="1.5"
            className={w.dashed ? undefined : "map-wire"}
            strokeDasharray={w.dashed ? "4 4" : undefined}
            style={{ "--i": i } as React.CSSProperties}
          />
        ))}

        {NODES.map((n, i) => (
          <g key={n.key} className="map-node" style={{ "--i": i } as React.CSSProperties}>
            <rect
              x={n.x - W / 2}
              y={n.y - H / 2}
              width={W}
              height={H}
              rx="6"
              fill={n.accent ? "var(--color-signal)" : "var(--color-ink-raised)"}
              stroke={n.accent ? "var(--color-signal)" : "var(--color-line)"}
            />
            <text
              x={n.x}
              y={n.y + 5.5}
              textAnchor="middle"
              fontSize="15"
              fontWeight={500}
              fill={n.accent ? "var(--color-ink)" : "var(--color-paper)"}
            >
              {t(`nodes.${n.key}`)}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-4 max-w-[46ch] text-sm text-muted">{t("mapCaption")}</figcaption>
    </figure>
  );
}
