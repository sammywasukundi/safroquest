import { REPO } from '../content';
import { useLang } from '../lib/lang';
import { Reveal, Section } from './ui';

export function Cta() {
  const { c } = useLang();
  return (
    <Section>
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-10 text-center backdrop-blur md:p-16">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-saf/20 blur-[100px]" />
          <h2 className="relative text-4xl font-bold tracking-tight md:text-6xl">{c.cta.title}</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-mute">{c.cta.body}</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <a href={REPO} className="rounded-full bg-sky px-6 py-3 font-bold text-bg hover:brightness-110">{c.cta.primary}</a>
            <a href={`${REPO}/issues`} className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-bold hover:bg-white/10">{c.cta.secondary}</a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
