interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.22em] mb-3 ${
            light ? "text-[var(--sand)]" : "text-[var(--teal)]"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold ${
          light ? "text-[var(--white)]" : "text-[var(--navy)]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            light ? "text-[var(--sand)]" : "text-[var(--slate)]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
