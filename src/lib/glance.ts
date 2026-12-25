/**
 * The "at a glance" box: the short answer a reader came for (happy hour
 * times, prices, where it is served). A post marks it with
 * `<div class="mm-glance">…</div>`, holding no nested <div>, and the page
 * shows it right under the title, ahead of the hero image and the ads.
 */
const GLANCE = /<div class="mm-glance">[\s\S]*?<\/div>/;

/** The glance box and the body without it; `null` when the post has none. */
export function splitGlance(html: string): [string | null, string] {
  const m = GLANCE.exec(html);
  if (!m) return [null, html];
  return [m[0], (html.slice(0, m.index) + html.slice(m.index + m[0].length)).trim()];
}
