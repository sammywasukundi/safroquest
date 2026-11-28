import { useLang } from '../lib/lang';

export function Marquee() {
  const { c } = useLang();
  const items = c.ticker.items;
  return (
    <div className="marquee border-y border-white/10 py-5" aria-label={c.ticker.label}>
      <div className="mask-x overflow-hidden">
        <div className="animate-marquee flex w-max gap-3">
          {[...items, ...items].map((t, i) => (
            <span key={i} aria-hidden={i >= items.length} className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-mute backdrop-blur">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
