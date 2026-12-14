type Props = {
  id: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
};

/** Sección con el título en una columna lateral, como el rótulo de un plano. */
export default function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 md:px-10">
      <div className="grid gap-8 border-t border-line py-16 md:py-24 lg:grid-cols-12 lg:gap-12">
        <header className="lg:col-span-4">
          <h2
            id={`${id}-title`}
            className="font-display text-4xl font-semibold leading-none tracking-tight md:text-5xl"
          >
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-[34ch] text-muted">{intro}</p>}
        </header>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
