export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className="px-6 text-sm font-medium uppercase tracking-[0.22em] sm:text-base">{t}</span>
          <span className="text-gold-champagne" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group relative overflow-hidden bg-paddy py-4 text-white-pure" role="presentation">
      <div className="marquee-track flex w-max group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
