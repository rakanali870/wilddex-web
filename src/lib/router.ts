import { useEffect, useState } from 'react';

const names = ['today', 'collection', 'log', 'progress', 'lesson', 'animal', 'checkpoint', 'practice', 'mission', 'safety', 'read'] as const;
export type Screen = (typeof names)[number];
export interface Route { screen: Screen; id: string }

/** "#animal-red-panda" becomes { screen: "animal", id: "red-panda" }. The phone's back button works because each screen has an address. */
export function parseRoute(hash: string): Route {
  const [name, ...rest] = hash.replace(/^#/, '').split('-');
  return (names as readonly string[]).includes(name) ? { screen: name as Screen, id: rest.join('-') } : { screen: 'today', id: '' };
}
export const go = (screen: Screen, id = '') => { location.hash = id ? `${screen}-${id}` : screen; };

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseRoute(location.hash));
  useEffect(() => {
    const change = () => { setRoute(parseRoute(location.hash)); scrollTo(0, 0); };
    addEventListener('hashchange', change);
    return () => removeEventListener('hashchange', change);
  }, []);
  return route;
}
