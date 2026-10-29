// Monta o <head> de cada página a partir das props do <SEO>. A mesma função
// roda na pré-renderização (gera o HTML estático) e no navegador (atualiza o
// <head> na navegação SPA), então os dois sempre concordam.

import {
  absoluteUrl,
  ADDRESS,
  CONTACT,
  DEFAULT_OG_IMAGE,
  DIRECTOR,
  DIRECTOR_ID,
  LOGO,
  OG_LOCALE,
  ORGANIZATION_DESCRIPTION,
  ORGANIZATION_ID,
  SITE_ALTERNATE_NAME,
  SITE_LANGUAGE,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
} from './site';

export type JsonLdNode = Record<string, unknown>;

export interface BreadcrumbItem {
  name: string;
  /** Caminho do item. O último item (página atual) pode omitir. */
  path?: string;
}

export interface ArticleMeta {
  publishedTime: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
}

export interface HeadInput {
  title: string;
  description: string;
  canonicalUrl?: string;
  schemaJson?: JsonLdNode | JsonLdNode[];
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  article?: ArticleMeta;
}

export interface HeadTag {
  tag: 'meta' | 'link' | 'script';
  attrs: Record<string, string>;
  /** Conteúdo de <script type="application/ld+json">. */
  json?: string;
}

export interface HeadData {
  title: string;
  description: string;
  /** URL canônica absoluta ('' em páginas noindex). */
  canonical: string;
  noindex: boolean;
  tags: HeadTag[];
  jsonLd: JsonLdNode | null;
}

const BRAND_SUFFIX = ` | ${SITE_NAME}`;
/** Acima disso o Google costuma cortar o título; o nome do site sai antes. */
export const MAX_TITLE_LENGTH = 60;

export const composeTitle = (title: string): string => {
  if (title.includes(SITE_NAME)) return title;
  const full = `${title}${BRAND_SUFFIX}`;
  return full.length <= MAX_TITLE_LENGTH ? full : title;
};

/** Canônica absoluta sem barra final; a raiz fica "https://futuristasdelaradio.com/". */
export const canonicalFor = (pathOrUrl: string): string => {
  const url = new URL(absoluteUrl(pathOrUrl));
  const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : '/';
  return `${SITE_URL}${path}`;
};

export const organizationNode = (): JsonLdNode => ({
  '@type': 'EducationalOrganization',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAME,
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: absoluteUrl(LOGO.path),
    width: LOGO.width,
    height: LOGO.height,
  },
  image: absoluteUrl(LOGO.path),
  description: ORGANIZATION_DESCRIPTION,
  email: CONTACT.email,
  telephone: CONTACT.telephone,
  // Aulas 100% online: só o país, sem endereço de rua.
  address: { '@type': 'PostalAddress', ...ADDRESS },
  areaServed: [
    { '@type': 'Country', name: 'Venezuela' },
    { '@type': 'Place', name: 'Latinoamérica' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'admissions',
    telephone: CONTACT.telephone,
    email: CONTACT.email,
    url: CONTACT.whatsappUrl,
    availableLanguage: ['es'],
  },
  sameAs: [CONTACT.instagramUrl],
  employee: { '@id': DIRECTOR_ID },
});

export const directorNode = (): JsonLdNode => ({
  '@type': 'Person',
  '@id': DIRECTOR_ID,
  name: DIRECTOR.name,
  honorificPrefix: DIRECTOR.honorificPrefix,
  jobTitle: DIRECTOR.jobTitle,
  description: DIRECTOR.description,
  url: `${SITE_URL}/#director`,
  image: absoluteUrl('/img/director.webp'),
  worksFor: { '@id': ORGANIZATION_ID },
  sameAs: [DIRECTOR.instagramUrl],
});

export const websiteNode = (): JsonLdNode => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAME,
  inLanguage: SITE_LANGUAGE,
  publisher: { '@id': ORGANIZATION_ID },
});

const breadcrumbNode = (items: BreadcrumbItem[], canonical: string): JsonLdNode => ({
  '@type': 'BreadcrumbList',
  '@id': `${canonical}#breadcrumb`,
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: index === items.length - 1 || !item.path ? canonical : absoluteUrl(item.path),
  })),
});

