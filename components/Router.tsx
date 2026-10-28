import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, ReactNode } from 'react';

/**
 * Normaliza um caminho para comparação de rotas: remove query e hash, junta
 * barras repetidas e tira a barra final (exceto na raiz).
 * "/cursos/x/?a=1#b" → "/cursos/x".
 */
export const normalizePath = (input: string | undefined | null): string => {
  let p = (input || '/').split(/[?#]/)[0] || '/';
  if (!p.startsWith('/')) p = `/${p}`;
  p = p.replace(/\/{2,}/g, '/');
  if (p.length > 1) p = p.replace(/\/+$/, '') || '/';
  return p;
};

/** `matchPath('/cursos/:slug', '/cursos/oratoria')` → true. `:param` casa um segmento. */
export const matchPath = (routePath: string, currentPath: string): boolean => {
  const route = normalizePath(routePath);
  const current = normalizePath(currentPath);
  if (route === current) return true;
  const routeParts = route.split('/').filter(Boolean);
  const currentParts = current.split('/').filter(Boolean);
  if (routeParts.length !== currentParts.length) return false;
  return routeParts.every((part, i) => part.startsWith(':') || part === currentParts[i]);
};

// Rolagem respeitando "reduzir movimento" (sem import de componentes: o roteador fica autônomo).
const comportamentoRolagem = (): ScrollBehavior =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

// Restauração de rolagem no voltar/avançar: cada entrada do histórico ganha uma chave em
// history.state e a posição de quem sai fica num mapa (também no sessionStorage, para
// recarregar a página no mesmo ponto). O navegador não restaura sozinho porque a página
// nova só é desenhada depois do popstate.
const CHAVE_ROLAGEM = 'futuristas-rolagem';
const novaChave = () => Math.random().toString(36).slice(2, 10);
const lerPosicoes = (): Record<string, number> => {
  try { return JSON.parse(window.sessionStorage.getItem(CHAVE_ROLAGEM) || '{}') || {}; } catch { return {}; }
};
const gravarPosicoes = (posicoes: Record<string, number>) => {
  try { window.sessionStorage.setItem(CHAVE_ROLAGEM, JSON.stringify(posicoes)); } catch { /* modo privado */ }
};

interface RouterContextType {
  /** Caminho atual normalizado (sem query, hash nem barra final). */
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
};

interface RouterProviderProps {
  children: ReactNode;
  /**
   * Caminho inicial. Obrigatório na pré-renderização (no servidor não existe
   * `window`); no navegador o index.tsx passa `window.location.pathname`.
   */
  initialPath?: string;
}

export const RouterProvider: React.FC<RouterProviderProps> = ({ children, initialPath }) => {
  const [path, setPath] = useState<string>(() =>
    normalizePath(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/'))
  );
  // Rolagem pendente, aplicada depois que a rota nova for desenhada: âncora (/#courses)
  // ou posição salva (voltar/avançar).
  const pendingHash = useRef<string | null>(null);
  const pendingScroll = useRef<number | null>(null);
  const [navigationId, setNavigationId] = useState(0);
  // Chave da entrada atual do histórico e posições salvas por chave (só no cliente).
  const chaveAtual = useRef<string>('');
  const posicoes = useRef<Record<string, number>>({});

  useEffect(() => {
    // URL com barra final ou barras repetidas: troca pela forma canônica sem recarregar.
    const { pathname, search, hash } = window.location;
    const canonical = normalizePath(pathname);
    if (canonical !== pathname) {
      window.history.replaceState(window.history.state, '', canonical + search + hash);
    }

    // A restauração passa a ser nossa (ver comentário em CHAVE_ROLAGEM).
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    posicoes.current = lerPosicoes();
    const estado = window.history.state as { key?: string } | null;
    if (estado?.key) {
      chaveAtual.current = estado.key;
      // Recarga da mesma entrada: volta ao ponto salvo, depois do primeiro desenho.
      const salva = posicoes.current[estado.key];
      if (typeof salva === 'number' && !window.location.hash) {
        requestAnimationFrame(() => window.scrollTo({ top: salva, behavior: 'instant' }));
      }
    } else {
      chaveAtual.current = novaChave();
      window.history.replaceState({ ...(estado || {}), key: chaveAtual.current }, '');
    }

    const salvarAtual = () => {
      posicoes.current[chaveAtual.current] = window.scrollY;
      gravarPosicoes(posicoes.current);
    };

    const handlePopState = (e: PopStateEvent) => {
      // window.scrollY ainda é o da página que está saindo.
      salvarAtual();
      const chave = (e.state as { key?: string } | null)?.key;
      if (!chave) {
        // Entrada nova criada pelo próprio navegador num link de âncora nativo (href="#contact"):
        // ganha chave para o voltar funcionar depois; a rolagem até a âncora já foi feita.
        chaveAtual.current = novaChave();
        window.history.replaceState({ ...((e.state as object) || {}), key: chaveAtual.current }, '');
        setPath(normalizePath(window.location.pathname));
        return;
      }
      chaveAtual.current = chave;
      const salva = chave ? posicoes.current[chave] : undefined;
      if (typeof salva === 'number') {
        pendingScroll.current = salva;
      } else if (window.location.hash.length > 1) {
        pendingHash.current = decodeURIComponent(window.location.hash.slice(1));
      } else {
        pendingScroll.current = 0;
      }
      setPath(normalizePath(window.location.pathname));
      setNavigationId(n => n + 1);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('pagehide', salvarAtual);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('pagehide', salvarAtual);
    };
  }, []);

  useEffect(() => {
    if (pendingScroll.current !== null) {
      const y = pendingScroll.current;
      pendingScroll.current = null;
      // Voltar/avançar é instantâneo, como no navegador.
      window.scrollTo({ top: y, behavior: 'instant' });
      return;
    }
    const id = pendingHash.current;
    if (!id) return;
    pendingHash.current = null;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: comportamentoRolagem() });
    }
  }, [navigationId]);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.href);
    if (url.origin !== window.location.origin) {
      window.location.assign(url.href);
      return;
    }
    const nextPath = normalizePath(url.pathname);
    const target = nextPath + url.search + url.hash;
    const current = window.location.pathname + window.location.search + window.location.hash;
    if (target === current) return;

    // Guarda onde a página atual estava, para o voltar.
    posicoes.current[chaveAtual.current] = window.scrollY;
    gravarPosicoes(posicoes.current);
    chaveAtual.current = novaChave();
    window.history.pushState({ key: chaveAtual.current }, '', target);
    setPath(nextPath);
    if (url.hash.length > 1) {
      pendingHash.current = decodeURIComponent(url.hash.slice(1));
      setNavigationId(n => n + 1);
    } else {
      // Página nova começa no topo (suave, ou instantâneo com "reduzir movimento").
      window.scrollTo({ top: 0, behavior: comportamentoRolagem() });
    }
  }, []);

  const value = useMemo(() => ({ path, navigate }), [path, navigate]);

  return (
    <RouterContext.Provider value={value}>
      {children}
    </RouterContext.Provider>
  );
};

