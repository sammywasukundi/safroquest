import { Link } from 'react-router-dom';
import { DOCS, REPO } from '../content';
import { useLang } from '../lib/lang';
import { Logo } from './ui';

export function Footer() {
  const { c } = useLang();
  const f = c.footer;
  const a = 'text-mute hover:text-ink';
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div><div className="flex items-center gap-2 text-lg font-bold"><Logo size={26} /><span>Safro<span className="text-teal">Quest</span></span></div><p className="mt-3 max-w-xs text-sm text-mute">{f.note}</p></div>
        <div><h4 className="text-sm font-bold">{f.project}</h4><ul className="mt-3 space-y-2 text-sm"><li><a className={a} href={REPO}>GitHub</a></li><li><a className={a} href={`${REPO}#readme`}>{f.readme}</a></li><li><a className={a} href={`${REPO}/issues`}>{f.issues}</a></li><li><Link className={a} to="/blog">{c.nav.blog}</Link></li></ul></div>
        <div><h4 className="text-sm font-bold">{f.resources}</h4><ul className="mt-3 space-y-2 text-sm"><li><a className={a} href={DOCS('TESTING.md')}>{c.dev.docs[0]!.label}</a></li><li><a className={a} href={DOCS('WALLETS.md')}>{c.dev.docs[1]!.label}</a></li><li><a className={a} href={DOCS('WALLET-VERIFICATION.md')}>{c.dev.docs[2]!.label}</a></li></ul></div>
        <div><h4 className="text-sm font-bold">{f.legal}</h4><ul className="mt-3 space-y-2 text-sm"><li><a className={a} href={`${REPO}/blob/main/LICENSE`}>{f.license}</a></li><li className="text-mute">{f.rights}</li></ul></div>
      </div>
    </footer>
  );
}
