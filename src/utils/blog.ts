import order from '../data/issueOrder.json';
import type { CollectionEntry } from 'astro:content';

export const BLOG_FORMAT_LABELS = {
  article: 'Статья',
  analysis: 'Разбор',
  case: 'Кейс',
  personal: 'Личное',
  series: 'Цикл',
} as const;

export type BlogFormat = keyof typeof BLOG_FORMAT_LABELS;

export function getBlogSlug(post: CollectionEntry<'blog'>) {
  return post.data.slug ?? post.id.replace(/^(ru|en)\//, '');
}

export function getBlogHref(post: CollectionEntry<'blog'>) {
  return `/blog/${getBlogSlug(post)}/`;
}

export function getBlogFormatLabel(format: BlogFormat) {
  return BLOG_FORMAT_LABELS[format];
}

const priority = new Map(order.map((slug, i) => [slug, i] as const));
export function byPublication(a:CollectionEntry<'blog'>,b:CollectionEntry<'blog'>) {
 const x=getBlogSlug(a), y=getBlogSlug(b)
 return b.data.date.valueOf()-a.data.date.valueOf()
   || (priority.get(x)??order.length)-(priority.get(y)??order.length)
   || (x<y?-1:x>y?1:0)
}
