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
   * ela. Enquanto o componente não existir no App.tsx, a pré-renderização a
   * pula (o caminho continua respondendo 404).
   */
  optional?: boolean;
}

/** Chave usada no HTML pré-renderizado para caminhos desconhecidos. */
export const NOT_FOUND_ROUTE = '404';

/** Páginas legais (agente Legal). Ficam prontas e entram sozinhas quando existirem. */
export const LEGAL_ROUTES: { path: string; title: string }[] = [
  { path: '/politica-de-privacidad', title: 'Política de Privacidad' },
  { path: '/politica-de-cookies', title: 'Política de Cookies' },
  { path: '/terminos-y-condiciones', title: 'Términos y Condiciones' },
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
    sources: ['App.tsx', 'pages'],
    optional: true,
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
