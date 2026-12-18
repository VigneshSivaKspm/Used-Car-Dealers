export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}) {
  const isCentered = align === 'center';

  return (
    <div className={isCentered ? 'max-w-3xl mx-auto text-center' : 'max-w-3xl'}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] mb-3 ${
            light ? 'text-[#55C6A3]' : 'text-[#164B63]'
          }`}
        >
          <span
            className="inline-block w-2 h-2 rounded-full bg-[#55C6A3]"
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-heading font-bold tracking-tight leading-[1.15] text-[clamp(1.75rem,3vw,2.5rem)] ${
          light ? 'text-white' : 'text-[#183044]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3.5 text-base sm:text-lg leading-relaxed ${
            light ? 'text-[#CBD6DF]' : 'text-[#657480]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
