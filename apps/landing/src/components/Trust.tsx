import { motion } from 'motion/react';
import { REPO } from '../content';
import { useLang } from '../lib/lang';
import { Check, Clock, Eyebrow, H2, Reveal, Section } from './ui';

export function Trust() {
  const { c } = useLang();
  const t = c.trust;
  const col = 'h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors';
  return (
    <Section id="trust">
      <Reveal><Eyebrow>{t.sub}</Eyebrow><H2>{t.title}</H2></Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <Reveal><motion.div whileHover={{ y: -4 }} className={`${col} hover:border-teal/40`}>
          <h3 className="text-xl font-bold">{t.todayTitle}</h3>
          <ul className="mt-4 space-y-3">{t.today.map((x) => <li key={x} className="flex gap-3"><Check /><span className="text-mute">{x}</span></li>)}</ul>
        </motion.div></Reveal>
        <Reveal delay={0.1}><motion.div whileHover={{ y: -4 }} className={`${col} hover:border-saf/40`}>
          <h3 className="text-xl font-bold">{t.plannedTitle}</h3>
          <ul className="mt-4 space-y-3">{t.planned.map((x) => <li key={x} className="flex gap-3"><Clock /><span className="text-mute">{x}</span></li>)}</ul>
        </motion.div></Reveal>
      </div>
      <Reveal className="mt-4">
        <div className="rounded-3xl border border-sky/30 bg-sky/[0.06] p-6 backdrop-blur">
          <h3 className="text-xl font-bold">{t.verifyTitle}</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-mute">{t.verify.map((x) => <li key={x}>{x}</li>)}</ul>
          <a href={REPO} className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-bold hover:bg-white/10">{t.repoLabel}: github.com/sammywasukundi/safroquest</a>
        </div>
      </Reveal>
    </Section>
  );
}