const stripContext = (node: JsonLdNode): JsonLdNode => {
  const { ['@context']: _ignored, ...rest } = node;
  return rest;
};

/** Serializa JSON para dentro de <script>: "<" nunca fecha a tag. */
export const serializeJsonLd = (value: unknown): string =>
  JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

export const buildHead = (input: HeadInput, currentPath: string): HeadData => {
  const title = composeTitle(input.title);
  const noindex = !!input.noindex;
  const canonical = noindex ? '' : canonicalFor(input.canonicalUrl || currentPath);
  const image = input.image ? absoluteUrl(input.image) : absoluteUrl(DEFAULT_OG_IMAGE.path);
  const isDefaultImage = !input.image || input.image === DEFAULT_OG_IMAGE.path;
  const type = input.type || 'website';

  const tags: HeadTag[] = [];
  const meta = (key: 'name' | 'property', id: string, content: string | undefined) => {
    if (content) tags.push({ tag: 'meta', attrs: { [key]: id, content } });
  };

  meta('name', 'description', input.description);
  meta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  if (canonical) tags.push({ tag: 'link', attrs: { rel: 'canonical', href: canonical } });

  meta('property', 'og:type', type);
  meta('property', 'og:site_name', SITE_NAME);
  meta('property', 'og:locale', OG_LOCALE);
  meta('property', 'og:title', title);
  meta('property', 'og:description', input.description);
  if (canonical) meta('property', 'og:url', canonical);
  meta('property', 'og:image', image);
  if (isDefaultImage) {
    meta('property', 'og:image:width', String(DEFAULT_OG_IMAGE.width));
    meta('property', 'og:image:height', String(DEFAULT_OG_IMAGE.height));
  }
  meta('property', 'og:image:alt', input.imageAlt || title);
  if (type === 'article' && input.article) {
    meta('property', 'article:published_time', input.article.publishedTime);
    meta('property', 'article:modified_time', input.article.modifiedTime);
    meta('property', 'article:author', input.article.author);
    meta('property', 'article:section', input.article.section);
  }

  meta('name', 'twitter:card', 'summary_large_image');
  meta('name', 'twitter:title', title);
  meta('name', 'twitter:description', input.description);
  meta('name', 'twitter:image', image);
  meta('name', 'twitter:image:alt', input.imageAlt || title);

  let jsonLd: JsonLdNode | null = null;
  if (!noindex) {
    const extra = input.schemaJson ? (Array.isArray(input.schemaJson) ? input.schemaJson : [input.schemaJson]) : [];
    const breadcrumbs = input.breadcrumbs && input.breadcrumbs.length > 1 ? input.breadcrumbs : null;
    const webPage: JsonLdNode = {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: title,
      description: input.description,
      inLanguage: SITE_LANGUAGE,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
      primaryImageOfPage: { '@type': 'ImageObject', url: image },
      ...(breadcrumbs ? { breadcrumb: { '@id': `${canonical}#breadcrumb` } } : {}),
    };
    jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        organizationNode(),
        directorNode(),
        websiteNode(),
        webPage,
        ...(breadcrumbs ? [breadcrumbNode(breadcrumbs, canonical)] : []),
        ...extra.map(stripContext),
      ],
    };
    tags.push({ tag: 'script', attrs: { type: 'application/ld+json' }, json: serializeJsonLd(jsonLd) });
  }

  return { title, description: input.description, canonical, noindex, tags, jsonLd };
};

const escapeAttr = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const escapeText = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** HTML do <head> para a pré-renderização. `data-seo` marca o que o cliente gerencia. */
export const renderHeadHtml = (head: HeadData): string => {
  const lines = [`<title>${escapeText(head.title)}</title>`];
  for (const t of head.tags) {
    const attrs = Object.entries(t.attrs).map(([k, v]) => ` ${k}="${escapeAttr(v)}"`).join('');
    if (t.tag === 'script') lines.push(`<script${attrs} data-seo>${t.json}</script>`);
    else lines.push(`<${t.tag}${attrs} data-seo>`);
  }
  return lines.join('\n  ');
};
