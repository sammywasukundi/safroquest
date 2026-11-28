import { motion } from 'motion/react';
import { useLang } from '../lib/lang';
import { Chip, Eyebrow, H2, Reveal, Section } from './ui';

export function Platforms() {
  const { c } = useLang();
  return (
    <Section id="platforms">
      <Reveal><Eyebrow>{c.platforms.sub}</Eyebrow><H2>{c.platforms.title}</H2></Reveal>
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {c.platforms.items.map((p, i) => (
          <li key={p.name}>
            <Reveal delay={i * 0.08} className="h-full">
              <motion.div whileHover={{ y: -6 }} className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors hover:border-sky/40">
                <div className="flex items-start justify-between gap-3"><h3 className="text-xl font-bold">{p.name}</h3><Chip live={p.live}>{p.live ? c.platforms.live : c.platforms.planned}</Chip></div>
                <p className="mt-3 text-mute">{p.body}</p>
              </motion.div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
