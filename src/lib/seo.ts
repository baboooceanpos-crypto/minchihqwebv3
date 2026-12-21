import type { SeoProps } from '../components/Seo';

export const SITE_URL = 'https://minchihq.com';
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Minchi',
  legalName: 'Keenfor (Pvt) Ltd',
  url: SITE_URL,
  logo: `${SITE_URL}/Minchi_Logo.png`,
  description:
    'Minchi is a connected business management and technology ecosystem combining management, people, technology and professional expertise.',
  sameAs: [
    'https://facebook.com/minchihq',
    'https://instagram.com/minchihq',
    'https://linkedin.com/company/minchihq',
    'https://tiktok.com/@minchihqlk',
    'https://youtube.com/@minchihq',
  ],
};

export const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Minchi',
  url: SITE_URL,
  publisher: { '@type': 'Organization', name: 'Keenfor (Pvt) Ltd', url: SITE_URL },
};

export function webPageSchema(name: string, path: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    isPartOf: { '@type': 'WebSite', name: 'Minchi', url: SITE_URL },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

/** Base schemas every page carries: the Organization and the WebSite. */
export function baseSchemas(): Record<string, unknown>[] {
  return [organizationSchema, webSiteSchema];
}

export type PageSeoProps = Pick<SeoProps, 'title' | 'description' | 'path' | 'robots' | 'structuredData'>;
