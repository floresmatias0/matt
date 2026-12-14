type Props = { className?: string; withBackground?: boolean };

/** Marca: dos nodos de interfaz conectados a uno de infraestructura (el diagrama del inicio en miniatura). */
export default function Logo({ className = "size-7", withBackground = false }: Props) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      {withBackground && <rect width="64" height="64" rx="14" fill="#0f1d2e" />}
      <path
        d="M19 22 C19 34 32 32 32 42 M45 22 C45 34 32 32 32 42"
        fill="none"
        stroke="#f0b240"
        strokeWidth="3.5"
      />
      <rect x="10" y="12" width="18" height="12" rx="3" fill="#0f1d2e" stroke="#e4ebf3" strokeWidth="3" />
      <rect x="36" y="12" width="18" height="12" rx="3" fill="#0f1d2e" stroke="#e4ebf3" strokeWidth="3" />
      <rect x="21" y="40" width="22" height="13" rx="3" fill="#f0b240" />
    </svg>
  );
}
