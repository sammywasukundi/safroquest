import { motion } from 'motion/react';
import { useLayoutEffect, useRef } from 'react';
import { useLang } from '../lib/lang';
import { gsap } from '../lib/smooth';
import { Eyebrow, H2, Reveal, Section } from './ui';

const PATH = 'M 60 170 C 180 170, 180 60, 300 60 S 420 170, 540 170 S 660 60, 780 60 S 880 170, 940 170';
const NODES: [number, number][] = [[60, 170], [300, 60], [540, 170], [780, 60], [940, 170]];

export function QuestMap() {
  const { c } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const el = root.current, p = path.current;
    if (!el || !p) return;
    const mm = gsap.matchMedia();
    // The route draws itself as you scroll, and each rank lights up when the line reaches it.
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      const nodes = gsap.utils.toArray<SVGGElement>('[data-node]', el);
      gsap.set(nodes, { opacity: 0.25, transformOrigin: 'center', scale: 0.85 });
      const st = { trigger: el, start: 'top 70%', end: 'bottom 55%', scrub: 0.5 };
      gsap.to(p, {
        strokeDashoffset: 0, ease: 'none',
        scrollTrigger: { ...st, onUpdate: (self) => nodes.forEach((n, i) => {
          const lit = self.progress >= i / (nodes.length - 1) - 0.03;
          gsap.to(n, { opacity: lit ? 1 : 0.25, scale: lit ? 1 : 0.85, duration: 0.3, overwrite: 'auto' });
        }) },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <Section id="map">
      <Reveal><Eyebrow>{c.map.sub}</Eyebrow><H2>{c.map.title}</H2></Reveal>
      <div ref={root} className="mt-12">
        <svg viewBox="0 0 1000 240" className="w-full" role="img" aria-label={c.map.title}>
          <defs><linearGradient id="route" x1="0" x2="1"><stop offset="0" stopColor="#38bdf8" /><stop offset="1" stopColor="#2dd4bf" /></linearGradient></defs>
          <path d={PATH} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="6" strokeLinecap="round" />
          <path ref={path} d={PATH} fill="none" stroke="url(#route)" strokeWidth="6" strokeLinecap="round" />
          {NODES.map(([x, y], i) => (
            <g key={i} data-node>
              <circle cx={x} cy={y} r="24" fill="#0d131b" stroke="#38bdf8" strokeWidth="3" />
              <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="700" fill="#eef2f7">{i + 1}</text>
            </g>
          ))}
        </svg>
        <ul className="mt-8 grid gap-3 md:grid-cols-5">
          {c.map.ranks.map((r, i) => (
            <li key={r.name}>
              <motion.div whileHover={{ y: -6 }} className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur transition-colors hover:border-teal/50">
                <div className="text-xs font-bold text-saf">{i + 1} · {r.levels}</div>
                <div className="mt-1 text-xl font-bold">{r.name}</div>
                <div className="mt-1 text-sm text-mute">{r.skill}</div>
                <div className="mt-3 border-t border-white/10 pt-3 text-xs text-mute">{r.boss}</div>
              </motion.div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
