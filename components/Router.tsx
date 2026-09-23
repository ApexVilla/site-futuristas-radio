import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Define routing context state
interface RouterContextType {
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
}

export const RouterProvider: React.FC<RouterProviderProps> = ({ children }) => {
  // Normalize the starting path from window.location.pathname
  const [path, setPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const navigate = (to: string) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPath(to);
      // Premium touch: smooth scroll to top when navigating between SPA pages
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <RouterContext.Provider value={{ path, navigate }}>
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
    e.preventDefault();
    if (onClick) {
      onClick(e);
    }
    navigate(to);
  };

  // Check if it's an external link or target is blank
  const isExternal = to.startsWith('http') || to.startsWith('https') || props.target === '_blank';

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

  // Helper to parse patterns like /cursos/:slug or /blog/:slug
  const matchRoute = (routePath: string, currentPath: string): boolean => {
    if (routePath === currentPath) return true;
    
    const routeParts = routePath.split('/').filter(Boolean);
    const currentParts = currentPath.split('/').filter(Boolean);
    
    if (routeParts.length !== currentParts.length) return false;
    
    for (let i = 0; i < routeParts.length; i++) {
      if (routeParts[i].startsWith(':')) {
        continue; // Dynamic parameter match
      }
      if (routeParts[i] !== currentParts[i]) {
        return false;
      }
    }
    
    return true;
  };

  for (const child of childrenArray) {
    if (child.props && matchRoute(child.props.path, path)) {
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
