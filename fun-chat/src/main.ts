import './style.css';
import { getState, subscribe } from './app/store';
import { renderChat } from './pages/chat';
import { renderLogin } from './pages/login';
import { connectWS } from './app/ws';

function createApp(): HTMLDivElement {
  const app = document.createElement('div');
  app.id = 'app';
  document.body.append(app);
  return app;
}

function render(app: HTMLDivElement): void {
  const state = getState();

  if (state.auth.isAuthed) {
    renderChat(app, state.auth.username);
  } else {
    renderLogin(app);
  }
}

function bootstrap(): void {
  const app = createApp();
  render(app);
  subscribe(() => render(app));
  connectWS();
}

bootstrap();
