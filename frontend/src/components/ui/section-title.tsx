export function SectionTitle({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-10">
      <p className="text-cyan-300 text-xs tracking-[0.2em] uppercase">{eyebrow}</p>
      <h2 className="text-3xl md:text-5xl font-semibold mt-3">{title}</h2>
      {subtitle ? <p className="text-white/70 mt-4 max-w-3xl">{subtitle}</p> : null}
    </div>
  );
}
