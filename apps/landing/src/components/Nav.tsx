import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { REPO } from '../content';
import { useLang } from '../lib/lang';
import { scrollToId } from '../lib/smooth';
import { Logo } from './ui';

const LINKS = ['game', 'map', 'platforms', 'trust', 'developers'] as const;
const IDS: Record<(typeof LINKS)[number], string> = { game: 'how', map: 'map', platforms: 'platforms', trust: 'trust', developers: 'developers' };

export function Nav() {
  const { c, lang, setLang } = useLang();
  const { pathname } = useLocation();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

  const go = (id: string) => {
    setOpen(false);
    if (pathname === '/') scrollToId(id);
    else { nav('/'); setTimeout(() => scrollToId(id), 120); }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight" aria-label="SafroQuest" onClick={() => setOpen(false)}>
          <Logo /><span>Safro<span className="text-teal">Quest</span></span>
        </Link>
        <nav className="ml-auto hidden items-center gap-6 text-sm text-mute lg:flex" aria-label="Main">
          {LINKS.map((k) => <button key={k} onClick={() => go(IDS[k])} className="transition hover:text-ink">{c.nav[k]}</button>)}
          <Link to="/blog" className="transition hover:text-ink">{c.nav.blog}</Link>
          <button onClick={() => go('faq')} className="transition hover:text-ink">{c.nav.faq}</button>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <button onClick={() => setLang(lang === 'en' ? 'fr' : 'en')} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold backdrop-blur hover:bg-white/10" aria-label="Language">{lang === 'en' ? 'FR' : 'EN'}</button>
          <a href={REPO} className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-bold backdrop-blur transition hover:bg-white/10 sm:inline-block">GitHub</a>
          <button onClick={() => setOpen((o) => !o)} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold lg:hidden" aria-expanded={open} aria-label={c.nav.menu}>{c.nav.menu}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 lg:hidden" aria-label="Mobile">
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-3">
              {LINKS.map((k) => <button key={k} onClick={() => go(IDS[k])} className="rounded-lg px-2 py-2.5 text-left text-mute hover:bg-white/5 hover:text-ink">{c.nav[k]}</button>)}
              <Link to="/blog" onClick={() => setOpen(false)} className="rounded-lg px-2 py-2.5 text-mute hover:bg-white/5 hover:text-ink">{c.nav.blog}</Link>
              <button onClick={() => go('faq')} className="rounded-lg px-2 py-2.5 text-left text-mute hover:bg-white/5 hover:text-ink">{c.nav.faq}</button>
              <a href={REPO} className="rounded-lg px-2 py-2.5 font-bold text-sky">GitHub</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
