import { HIGHLIGHTS } from '../data/fest';

export default function Marquee() {
  const items = [...HIGHLIGHTS, ...HIGHLIGHTS];

  return (
    <div className="overflow-hidden border-b-2 border-ink bg-ink py-3">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {items.map((h, i) => (
          <span
            key={i}
            className="flex items-center gap-8 font-heading text-sm font-bold uppercase tracking-widest text-cream"
          >
            {h}
            <span className="text-saffron">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
