import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { useLang } from '../lib/lang';
import { Eyebrow, H2, Reveal, Section } from './ui';

export function Faq() {
  const { c } = useLang();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq">
      <Reveal><Eyebrow>FAQ</Eyebrow><H2>{c.faq.title}</H2></Reveal>
      <div className="mt-10 space-y-3">
        {c.faq.items.map((it, i) => {
          const isOpen = open === i;
          return (
            <motion.div layout key={it.q} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur">
              <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold">
                {it.q}<motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="text-2xl leading-none text-sky">+</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}><p className="px-5 pb-5 text-mute">{it.a}</p></motion.div>)}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
