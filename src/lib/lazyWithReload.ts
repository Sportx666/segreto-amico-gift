import { lazy, type ComponentType } from 'react';

const RELOAD_KEY = 'as_chunk_reload';

/**
 * React.lazy that survives a deploy: if a route chunk 404s because the user's tab
 * is running an older build, reload once to pick up the new index.html and chunks.
 */
export function lazyWithReload<T extends ComponentType<any>>(factory: () => Promise<{ default: T }>) {
  return lazy(async () => {
    try {
      const mod = await factory();
      try {
        window.sessionStorage.removeItem(RELOAD_KEY);
      } catch {
        /* ignore */
      }
      return mod;
    } catch (error) {
      let alreadyReloaded = true;
      try {
        alreadyReloaded = window.sessionStorage.getItem(RELOAD_KEY) === '1';
        if (!alreadyReloaded) window.sessionStorage.setItem(RELOAD_KEY, '1');
      } catch {
        /* ignore */
      }
      if (!alreadyReloaded) {
        window.location.reload();
        // keep Suspense pending while the page reloads
        return new Promise<{ default: T }>(() => {});
      }
      throw error;
    }
  });
}
