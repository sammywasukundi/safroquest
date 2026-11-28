import { useState } from 'react';
import { DOCS, REPO } from '../content';
import { useLang } from '../lib/lang';
import { Eyebrow, H2, Reveal, Section } from './ui';

export function Developers() {
  const { c } = useLang();
  const d = c.dev;
  const [copied, setCopied] = useState(false);
  const copy = async () => { await navigator.clipboard.writeText(d.terminal).catch(() => undefined); setCopied(true); setTimeout(() => setCopied(false), 1600); };
  return (
    <Section id="developers">
      <Reveal><Eyebrow>{d.sub}</Eyebrow><H2>{d.title}</H2></Reveal>
      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-[1.2fr_.8fr]">
        <Reveal className="min-w-0">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0d131b]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <div className="flex gap-1.5" aria-hidden="true"><i className="h-3 w-3 rounded-full bg-white/15" /><i className="h-3 w-3 rounded-full bg-white/15" /><i className="h-3 w-3 rounded-full bg-white/15" /></div>
              <button onClick={() => void copy()} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold hover:bg-white/10" aria-live="polite">{copied ? d.copied : d.copy}</button>
            </div>
            <pre className="overflow-x-auto p-5 text-sm leading-7 text-teal"><code>{d.terminal.split('\n').map((l) => `$ ${l}`).join('\n')}</code></pre>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0">
          <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
            <h3 className="text-xl font-bold">{d.docsTitle}</h3>
            <ul className="mt-4 space-y-2">{d.docs.map((x) => <li key={x.file}><a className="text-sky underline-offset-4 hover:underline" href={DOCS(x.file)}>{x.label} →</a></li>)}</ul>
            <a href={REPO} className="mt-5 inline-block text-sm font-bold text-mute hover:text-ink">GitHub →</a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
