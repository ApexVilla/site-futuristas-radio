// Registro único das rotas públicas do site.
//
// Usado pela pré-renderização (um HTML por rota), pelo sitemap.xml, pelo
// llms.txt e pelo cliente (index.tsx decide entre hidratar o HTML pronto ou
// renderizar do zero). Para publicar uma página nova: crie a <Route> no
// App.tsx e acrescente a entrada aqui.

import { blogPosts, courses } from '../data';
import { normalizePath } from '../components/Router';

export type RouteKind = 'home' | 'course' | 'blog' | 'post' | 'legal';

export interface SiteRoute {
  /** Caminho canônico, sem barra final ("/" só na raiz). */
  path: string;
  kind: RouteKind;
  /**
   * Arquivos cujo último commit define o <lastmod> do sitemap, quando não há
   * data editorial própria (artigos usam a data de publicação).
   */
  sources: string[];
  /** Data editorial (AAAA-MM-DD). Tem prioridade sobre o histórico do git. */
  lastmod?: string;
  /**
   * Rota opcional: só é publicada se o App renderizar uma página própria para
   * ela; sem componente, a pré-renderização a pula (o caminho segue 404).
   * Rotas não opcionais que renderizem a 404 derrubam o build.
   */
  optional?: boolean;
}

/** Chave usada no HTML pré-renderizado para caminhos desconhecidos. */
export const NOT_FOUND_ROUTE = '404';

/** Páginas legais (pages/PrivacyPolicy, CookiePolicy e TermsConditions). */
export const LEGAL_ROUTES: { path: string; title: string; source: string }[] = [
  { path: '/politica-de-privacidad', title: 'Política de Privacidad', source: 'pages/PrivacyPolicy.tsx' },
  { path: '/politica-de-cookies', title: 'Política de Cookies', source: 'pages/CookiePolicy.tsx' },
  { path: '/terminos-y-condiciones', title: 'Términos y Condiciones', source: 'pages/TermsConditions.tsx' },
];

export const getSiteRoutes = (): SiteRoute[] => [
  {
    path: '/',
    kind: 'home',
    sources: ['pages/Homepage.tsx', 'components', 'data.ts', 'lib/faq.ts'],
  },
  ...courses.map((course): SiteRoute => ({
    path: `/cursos/${course.slug}`,
    kind: 'course',
    sources: ['pages/CourseDetail.tsx', 'data.ts'],
  })),
  {
    path: '/blog',
    kind: 'blog',
    sources: ['pages/BlogMain.tsx', 'data.ts'],
  },
  ...blogPosts.map((post): SiteRoute => ({
    path: `/blog/${post.slug}`,
    kind: 'post',
    sources: ['pages/BlogPost.tsx', 'data.ts'],
    lastmod: post.dateModified || post.date,
  })),
  ...LEGAL_ROUTES.map((legal): SiteRoute => ({
    path: legal.path,
    kind: 'legal',
    sources: [legal.source, 'components/LegalLayout.tsx', 'components/legalInfo.ts'],
  })),
];

/**
 * Chave da página que o caminho deve exibir: o próprio caminho normalizado
 * quando é uma rota conhecida, ou NOT_FOUND_ROUTE.
 */
export const resolveRouteKey = (pathname: string): string => {
  const path = normalizePath(pathname);
  return getSiteRoutes().some(route => route.path === path) ? path : NOT_FOUND_ROUTE;
};

/** Arquivo HTML que a pré-renderização grava para a rota ("/" → index.html). */
export const routeOutputFile = (path: string): string =>
  path === '/' ? 'index.html' : `${path.replace(/^\//, '')}/index.html`;
