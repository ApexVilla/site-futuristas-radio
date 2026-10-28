// Entrada da pré-renderização (scripts/build.mjs). Roda só no Node, durante o build.
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { HeadContext, HeadCollector } from './components/SEO';
import { renderHeadHtml } from './lib/head';

export { getSiteRoutes, resolveRouteKey, routeOutputFile, NOT_FOUND_ROUTE, LEGAL_ROUTES } from './lib/routes';
export { courses, blogPosts } from './data';
export { homeFaqs } from './lib/faq';
import { initialGraduates } from './data';
/** Fotos de pessoas: ficam fora do sitemap de imagens. */
export const graduatePhotos = initialGraduates.map(g => g.image).filter((src): src is string => !!src);
export * as site from './lib/site';
export { PRERENDER_STYLE_ATTR } from './lib/prerender-styles';

/** Renderiza uma rota: corpo do #root e o <head> coletado do <SEO> da página. */
export const render = (path: string) => {
  const collector: HeadCollector = { head: null };
  const html = renderToString(
    <HeadContext.Provider value={collector}>
      <App initialPath={path} />
    </HeadContext.Provider>
  );
  const head = collector.head;
  return { html, head, headHtml: head ? renderHeadHtml(head) : null };
};
