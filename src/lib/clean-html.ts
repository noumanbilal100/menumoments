import { PRODUCT_IMAGES } from '@/data/product-images';

/**
 * Cleans migrated post HTML before it is rendered.
 *
 * Much of the content was pasted from ChatGPT/Gemini and still carries their
 * Tailwind utility classes ("flex", "w-fit", "absolute", "h-px w-px" …).
 * This site is built with Tailwind too, so those classes take effect inside
 * articles and break the layout — a stray `flex` wrapper turns every section
 * after a table into a narrow column. Only classes that belong to the content
 * itself (WordPress blocks, the old product-box plugin and the site's own
 * `mm-` article components) are kept.
 */
const CONTENT_CLASS = /^(wp-|wp_|align|size-|attachment|mmm-tools-|mm-|product-|cta-|has-|is-|aff-)/;

const ASIN_RE = /amazon\.[a-z.]+\/(?:[^"']*\/)?(?:dp|gp\/product)\/([A-Z0-9]{10})/i;
const PLACEHOLDER_SRC = /(<img\b[^>]*\bsrc=)(["'])\/img\/products\/[^"']+\2/i;

const AFFILIATE_LINK = /^https?:\/\/(?:[\w-]+\.)*(?:amazon\.[a-z.]+|amzn\.to|link\.amazon|a\.co)\//i;

/** Google requires paid links to be marked, or it can treat them as link spam. */
function markAffiliateLinks(html: string): string {
  return html.replace(/<a\b[^>]*>/gi, (tag) => {
    const href = tag.match(/\bhref=["']([^"']+)/i)?.[1];
    if (!href || !AFFILIATE_LINK.test(href)) return tag;
    return tag.replace(/\srel=(["'])[\s\S]*?\1/i, '').replace(/>$/, ' rel="sponsored nofollow noopener">');
  });
}

function photoUrl(asin: string): string | null {
  const src = PRODUCT_IMAGES[asin];
  return src ?? null;
}

function swapPlaceholder(fragment: string, asin: string | undefined): string {
  const url = asin && photoUrl(asin);
  return url ? fragment.replace(PLACEHOLDER_SRC, `$1$2${url}$2`) : fragment;
}

function plainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&[#a-z0-9]+;/gi, ' ')
    .replace(/[^a-z0-9]+/gi, ' ')
    .trim()
    .toLowerCase();
}

/** WordPress excerpts end in "… Read more"; that is a link label, not copy. */
export function cleanExcerpt(excerpt: string): string {
  return excerpt.replace(/\s*(?:…|&hellip;|\.\.\.)?\s*Read more\s*$/i, '…').trim();
}

/**
 * Removes markup that came along with pasted content and should never be
 * stored: foreign utility classes, empty spacer paragraphs and the tracking
 * tag AI chat tools add to the links they cite.
 */
export function stripPastedMarkup(html: string): string {
  return html
    .replace(/\sclass=(["'])([\s\S]*?)\1/gi, (_m, q: string, value: string) => {
      const kept = value.split(/\s+/).filter((c) => CONTENT_CLASS.test(c));
      return kept.length ? ` class=${q}${kept.join(' ')}${q}` : '';
    })
    // ChatGPT's page markup copied with the text: each answer is an <article>
    // inside the post, carrying data-turn, data-start and similar attributes.
    .replace(/<\/?article\b[^>]*>/gi, '')
    .replace(/\s(?:data-(?:turn|turn-id|turn-role|testid|scroll-anchor|start|end|message-author-role|message-id|message-model-slug|writing-block|is-last-node|is-only-node|col-size|sheets-root)|dir|tabindex)(?:=(["'])[\s\S]*?\1)?(?=[\s/>])/gi, '')
    .replace(/<h([1-6])\b[^>]*>(?:\s|&nbsp;|<br\s*\/?>|<(?:strong|b|em|span)\b[^>]*>\s*<\/(?:strong|b|em|span)>)*<\/h\1>/gi, '')
    .replace(/<p>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, '')
    // Links that lead nowhere: AI chat tools drop the href of a cited link,
    // and some posts kept "#" placeholders. Search engines report them as
    // uncrawlable, so keep the words and drop the link. Anchors with an id
    // or name are jump targets and stay.
    .replace(/<a\b(?![^>]*\b(?:id|name)=)(?:(?![^>]*\bhref=)|(?=[^>]*\bhref=(["'])#\1))[^>]*>([\s\S]*?)<\/a>/gi, '$2')
    .replace(/\?utm_source=(?:chatgpt\.com|openai)(["'])/gi, '$1')
    .replace(/\?utm_source=(?:chatgpt\.com|openai)&(?:amp;)?/gi, '?')
    .replace(/&(?:amp;)?utm_source=(?:chatgpt\.com|openai)/gi, '');
}

export function cleanPostHtml(html: string, title?: string): string {
  let out = markAffiliateLinks(stripPastedMarkup(html));

  // The page template already renders the title as the only <h1>. A body
  // <h1> that repeats it is dropped; any other one becomes a section heading.
  const titleText = title ? plainText(title) : '';
  out = out.replace(/<h1\b([^>]*)>([\s\S]*?)<\/h1>/gi, (_m, attrs: string, inner: string) =>
    titleText && plainText(inner) === titleText ? '' : `<h2${attrs}>${inner}</h2>`,
  );

  if (!out.includes('/img/products/')) return out;

  // Placeholder inside a product link: the link names the product.
  out = out.replace(
    // Some product boxes put a <br /> between the link and its image.
    /<a\b[^>]*\bhref=(["'])([^"']+)\1[^>]*>\s*(?:<br\s*\/?>\s*)*<img\b[^>]*>/gi,
    (frag, _q, href: string) => swapPlaceholder(frag, href.match(ASIN_RE)?.[1]),
  );
  // Placeholder in a comparison-table row: the row's buy link names it.
  out = out.replace(/<tr\b[\s\S]*?<\/tr>/gi, (row) =>
    row.includes('/img/products/') ? swapPlaceholder(row, row.match(ASIN_RE)?.[1]) : row,
  );

  return out;
}
