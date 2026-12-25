/**
 * Local content store — reads the JSON files produced by
 * `scripts/migrate-wp.mjs`. Files are shipped inside the bundle
 * (they're small text) via a static import of the index, plus
 * dynamic require of individual bodies.
 *
 * At runtime this is fully synchronous — no network calls, no WP
 * dependency — which is what makes the migrated site self-hosting.
 */

import { cleanExcerpt, cleanPostHtml } from './clean-html';
import { readContentFile } from './content-files';
import indexData from '@/content/index.json';
import { isNoindexPost } from '@/data/noindex-posts';
import { deriveKindAndRecipe } from './recipe-derive';
import { recipeFacts } from './recipe-extract';
import { categoriesFor } from './category-map';
import type { Post, PostSeo } from './content';

export interface LocalIndexEntry {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  heroImage: { src: string; alt: string } | null;
  wpCategorySlugs: string[];
  author: { name: string; avatar: string | null };
}

const INDEX: LocalIndexEntry[] = indexData as unknown as LocalIndexEntry[];
/** What the site lists: every post except the noindexed ones (see data/noindex-posts.ts). */
const LISTED: LocalIndexEntry[] = INDEX.filter((e) => !isNoindexPost(e.slug));

/** Every slug in the local store, listed or not; each still gets its page. */
export const LOCAL_SLUGS: string[] = INDEX.map((e) => e.slug);

/** Newest-first list of the posts the site lists: sitemaps, categories, related posts, feed. */
export function localIndex(): LocalIndexEntry[] {
  return LISTED;
}

/** Every post in the store, including the noindexed ones (for the admin). */
export function allIndexEntries(): LocalIndexEntry[] {
  return INDEX;
}

/** True if this slug has been migrated locally. */
export function hasLocalPost(slug: string): boolean {
  return INDEX.some((e) => e.slug === slug);
}

/** A post file as stored in src/content/posts/. */
export interface PostFile {
  slug: string;
  title: string;
  excerpt: string;
  html: string;
  wpCategorySlugs: string[];
  heroImage: { src: string; alt: string; width?: number; height?: number; title?: string; caption?: string } | null;
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  author: { name: string; avatar: string | null };
  seo?: PostSeo;
}

/** A stored post as the site renders it. */
export function postFromFile(data: PostFile): Post {
  const categories = categoriesFor(data.slug, data.title, data.wpCategorySlugs ?? []);
  const derived = deriveKindAndRecipe(data.slug, categories);
  const { kind } = derived;
  // Recipe times and servings only when the post states them.
  const recipe = derived.recipe ? { ...derived.recipe, ...recipeFacts(data.html) } : undefined;

  return {
    slug: data.slug,
    title: data.title,
    excerpt: cleanExcerpt(data.excerpt),
    html: cleanPostHtml(data.html, data.title),
    categories,
    heroImage: data.heroImage
      ? {
          src: data.heroImage.src,
          alt: data.heroImage.alt,
          width: data.heroImage.width,
          height: data.heroImage.height,
          title: data.heroImage.title,
          caption: data.heroImage.caption,
        }
      : undefined,
    publishedAt: data.publishedAt,
    updatedAt: data.updatedAt,
    readingMinutes: data.readingMinutes,
    author: {
      name: data.author.name,
      avatar: data.author.avatar ?? undefined,
    },
    source: 'mdx',
    kind,
    recipe,
    seo: data.seo,
  };
}

/** Read one full post from disk. */
export async function readLocalPost(slug: string): Promise<Post | null> {
  if (!hasLocalPost(slug)) return null;
  try {
    const raw = await readContentFile(`posts/${slug}.json`);
    if (!raw) return null;
    return postFromFile(JSON.parse(raw) as PostFile);
  } catch {
    return null;
  }
}

/** Build a lightweight Post from the index entry (no body). */
export function indexEntryToPost(e: LocalIndexEntry): Post {
  const categories = categoriesFor(e.slug, e.title, e.wpCategorySlugs ?? []);
  const { kind, recipe } = deriveKindAndRecipe(e.slug, categories);
  return {
    slug: e.slug,
    title: e.title,
    excerpt: cleanExcerpt(e.excerpt),
    html: '',
    categories,
    heroImage: e.heroImage
      ? { src: e.heroImage.src, alt: e.heroImage.alt }
      : undefined,
    publishedAt: e.publishedAt,
    updatedAt: e.updatedAt,
    readingMinutes: e.readingMinutes,
    author: {
      name: e.author.name,
      avatar: e.author.avatar ?? undefined,
    },
    source: 'mdx',
    kind,
    recipe,
  };
}
