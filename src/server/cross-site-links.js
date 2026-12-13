/** Apply the personal sites' navigation rule to rendered HTML, including shared components.
 * Relative links stay local. Absolute HTTP links to another host open a fresh browsing context.
 * This also runs during Astro prerendering, so it works without client JavaScript. */
export function openCrossSiteLinks(html, site) {
  const home = new URL(site);
  return html.replace(/<a\b[^>]*>/gi, tag => {
    const href = /\shref=(["'])(.*?)\1/i.exec(tag)?.[2];
    if (!href || !/^https?:\/\//i.test(href)) return tag;
    let url;
    try { url = new URL(href); } catch { return tag; }
    const clean = tag.replace(/\s+target=(["']).*?\1/gi, '');
    // Keep the current site on the current origin, including local review previews.
    if (url.host === home.host) return clean.replace(/\s+aria-description="Opens in a new tab"/gi, '').replace(/(\shref=)(["']).*?\2/i,
      (_match, prefix, quote) => prefix + quote + url.pathname + url.search + url.hash + quote);
    const safe = clean.replace(/\s+rel=(["']).*?\1/gi, '');
    const described = /\saria-(?:label|description)=(["'])[^"']*new tab[^"']*\1/i.test(safe);
    return safe.slice(0, -1) + (described ? '' : ' aria-description="Opens in a new tab"') + ' target="_blank" rel="noopener noreferrer">';
  });
}

/** Astro middleware factory; callers opt in with their production site URL. */
export function crossSiteLinks(site) {
  return async (_context, next) => {
    const response = await next();
    if (!response.headers.get('content-type')?.includes('text/html')) return response;
    const headers = new Headers(response.headers);
    headers.delete('content-length');
    return new Response(openCrossSiteLinks(await response.text(), site), {
      status: response.status, statusText: response.statusText, headers,
    });
  };
}
