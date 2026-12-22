type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  titleId: string;
  description?: string;
  titleClassName?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  titleId,
  description,
  titleClassName = 'mb-4',
}: SectionHeadingProps) {
  return (
    <header className="mb-10 max-w-3xl md:mb-12">
      <p className="mb-4 font-mono text-xs font-medium tracking-[0.18em] text-accent">
        {eyebrow}
      </p>
      <h2 id={titleId} className={`section-header type-heading-1 ${titleClassName}`}>
        {title}
      </h2>
      {description && (
        <p className="type-body max-w-2xl text-secondary">{description}</p>
      )}
    </header>
  );
}
