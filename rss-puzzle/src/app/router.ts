function render(root: HTMLElement, text: string): void {
  root.textContent = text;
}

export function router(root: HTMLElement): void {
  switch (window.location.pathname) {
    case '/login':
      render(root, 'Login page');
      break;
    case '/start':
      render(root, 'Start page');
      break;
    case '/game':
      render(root, 'Game page');
      break;
    case '/statistic':
      render(root, 'Statistic page');
      break;
    default:
      render(root, '404 Page not found');
  }
}
