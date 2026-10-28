import type React from 'react';

// Navegação interna usada pelo Navbar, Footer e páginas, para links de página ("/blog")
// e de seção da home ("/#courses").
//
// Por que não usar o <Link> do roteador nesses casos: ele chama navigate(to) com o hash,
// o que muda o `path` para "/#courses"; nenhuma rota casa, a Homepage é remontada pelo
// fallback (o estado se perde) e o navigate rola para o topo em vez de ir à seção.
// Ele também chama preventDefault em Ctrl/Cmd/Shift+clique, quebrando "abrir em nova aba".
//
// Aqui o roteador só recebe o caminho ("/"); o hash vai para a URL por replaceState e a
// rolagem acontece quando a seção existir no DOM. Tudo roda em handlers (nunca no render),
// então é seguro para pré-renderização.

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const comportamento = (): ScrollBehavior => (prefersReducedMotion() ? 'instant' : 'smooth');

/** Rola até o elemento com o id dado, esperando alguns quadros caso a página ainda esteja montando. */
export const scrollToId = (id: string, tentativas = 30): void => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: comportamento(), block: 'start' });
    return;
  }
  if (tentativas > 0) requestAnimationFrame(() => scrollToId(id, tentativas - 1));
};

/** Clique com modificador (nova aba/janela) ou com outro botão fica com o navegador. */
export const isModifiedClick = (e: React.MouseEvent): boolean =>
  e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;

/**
 * Trata o clique num link interno: página ("/", "/blog") ou seção da home ("/#about").
 * Use em <a href> comuns (não no <Link>), passando o path atual e o navigate do roteador.
 */
export const handleInternalLink = (
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  currentPath: string,
  navigate: (to: string) => void,
): void => {
  if (isModifiedClick(e)) return;
  e.preventDefault();
  goTo(href, currentPath, navigate);
};

/** Navega para uma página ou seção interna (sem evento; ex.: depois que o menu móvel fechar). */
export const goTo = (href: string, currentPath: string, navigate: (to: string) => void): void => {
  const [routePath, hash] = href.split('#');
  const destino = routePath || '/';

  if (!hash) {
    if (destino === currentPath) {
      // Já está na página: volta ao topo e limpa um hash antigo da URL.
      window.history.replaceState(window.history.state, '', destino);
      window.scrollTo({ top: 0, behavior: comportamento() });
    } else {
      navigate(destino);
    }
    return;
  }

  if (currentPath !== destino) navigate(destino);
  window.history.replaceState(window.history.state, '', `${destino}#${hash}`);
  // Espera o React pintar a nova página antes de procurar a seção.
  requestAnimationFrame(() => scrollToId(hash));
};
