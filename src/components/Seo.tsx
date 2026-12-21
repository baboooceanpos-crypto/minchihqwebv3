import { useEffect } from 'react';

const SITE_URL = 'https://minchihq.com';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export interface SeoProps {
  title: string;
  description: string;
  /** Path starting with "/" — combined with the canonical site URL. */
  path?: string;
  /** Path to the social preview image; defaults to the branded Minchi preview. */
  image?: string;
  /** Set to "noindex, nofollow" for pages that should not appear in search results (e.g. 404). */
  robots?: string;
  /** Optional JSON-LD structured data injected for this page. */
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function Seo({ title, description, path = '/', image, robots, structuredData }: SeoProps) {
  useEffect(() => {
    const canonical = `${SITE_URL}${path === '/' ? '' : path}`;
    const ogImage = image ? (image.startsWith('http') ? image : `${SITE_URL}${image}`) : DEFAULT_OG_IMAGE;

    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots ?? 'index, follow');
    upsertLink('canonical', canonical);

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:site_name', 'Minchi');
    upsertMeta('property', 'og:locale', 'en_US');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);

    // JSON-LD: remove the previous page's payload, then inject this page's.
    document.head.querySelectorAll('script[data-seo-jsonld]').forEach((el) => el.remove());
    if (structuredData) {
      const items = Array.isArray(structuredData) ? structuredData : [structuredData];
      items.forEach((data) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo-jsonld', '');
        script.textContent = JSON.stringify(data);
        document.head.appendChild(script);
      });
    }
  }, [title, description, path, image, robots, structuredData]);

  return null;
}
