import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { resolveRouteKey } from './lib/routes';
import { restorePrerenderStyles } from './lib/prerender-styles';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const initialPath = window.location.pathname;
const app = (
  <React.StrictMode>
    <App initialPath={initialPath} />
  </React.StrictMode>
);

// HTML pré-renderizado da mesma página: hidrata. Caso contrário (npm run dev,
// ou um vhost antigo devolvendo a home para um caminho desconhecido) renderiza
// do zero; o React troca o conteúdo só no commit, sem tela vazia no meio.
const prerenderedRoute = rootElement.getAttribute('data-route');
if (prerenderedRoute && rootElement.firstElementChild && prerenderedRoute === resolveRouteKey(initialPath)) {
  restorePrerenderStyles(rootElement);
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
