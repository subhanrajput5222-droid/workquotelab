import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  search: '',
  navigate: () => {},
});

export function normalizeRoutePath(raw: string): string {
  const withoutHash = raw.split('#')[0] || '/';
  const [pathOnly] = withoutHash.split('?');
  if (!pathOnly || pathOnly === '/') return '/';
  const leading = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  const safePath = `/${leading.replace(/^\/+/, '')}`;
  return safePath.endsWith('/') ? safePath : `${safePath}/`;
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => {
    try {
      const redirected = sessionStorage.getItem('wql_spa_redirect');
      if (redirected) {
        sessionStorage.removeItem('wql_spa_redirect');
        if (redirected.startsWith('/') && !redirected.startsWith('//')) {
          const [p, q] = redirected.split('?');
          const norm = normalizeRoutePath(p || '/');
          const search = q ? `?${q.split('#')[0]}` : '';
          window.history.replaceState({}, '', `${norm}${search}`);
          return { pathname: norm, search };
        }
      }
    } catch {
      // ignore storage errors
    }
    return {
      pathname: normalizeRoutePath(window.location.pathname),
      search: window.location.search || '',
    };
  });

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const [pathPart, queryPart] = to.split('?');
    const normalizedPath = normalizeRoutePath(pathPart || '/');
    const search = queryPart ? `?${queryPart}` : '';
    const fullUrl = `${normalizedPath}${search}`;

    if (options?.replace) {
      window.history.replaceState({}, '', fullUrl);
    } else {
      window.history.pushState({}, '', fullUrl);
    }
    setLocationState({ pathname: normalizedPath, search });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: normalizeRoutePath(window.location.pathname),
        search: window.location.search || '',
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const value = useMemo(
    () => ({ pathname: locationState.pathname, search: locationState.search, navigate }),
    [locationState.pathname, locationState.search, navigate]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
