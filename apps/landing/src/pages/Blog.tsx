import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { PostCard } from '../components/BlogPreview';
import { Eyebrow, Section } from '../components/ui';
import { findPost, postsFor } from '../lib/blog';
import { useLang } from '../lib/lang';

export function BlogIndex() {
  const { c, lang } = useLang();
  const posts = postsFor(lang);
  return (
    <Section>
      <Eyebrow>{c.blog.sub}</Eyebrow>
      <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-6xl">{c.blog.title}</h1>
      {posts.length === 0 ? <p className="mt-8 text-mute">{c.blog.empty}</p> : (
        <div className="mt-10 grid gap-4 md:grid-cols-2">{posts.map((p) => <PostCard key={p.slug} {...p} />)}</div>
      )}
    </Section>
  );
}

export function BlogPost() {
  const { slug = '' } = useParams();
  const { c, lang } = useLang();
  const post = findPost(slug, lang);
  if (!post) return <Section><p className="text-mute">{c.blog.empty}</p><Link to="/blog" className="text-sky">{c.blog.back}</Link></Section>;
  return (
    <motion.article initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl px-5 py-16">
      <Link to="/blog" className="text-sm font-bold text-sky">← {c.blog.back}</Link>
      <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl">{post.title}</h1>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-mute">
        <span>{new Date(post.date).toLocaleDateString(lang, { dateStyle: 'long' })}</span><span>·</span><span>{post.minutes} {c.blog.min}</span>
        {post.tags.map((t) => <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-bold">{t}</span>)}
      </div>
      <div className="prose-sq mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />
    </motion.article>
  );
}
