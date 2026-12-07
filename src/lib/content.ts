import { offices, officeById, site } from '../data/site';

export type Post = {
  slug: string;
  title: string;
  date: string | null;
  categories: { slug: string; title: string }[];
  image: { src: string; width?: string; height?: string } | null;
  excerpt: string;
  html: string;
};

const both = offices.map(o => `${o.phone} (${o.name})`).join(' or ');

// Migrated copy stores office phone numbers as tokens so one change in
// src/data/site.ts updates every page.
export const renderTokens = (html: string) =>
  html
    .replace(/\{\{phone:(\w+)\}\}/g, (_, id) => (id === 'main' ? both : officeById(id).phone))
    .replace(/\{\{tel:(\w+)\}\}/g, (_, id) => `tel:${(id === 'main' ? offices[0] : officeById(id)).tel}`)
    // The source mixes two addresses; the practice's contact address is the one in site data.
    .replace(/info@mydentisttucson\.com/g, site.email);

// Visible headings use Title Case: the first letter of every word is capitalised.
export const titleCase = (text: string) =>
  text.replace(/(^|[\s\-–—(“"/])([a-z])/g, (_, lead, ch) => lead + ch.toUpperCase());

const modules = import.meta.glob<{ default: Post }>('../content/posts/*.json', { eager: true });
export const posts: Post[] = Object.values(modules)
  .map(m => ({ ...m.default, title: titleCase(m.default.title) }))
  .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '') || a.title.localeCompare(b.title));

export const categories = (() => {
  const map = new Map<string, { slug: string; title: string; posts: Post[] }>();
  for (const post of posts) for (const c of post.categories) {
    if (!map.has(c.slug)) map.set(c.slug, { slug: c.slug, title: c.title, posts: [] });
    map.get(c.slug)!.posts.push(post);
  }
  return [...map.values()].sort((a, b) => a.title.localeCompare(b.title));
})();

export const formatDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/Phoenix' }) : '';


export type Page = {
  name: string;
  slug: string;
  path: string;
  h1: string;
  role: string;
  metaTitle: string;
  metaDescription: string;
  image: { src: string; alt: string } | null;
  html: string;
  faqs: { q: string; a: string }[];
  origin: string;
};
const pageModules = import.meta.glob<{ default: Page }>('../content/pages/*.json', { eager: true });
export const pages: Page[] = Object.values(pageModules).map(m => m.default);
export const getPage = (name: string) => pages.find(p => p.name === name);
export const pagesIn = (prefix: string) => pages.filter(p => p.name.startsWith(prefix + '__'));

// Visible headings use Title Case; body prose is left as written.
export const titleCaseHeadings = (html: string) =>
  html.replace(/<(h[2-4])>([\s\S]*?)<\/\1>/g, (_, tag, inner) => `<${tag}>${inner.replace(/(^|>)([^<]+)/g, (__: string, lead: string, text: string) => lead + titleCase(text))}</${tag}>`);

export const renderBody = (html: string) => titleCaseHeadings(renderTokens(html)).replace(/<figure>\s*<\/figure>\s*/g, '');

// Split migrated copy into sections at each H2 so templates can drop or restyle one.
export const sections = (html: string) => {
  const parts = html.split(/(?=<h2>)/g).map(part => part.trim()).filter(Boolean);
  return parts.map(part => {
    const m = part.match(/^<h2>([\s\S]*?)<\/h2>/);
    return { heading: m ? m[1].replace(/<[^>]+>/g, '') : '', html: part };
  });
};

export const pageTitle = (page: Page, fallback: string) => {
  const base = (page.metaTitle || fallback).replace(/\s*[-|–]\s*Stratman Family Dentistry\s*$/i, '').trim();
  return `${titleCase(base)} | Stratman Family Dentistry`;
};
