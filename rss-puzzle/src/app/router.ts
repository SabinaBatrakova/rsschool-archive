import { loginPage } from '../pages/login';
import { startPage } from '../pages/start';
import { gamePage } from '../pages/game';
import { statisticsPage } from '../pages/statistic';
import { notFoundPage } from '../pages/notFoundPage';

type RouteHandler = (root: HTMLElement, navigate: (path: string) => void) => HTMLElement;

const routes: Record<string, RouteHandler> = {
  '/login': loginPage,
  '/start': startPage,
  '/game': gamePage,
  '/statistics': statisticsPage,
  '/notFoundPage': notFoundPage,
};

export function renderView(root: HTMLElement, path: string): void {
  const isLoggedIn = Boolean(localStorage.getItem('user'));

  const navigate = (nextPath: string) => {
    renderView(root, nextPath);
  };

  if (!isLoggedIn && path !== '/login') {
    root.replaceChildren(loginPage(root, navigate));
    return;
  }

  if (isLoggedIn && path === '/login') {
    root.replaceChildren(startPage(root, navigate));
    return;
  }

  const view = routes[path] ?? notFoundPage;
  root.replaceChildren(view(root, navigate));
}
