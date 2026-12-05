import { useEffect, useState } from 'react';
import { useLang } from '../lib/lang';
import { scrollToTop } from '../lib/smooth';

const SHOW_AFTER = 400;

export function ScrollToTop() {
  const { c } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > SHOW_AFTER);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={c.nav.toTop}
      title={c.nav.toTop}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-sky/40 bg-bg/90 text-sky shadow-lg shadow-black/30 backdrop-blur transition duration-200 hover:-translate-y-1 hover:bg-sky hover:text-bg focus-visible:outline-offset-4 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  );
}
