import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { content, type Content, type Lang } from '../content';

interface LangCtx { lang: Lang; setLang: (l: Lang) => void; c: Content }
const Ctx = createContext<LangCtx | null>(null);

const initial = (): Lang => {
  try {
    const s = localStorage.getItem('sq.land.lang');
    if (s === 'en' || s === 'fr') return s;
  } catch { /* storage unavailable */ }
  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
};

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (l: Lang) => { setLangState(l); try { localStorage.setItem('sq.land.lang', l); } catch { /* ignore */ } };
  return <Ctx.Provider value={{ lang, setLang, c: content[lang] }}>{children}</Ctx.Provider>;
}
export const useLang = () => { const v = useContext(Ctx); if (!v) throw new Error('LangProvider missing'); return v; };
