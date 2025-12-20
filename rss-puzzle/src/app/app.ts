import { router } from './router';

export function startApp(): void {
  const root = document.getElementById('app');

  if (!root) {
    throw new Error('Element #app not found');
  }

  router(root);
}
