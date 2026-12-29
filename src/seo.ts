/* ===== SEO: one place for every page's title, description, social tags and structured data =====
 * Used in two places:
 *   - at build time by scripts/prerender.mjs (via src/entry-server.tsx) to write each page's <head>
 *   - in the browser by useSeo() (components/Layout.tsx) to update <head> on client-side navigation
 */
import { useEffect } from 'react';
import { POSTS, getPost } from './data/blog';
import { FAQ_GROUPS } from './data/faq';

/** Production domain: canonical URLs, sitemap and social tags point here */
export const SITE_URL = 'https://majestic1carwash.com';
export const SITE_NAME = 'Majestic1 Carwash';
const DEFAULT_IMAGE = '/assets/orig/p_bmw.jpg';
const WEB = (n: string) => `/assets/web/${n}.jpg`;

export interface PageMeta {
  path: string;
  title: string; // full <title>
  description: string;
  image: string; // site-relative
  type: 'website' | 'article';
  noindex?: boolean;
  jsonLd?: object[];
}

interface PageDef { title: string; crumb?: string; description: string; image?: string }

const HOME_TITLE = 'Majestic1 Carwash | Hand Car Wash & Detailing Near You · NSW, QLD & VIC';

/** Static routes (keep in sync with App.tsx) */
export const PAGES: Record<string, PageDef> = {
  '/': {
    title: HOME_TITLE,
    description: 'Majestic1 Carwash: hand car wash & detailing near you. 8 locations across NSW, QLD and VIC including Salamander Bay, East Maitland, Forster, Dubbo, Goulburn, Bundaberg, Hervey Bay and Craigieburn. Open 7 days. Book online.',
  },
  '/about': { title: 'About Us', description: 'Majestic1 Carwash hand washes and details every car by hand, with 50+ trained technicians across 8 locations in NSW, QLD and VIC.', image: WEB('about-hero') },
  '/packages': { title: 'Car Wash & Detailing Packages', crumb: 'Packages', description: 'Hand car wash and detailing packages from Majestic1 Carwash: Express Wash, Top Seller Wash, Hand Polish, Mini Detail, Interior Detail, Showroom Detail, Paint Protection and Gtechniq ceramic coating.', image: WEB('packages-hero') },
  '/prices': { title: 'Car Wash Prices', crumb: 'Prices', description: 'Majestic1 Carwash price list: hand washes from $35, detailing from $149 and full Showroom details from $350. One menu at every store, priced for sedans, SUVs and 4WDs.', image: WEB('prices-hero') },
  '/compare': { title: 'Compare Packages', description: 'Compare Majestic1 Carwash packages side by side: what each wash and detail includes, prices by vehicle size, and approximate times.', image: WEB('compare-hero') },
  '/ceramic': { title: 'Gtechniq Ceramic Coating', crumb: 'Ceramic coating', description: 'Gtechniq ceramic coating applied by accredited technicians at Majestic1 Carwash. 9H protection on paint and wheels, up to 5 years, with full paint correction first.', image: WEB('ceramic-hero') },
  '/reviews': { title: 'Customer Reviews', crumb: 'Reviews', description: 'What drivers say about Majestic1 Carwash. Read and write reviews on Google and Trustpilot.', image: WEB('reviews-hero') },
  '/our-work': { title: 'Our Work', description: 'Real work from Majestic1 Carwash wash bays: snow foam, hand-washed wheels, engine bay detailing and before-and-after results.', image: WEB('work-hero') },
  '/locations': { title: 'Car Wash Locations', crumb: 'Locations', description: 'Majestic1 Carwash locations: Salamander Bay, East Maitland (Greenhills), Forster, Dubbo, Goulburn, Bundaberg, Hervey Bay and Craigieburn. Open 7 days.', image: WEB('locations-hero') },
  '/blog': { title: 'Car Care Blog', crumb: 'Blog', description: 'Car care tips from the Majestic1 Carwash team: detailing guides, paint care, ceramic coating, seasonal advice and local guides.', image: WEB('blog-hero') },
  '/faq': { title: 'FAQ', description: 'Answers to common questions about Majestic1 Carwash: services, timing, prices, booking, memberships and Gtechniq ceramic coating.', image: WEB('faq-hero') },
};

/** Every indexable URL (used for prerendering and the sitemap) */
export const ROUTES: string[] = [...Object.keys(PAGES), ...POSTS.map(p => '/blog/' + p.slug)];

/**
 * 301 redirects from the old WordPress site's URLs, so links and search rankings carry over.
 * Written into staticwebapp.config.json at build time (scripts/prerender.mjs). First match wins,
 * and a trailing "*" matches any suffix.
 */
