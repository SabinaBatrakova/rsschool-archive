import { setState } from '../app/store';
import { disconnectWS } from '../app/ws';

export function renderChat(container: HTMLElement, username?: string): void {
  container.innerHTML = '';

  const title = document.createElement('h1');
  title.textContent = `Hello, ${username ?? ''} `;
  container.append(title);

  const logoutButton = document.createElement('button');
  logoutButton.textContent = 'Logout';

  logoutButton.addEventListener('click', () => {
    disconnectWS();

    setState({
      auth: {
        isAuthed: false,
      },
    });
  });
  container.append(logoutButton);
}
