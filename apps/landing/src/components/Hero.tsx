import NumberFlow from '@number-flow/react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { REPO } from '../content';
import { useLang } from '../lib/lang';
import { Chip } from './ui';

function PhoneMock() {
  const { c } = useLang();
  const reduce = useReducedMotion();
  const [xp, setXp] = useState(80);
  const [secs, setSecs] = useState(36);
  useEffect(() => {
    if (reduce) return;
    const a = setInterval(() => setXp((x) => (x >= 160 ? 40 : x + 20)), 2400);
    const b = setInterval(() => setSecs((s) => (s <= 1 ? 36 : s - 1)), 1000);
    return () => { clearInterval(a); clearInterval(b); };
  }, [reduce]);
  const level = Math.floor(xp / 50) + 1;
  const rank = c.map.ranks[Math.min(Math.floor((level - 1) / 3), 4)]!.name;
  const p = c.hero.phone;
  return (
    <motion.div animate={reduce ? undefined : { y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
      className="mx-auto w-full max-w-[320px] rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/50 backdrop-blur-xl" aria-hidden="true">
      <div className="flex items-center justify-between text-xs text-mute"><span>{rank}</span><span>{p.level} <NumberFlow value={level} /></span></div>
      <div className="mt-3 text-5xl font-bold tracking-tight"><NumberFlow value={xp} /> <span className="text-lg text-mute">{p.xp}</span></div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-sky to-teal transition-all duration-700" style={{ width: `${(xp % 50) * 2}%` }} /></div>
      <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-3 text-sm">
        <div className="text-mute">{p.daily}</div>
        <div className="text-2xl font-bold text-saf"><NumberFlow value={secs} /> {p.seconds}</div>
      </div>
      <div className="mt-3 flex items-center justify-between text-sm"><span className="text-mute">{p.streak}</span><span className="font-bold"><NumberFlow value={7} /> {p.days}</span></div>
    </motion.div>
  );
}

export function Hero() {
  const { c } = useLang();
  const reduce = useReducedMotion();
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-saf/15 blur-[140px]" />
      <div className="pointer-events-none absolute top-40 -right-40 h-[420px] w-[420px] rounded-full bg-teal/15 blur-[130px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 md:grid-cols-[1.15fr_.85fr] md:pt-24">
        <div>
          <motion.span initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-sky backdrop-blur">{c.hero.badge}</motion.span>
          <h1 className="mt-5 text-5xl font-bold leading-[1.02] tracking-tighter md:text-7xl">
            {c.hero.h1.map((line, i) => (
              <motion.span key={line} className={`block ${i === 1 ? 'text-teal' : ''}`} initial={reduce ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>{line}</motion.span>
            ))}
          </h1>
          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-6 max-w-xl text-lg text-mute">{c.hero.lead}</motion.p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`${REPO}#run-it-on-your-pc`} className="rounded-full bg-sky px-6 py-3 font-bold text-bg transition hover:brightness-110">{c.hero.cta1}</a>
            <Link to="/blog" className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-bold backdrop-blur transition hover:bg-white/10">{c.hero.cta2}</Link>
          </div>
          <ul className="mt-7 flex flex-wrap gap-2">{c.hero.status.map((s) => <li key={s.label}><Chip live={s.live}>{s.label}</Chip></li>)}</ul>
        </div>
        <PhoneMock />
      </div>
    </div>
  );
}
