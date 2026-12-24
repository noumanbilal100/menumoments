/**
 * Posts kept online but out of search and out of the site's own listings.
 *
 * These are off the site's topic (food and cooking): Google judges a site's
 * content as a whole, and pages far from its subject weigh the rest down.
 * Each one still opens at its address, with a noindex tag, but it is left
 * out of the sitemaps, category and hub pages, related posts, Read next
 * boxes, the feed and llms.txt, so the site no longer points at it.
 *
 * Decided with the owner on 2026-11-10. Remove a slug to bring a post back.
 * On 2026-12-24 the owner had the five posts that were here (sugar wax,
 * tallow lotion, breast-milk soap, bug spray, IEP goals) deleted outright.
 */
export const NOINDEX_POSTS = new Set<string>([]);

export function isNoindexPost(slug: string): boolean {
  return NOINDEX_POSTS.has(slug);
}
