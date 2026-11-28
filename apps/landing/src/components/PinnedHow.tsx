import { useLayoutEffect, useRef } from 'react';
import { useLang } from '../lib/lang';
import { gsap } from '../lib/smooth';
import { Eyebrow, H2 } from './ui';

export function PinnedHow() {
  const { c } = useLang();
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    // Desktop with motion allowed: pin the section and cross-fade the three panels while scrolling.
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      el.classList.add('pinned');
      const panels = gsap.utils.toArray<HTMLElement>('[data-panel]', el);
      const steps = gsap.utils.toArray<HTMLElement>('[data-step]', el);
      gsap.set(panels.slice(1), { autoAlpha: 0, y: 40 });
      gsap.set(steps.slice(1), { opacity: 0.35 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top+=64', end: '+=220%', pin: true, scrub: 0.6 } });
      steps.forEach((_, i) => {
        if (i === 0) return;
        const at = i * 1.5 - 0.5;
        tl.to(panels[i - 1]!, { autoAlpha: 0, y: -40, duration: 1 }, at)
          .to(panels[i]!, { autoAlpha: 1, y: 0, duration: 1 }, at)
          .to(steps[i - 1]!, { opacity: 0.35, duration: 1 }, at)
          .to(steps[i]!, { opacity: 1, duration: 1 }, at);
      });
      tl.to({}, { duration: 0.6 });
      return () => { el.classList.remove('pinned'); };
    });
    return () => mm.revert();
  }, []);

  const h = c.how;
  const card = 'rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl shadow-2xl shadow-black/40';
  return (
    <div id="how" ref={root} className="relative mx-auto flex w-full max-w-6xl flex-col justify-center px-5 py-20 md:min-h-[calc(100vh-64px)] md:py-10">
      <Eyebrow>{h.title}</Eyebrow>
      <H2>{h.sub}</H2>
      <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
        <ol className="space-y-8">
          {h.steps.map((s) => (
            <li key={s.n} data-step className="flex gap-5">
              <span className="text-sm font-bold tabular-nums text-saf">{s.n}</span>
              <div><h3 className="text-2xl font-bold">{s.title}</h3><p className="mt-1 text-mute">{s.body}</p></div>
            </li>
          ))}
        </ol>
        <div className="panels space-y-5 md:space-y-0" aria-hidden="true">
          <div data-panel className={card}>
            <div className="text-xs font-bold uppercase tracking-widest text-sky">Learn</div>
            <div className="mt-3 text-xl font-bold">{h.learn.q}</div>
            <div className="mt-4 space-y-2 text-sm">
              {h.learn.opts.map((o, i) => <div key={o} className={`rounded-xl border px-3 py-2 ${i === 0 ? 'border-teal/60 bg-teal/10' : 'border-white/10'}`}>{o}{i === 0 ? ' ✓' : ''}</div>)}
            </div>
            <div className="mt-3 text-xs text-mute">{h.learn.source}</div>
          </div>
          <div data-panel className={card}>
            <div className="text-xs font-bold uppercase tracking-widest text-sky">Prove</div>
            <div className="mt-3 text-5xl font-bold text-teal">{h.prove.xp}</div>
            <div className="mt-2 font-bold">{h.prove.up}</div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-sky/20 text-lg">★</div>
              <div><div className="font-bold">{h.prove.badge}</div><div className="text-xs text-saf">{h.prove.soon}</div></div>
            </div>
          </div>
          <div data-panel className={card}>
            <div className="text-xs font-bold uppercase tracking-widest text-sky">Build</div>
            <div className="mt-3 text-sm text-mute">{h.build.task}</div>
            <div className="mt-2 rounded-xl border border-white/10 bg-white/5 p-3 text-lg font-bold">“{h.build.text}”</div>
            <div className="mt-4 inline-flex rounded-full border border-saf/40 bg-saf/10 px-3 py-1 text-xs font-bold text-saf">{h.build.review}</div>
            <div className="mt-3 text-sm text-mute">{h.build.soon}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
