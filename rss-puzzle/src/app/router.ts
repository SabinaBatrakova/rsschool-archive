import { loginPage } from '../pages/login';
import { startPage } from '../pages/start';
import { gamePage } from '../pages/game';
import { statisticsPage } from '../pages/statistic';
import { notFoundPage } from '../pages/notFoundPage';

type RouteHandler = () => HTMLElement;

const routes: Record<string, RouteHandler> = {
  '/login': loginPage,
  '/start': startPage,
  '/game': gamePage,
  '/statistics': statisticsPage,
  '/notFoundPage': notFoundPage,
};

export function renderView(root: HTMLElement, path: string): void {
  const view = routes[path] ?? notFoundPage;

  root.innerHTML = '';
  root.append(view());
}