export const REDIRECTS: [string, string][] = [
  // old blog posts that now live under /blog/
  ...POSTS.filter(p => p.source).map(p => [new URL(p.source!).pathname.replace(/\/$/, ''), '/blog/' + p.slug] as [string, string]),
  ['/about-us', '/about'],
  ['/blogs', '/blog'],
  ['/category/*', '/blog'],
  ['/author/*', '/about'],
  ['/team-member/*', '/about'],
  ['/book-now', '/#book'],
  ['/pricing', '/prices'],
  ['/services-packages', '/packages'],
  ['/services', '/packages'],
  ['/service/*', '/packages'],
  ['/service-category/*', '/packages'],
  ['/express-wash', '/packages'],
  ['/gifts-vouchers', '/'],
  ['/qld', '/locations'],
  ['/car-wash-is-best-to-keep-brand-new-car', '/blog'],
  ['/car-wash-*', '/locations'], // old store pages: /car-wash-dubbo/, /car-wash-greenhills/ ...
  ['/get-the-introduction-to-different-types-of-car-washes', '/blog'],
  ['/prevention-measures-provide-for-a-car-air-conditioner', '/blog'],
  ['/the-different-types-of-exterior-car-washes', '/blog'],
  ['/types-of-car-services-you-need-for-the-long', '/blog'],
  ['/we-provides-best-interior-car-service', '/blog'],
];

const abs = (path: string) => SITE_URL + (path === '/' ? '/' : path);
const fullTitle = (t: string) => (t.includes(SITE_NAME) ? t : `${t} | ${SITE_NAME}`);
const ORG = { '@id': SITE_URL + '/#org' };

function breadcrumbs(items: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'] as [string, string], ...items].map(([name, path], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: abs(path),
    })),
  };
}

/** "Sep 2026" -> "2026-09-01" */
function isoMonth(d: string) {
  const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const m = /^([A-Za-z]{3})\w*\s+(\d{4})$/.exec(d.trim());
  const i = m ? months.indexOf(m[1].toLowerCase()) : -1;
  return i >= 0 ? `${m![2]}-${String(i + 1).padStart(2, '0')}-01` : undefined;
}

export const NOT_FOUND: PageMeta = {
  path: '/404', title: fullTitle('Page not found'), description: 'Sorry, we couldn’t find that page.',
  image: DEFAULT_IMAGE, type: 'website', noindex: true,
};

export function getMeta(rawPath: string): PageMeta {
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : '/';
  const page = PAGES[path];

  if (page) {
    const jsonLd: object[] = [];
    if (path !== '/') jsonLd.push(breadcrumbs([[page.crumb ?? page.title, path]]));
    if (path === '/faq') {
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ_GROUPS.flatMap(g => g[2]).map(([q, a]) => ({
          '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      });
    }
    return { path, title: fullTitle(page.title), description: page.description, image: page.image ?? DEFAULT_IMAGE, type: 'website', jsonLd };
  }

  const m = /^\/blog\/([^/]+)$/.exec(path);
  const post = m ? getPost(m[1]) : undefined;
  if (post) {
    const published = isoMonth(post.date);
    return {
      path,
      title: fullTitle(post.title),
      description: post.excerpt,
      image: post.img,
      type: 'article',
      jsonLd: [
        breadcrumbs([['Blog', '/blog'], [post.title, path]]),
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          image: abs(post.img),
          ...(published ? { datePublished: published } : {}),
          author: { '@type': 'Organization', name: SITE_NAME, ...ORG },
          publisher: { '@type': 'Organization', name: SITE_NAME, ...ORG, logo: { '@type': 'ImageObject', url: abs('/assets/orig/logo.png') } },
          mainEntityOfPage: abs(path),
          articleSection: post.cat,
        },
      ],
    };
  }

  return NOT_FOUND;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const json = (o: object) => JSON.stringify(o).replace(/</g, '\\u003c');

/** Page-specific head tags (each carries data-seo so the browser can swap them on navigation) */
export function headTags(meta: PageMeta): string {
  const url = abs(meta.path);
  const img = abs(meta.image);
  const t = [
    `<meta data-seo name="description" content="${esc(meta.description)}">`,
    meta.noindex ? `<meta data-seo name="robots" content="noindex, follow">` : `<link data-seo rel="canonical" href="${esc(url)}">`,
    `<meta data-seo property="og:type" content="${meta.type}">`,
    `<meta data-seo property="og:title" content="${esc(meta.title)}">`,
    `<meta data-seo property="og:description" content="${esc(meta.description)}">`,
    `<meta data-seo property="og:url" content="${esc(url)}">`,
    `<meta data-seo property="og:image" content="${esc(img)}">`,
    `<meta data-seo name="twitter:card" content="summary_large_image">`,
    `<meta data-seo name="twitter:title" content="${esc(meta.title)}">`,
    `<meta data-seo name="twitter:description" content="${esc(meta.description)}">`,
    `<meta data-seo name="twitter:image" content="${esc(img)}">`,
    ...(meta.jsonLd ?? []).map(o => `<script data-seo type="application/ld+json">${json(o)}</script>`),
  ];
  return t.join('\n');
}

/** Full <title> element */
export const titleTag = (meta: PageMeta) => `<title>${esc(meta.title)}</title>`;

/** Browser: keep <head> in sync with the current route */
export function useSeo(pathname: string) {
  useEffect(() => {
    const meta = getMeta(pathname);
    document.title = meta.title;
    document.head.querySelectorAll('[data-seo]').forEach(el => el.remove());
    document.head.insertAdjacentHTML('beforeend', headTags(meta));
  }, [pathname]);
}
