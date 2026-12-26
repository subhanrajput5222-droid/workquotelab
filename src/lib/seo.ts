import type { RouteMeta } from './types';

const SITE_ORIGIN = 'https://www.workquotelab.online';

export function normalizeCanonicalPath(path: string): string {
  if (!path || path === '/') return '/';
  const cleaned = path.startsWith('/') ? path : `/${path}`;
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

export function updatePageSeo(meta: RouteMeta): void {
  const canonicalUrl = `${SITE_ORIGIN}${normalizeCanonicalPath(meta.canonicalPath)}`;
  document.title = meta.title;

  setMeta('name', 'description', meta.description);
  setMeta('name', 'robots', meta.noIndex ? 'noindex, follow' : 'index, follow');
  setMeta('property', 'og:title', meta.title);
  setMeta('property', 'og:description', meta.description);
  setMeta('property', 'og:url', canonicalUrl);
  setMeta('name', 'twitter:title', meta.title);
  setMeta('name', 'twitter:description', meta.description);

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  const existingLd = document.getElementById('wql-breadcrumb-ld');
  if (existingLd) existingLd.remove();

  if (meta.breadcrumbs && meta.breadcrumbs.length > 0) {
    const ld = document.createElement('script');
    ld.id = 'wql-breadcrumb-ld';
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: meta.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        item: `${SITE_ORIGIN}${normalizeCanonicalPath(crumb.path)}`,
      })),
    });
    document.head.appendChild(ld);
  }
}

function setMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}