// custom Link component for local SPA navigation
interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: ReactNode;
}

export const Link: React.FC<LinkProps> = ({ to, children, onClick, ...props }) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Ctrl/Cmd/Shift-clique ou botão do meio: o navegador abre nova aba/janela normalmente.
    // Já tratado por outro handler (defaultPrevented): não navega de novo.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    e.preventDefault();
    if (onClick) {
      onClick(e);
    }
    navigate(to);
  };

  // Check if it's an external link or target is blank
  const isExternal = /^[a-z][a-z0-9+.-]*:/i.test(to) || to.startsWith('//') || props.target === '_blank';

  if (isExternal) {
    return (
      <a href={to} {...props}>
        {children}
      </a>
    );
  }

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};

// Basic route matcher helper
export interface RouteProps {
  path: string;
  element: ReactNode;
}

export const Route: React.FC<RouteProps> = ({ element }) => {
  return <>{element}</>;
};

// Switch-like component to render only the matching route
interface RoutesProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export const Routes: React.FC<RoutesProps> = ({ children, fallback }) => {
  const { path } = useRouter();
  const childrenArray = React.Children.toArray(children) as React.ReactElement<RouteProps>[];

  for (const child of childrenArray) {
    if (child.props && matchPath(child.props.path, path)) {
      return child;
    }
  }

  return fallback ? <>{fallback}</> : null;
};

// Helper hook to extract route parameters e.g. /cursos/:slug
export const useParams = (routePattern: string): Record<string, string> => {
  const { path } = useRouter();
  const params: Record<string, string> = {};

  const patternParts = routePattern.split('/').filter(Boolean);
  const pathParts = path.split('/').filter(Boolean);

  patternParts.forEach((part, index) => {
    if (part.startsWith(':') && pathParts[index]) {
      const paramName = part.substring(1);
      params[paramName] = pathParts[index];
    }
  });

  return params;
};
