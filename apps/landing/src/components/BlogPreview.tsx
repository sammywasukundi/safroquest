import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { postsFor } from '../lib/blog';
import { useLang } from '../lib/lang';
import { Eyebrow, H2, Reveal, Section } from './ui';

export function PostCard({ slug, title, excerpt, date, minutes }: { slug: string; title: string; excerpt: string; date: string; minutes: number }) {
  const { c, lang } = useLang();
  return (
    <Link to={`/blog/${slug}`} className="block h-full">
      <motion.article whileHover={{ y: -6 }} className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors hover:border-sky/40">
        <div className="text-xs font-bold text-saf">{new Date(date).toLocaleDateString(lang, { dateStyle: 'medium' })} · {minutes} {c.blog.min}</div>
        <h3 className="mt-2 text-xl font-bold leading-snug">{title}</h3>
        <p className="mt-2 flex-1 text-mute">{excerpt}</p>
        <span className="mt-4 text-sm font-bold text-sky">{c.blog.read} →</span>
      </motion.article>
    </Link>
  );
}

export function BlogPreview() {
  const { c, lang } = useLang();
  const posts = postsFor(lang).slice(0, 3);
  return (
    <Section id="blog">
      <Reveal><Eyebrow>{c.blog.sub}</Eyebrow><H2>{c.blog.title}</H2></Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {posts.map((p, i) => <Reveal key={p.slug} delay={i * 0.08} className="h-full"><PostCard {...p} /></Reveal>)}
      </div>
      <Reveal className="mt-8"><Link to="/blog" className="inline-flex rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold backdrop-blur hover:bg-white/10">{c.blog.all} →</Link></Reveal>
    </Section>
  );
}
