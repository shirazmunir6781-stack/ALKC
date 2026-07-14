export function SectionHeading(props: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="space-y-3">
      {props.eyebrow ? (
        <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-primary)]">
          {props.eyebrow}
        </div>
      ) : null}
      <h2 className="font-serif text-3xl font-semibold tracking-tight text-[var(--color-primary)] sm:text-4xl">
        {props.title}
      </h2>
      {props.description ? (
        <p className="max-w-2xl text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_82%,transparent)] sm:text-base">
          {props.description}
        </p>
      ) : null}
    </div>
  );
}

