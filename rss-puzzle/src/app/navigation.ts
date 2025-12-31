import { renderView } from './router';

export function navigate(root: HTMLElement, path: string): void {
  window.history.pushState(null, '', path);
  renderView(root, path);
}
