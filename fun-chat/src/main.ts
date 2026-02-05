import { renderLogin } from './pages/login';

function createApp(): HTMLDivElement {
  const app = document.createElement('div');
  app.id = 'app';
  document.body.append(app);
  return app;
}

function bootstrap(): void {
  const app = createApp();
  renderLogin(app);
}

bootstrap();
