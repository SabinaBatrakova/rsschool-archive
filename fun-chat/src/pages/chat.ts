import { getState } from '../app/store';
import { sendWS } from '../app/ws';

export function renderChat(container: HTMLElement, username?: string): void {
  container.innerHTML = '';

  const title = document.createElement('h1');
  title.textContent = `Hello, ${username ?? ''} `;
  container.append(title);

  const logoutButton = document.createElement('button');
  logoutButton.textContent = 'Logout';

  logoutButton.addEventListener('click', () => {
    /*disconnectWS();*/
    const { username: login, password } = getState().auth;

    if (!login || !password) return;

    sendWS('USER_LOGOUT', {
      user: { login, password },
    });
  });
  container.append(logoutButton);
}
