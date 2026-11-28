import { marked } from 'marked';
import type { Lang } from '../content';

export interface Post { slug: string; lang: Lang; title: string; date: string; tags: string[]; excerpt: string; html: string; minutes: number }

const files = import.meta.glob('../posts/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function parse(path: string, raw: string): Post | null {
  const m = path.match(/\/(?:\d+-)?([^/]+)\.(en|fr)\.md$/);
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m || !fm) return null;
  const meta: Record<string, string> = {};
  for (const line of fm[1]!.split('\n')) { const i = line.indexOf(':'); if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim(); }
  const body = fm[2]!;
  return {
    slug: m[1]!, lang: m[2] as Lang, title: meta.title ?? m[1]!, date: meta.date ?? '', excerpt: meta.excerpt ?? '',
    tags: (meta.tags ?? '').split(',').map((t) => t.trim()).filter(Boolean),
    html: marked.parse(body, { async: false }) as string,
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
  };
}

const all = Object.entries(files).map(([p, r]) => parse(p, r)).filter((p): p is Post => p !== null).sort((a, b) => b.date.localeCompare(a.date));
export const postsFor = (lang: Lang) => all.filter((p) => p.lang === lang);
export const findPost = (slug: string, lang: Lang) => all.find((p) => p.slug === slug && p.lang === lang) ?? all.find((p) => p.slug === slug);
