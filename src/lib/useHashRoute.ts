import { useEffect, useState } from 'react';

export type Route = {
  page: 'home' | 'docs';
  section?: string;
};

function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, '');
  const [page, section] = clean.split('/');

  if (page === 'docs') {
    return { page: 'docs', section: section || undefined };
  }

  return { page: 'home' };
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}
