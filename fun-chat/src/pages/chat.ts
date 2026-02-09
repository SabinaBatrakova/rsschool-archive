import { getState, setState } from '../app/store';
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

  // выбор пользователя

  const inputToChoiceUser = document.createElement('input');
  inputToChoiceUser.placeholder = 'Search user';
  inputToChoiceUser.className = 'search-user';

  const buttonOpenUser = document.createElement('button');
  buttonOpenUser.textContent = 'Open dialog';
  buttonOpenUser.className = 'open-user';

  container.append(inputToChoiceUser, buttonOpenUser);

  buttonOpenUser.addEventListener('click', () => {
    const login = inputToChoiceUser.value.trim();
    if (!login) return;

    const prev = getState();
    setState({
      chat: {
        ...prev.chat,
        selectedUser: login,
      },
    });

    sendWS('MSG_FROM_USER', { user: { login } });
  });
}
