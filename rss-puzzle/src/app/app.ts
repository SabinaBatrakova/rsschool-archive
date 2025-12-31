import { renderView } from './router';

export function startApp(): void {
  const root = document.getElementById('app');

  if (!root) {
    throw new Error('Element #app not found');
  }

  renderView(root, window.location.pathname);
  window.addEventListener('popstate', () => {
    renderView(root, window.location.pathname);
  });
}
