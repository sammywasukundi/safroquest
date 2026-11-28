import NumberFlow from '@number-flow/react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { useLang } from '../lib/lang';
import { Eyebrow, H2, Reveal, Section } from './ui';

export function Numbers() {
  const { c } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '-120px' });
  const [open, setOpen] = useState(false);
  return (
    <Section id="numbers">
      <Reveal><Eyebrow>{c.numbers.title}</Eyebrow><H2>{c.numbers.sub}</H2></Reveal>
      <div ref={ref} className="mt-12 grid gap-4 md:grid-cols-3">
        {c.numbers.items.map((it, i) => (
          <Reveal key={it.label} delay={i * 0.1}>
            <motion.div whileHover={{ y: -6 }} className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-colors hover:border-sky/40">
              <div className="text-7xl font-bold tracking-tighter md:text-8xl"><NumberFlow value={seen ? it.value : 0} /></div>
              <div className="mt-3 text-lg font-bold">{it.label}</div>
              <div className="text-sm text-mute">{it.hint}</div>
            </motion.div>
          </Reveal>
        ))}
      </div>
      <motion.div layout className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
        <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between px-6 py-5 text-left text-sm font-bold uppercase tracking-widest text-mute hover:text-ink">
          {c.numbers.measuredTitle}<motion.span animate={{ rotate: open ? 45 : 0 }} className="text-2xl leading-none">+</motion.span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              <dl className="grid gap-6 px-6 pb-6 md:grid-cols-3">
                {c.numbers.measured.map((m) => (<div key={m.k}><dt className="font-bold">{m.k}</dt><dd className="mt-1 text-sm text-mute">{m.v}</dd></div>))}
              </dl>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
