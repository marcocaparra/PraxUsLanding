export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-xl';

  return (
    <div className={alignment}>
      <span className="inline-flex items-center rounded-full border border-[#dfe4f4] bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#4431a0]">
        {eyebrow}
      </span>
      <h2 className="font-display mt-4 text-3xl font-semibold tracking-[-0.04em] text-[#101938] sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-4 text-base leading-7 text-[#5a6483]">{description}</p> : null}
    </div>
  );
}
