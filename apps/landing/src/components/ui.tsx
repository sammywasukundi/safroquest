import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

/** Fades and slides content in when it scrolls into view. */
export function Reveal({ children, delay = 0, className = '', y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="40" fill="none" stroke="#38bdf8" strokeWidth="8" />
      <path d="M63 37C63 25 37 25 37 38C37 51 63 49 63 62C63 75 37 75 37 63" fill="none" stroke="#2dd4bf" strokeWidth="8" strokeLinecap="round" />
      <line x1="73" y1="73" x2="91" y2="91" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

export const Section = ({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) => (
  <section id={id} className={`relative mx-auto w-full max-w-6xl px-5 py-20 md:py-28 ${className}`}>{children}</section>
);

export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex w-fit items-center self-start rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-sky backdrop-blur">{children}</span>
);

export const H2 = ({ children }: { children: ReactNode }) => <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">{children}</h2>;

export const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-1 shrink-0"><path d="M5 12l5 5 9-10" /></svg>
);
export const Clock = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f2a413" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-1 shrink-0"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);

export const Chip = ({ live, children }: { live: boolean; children: ReactNode }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${live ? 'border-teal/40 bg-teal/10 text-teal' : 'border-saf/40 bg-saf/10 text-saf'}`}>
    <span className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-teal' : 'bg-saf'}`} />{children}
  </span>
);
