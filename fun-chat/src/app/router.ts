export type Route = '/login' | '/chat';

export function getCurrentRoute(): Route {
  return globalThis.location.pathname === '/chat' ? '/chat' : '/login';
}

export function navigate(path: Route): void {
  history.pushState({}, '', path);
  globalThis.dispatchEvent(new PopStateEvent('popstate'));
}
