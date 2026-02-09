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

  const error = document.createElement('div');
  error.textContent = getState().auth.loginError ? `Error: ${getState().auth.loginError}` : '';
  container.append(error);

  // выбор пользователя

  const inputToChoiceUser = document.createElement('input');
  inputToChoiceUser.placeholder = 'Search user';
  inputToChoiceUser.className = 'search-user';
  inputToChoiceUser.value = getState().chat.selectedUser ?? '';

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

  const chatBlock = document.createElement('div');
  chatBlock.className = 'chat-block';
  container.append(chatBlock);

  const state = getState();
  const selectedUser = state.chat.selectedUser;

  if (!selectedUser) {
    chatBlock.textContent = 'Select user to see message';
    return;
  }

  const messages = state.chat.messageByUser[selectedUser] ?? [];

  if (messages.length === 0) {
    chatBlock.textContent = 'No message';
  } else {
    for (const m of messages) {
      const row = document.createElement('div');
      row.textContent = `${m.from}: ${m.text}`;
      chatBlock.append(row);
    }
  }

  const messageInput = document.createElement('input');
  messageInput.placeholder = 'Message';

  const sendButton = document.createElement('button');
  sendButton.textContent = 'Send';

  container.append(messageInput, sendButton);

  function sendMessage(): void {
    const text = messageInput.value.trim();
    const to = getState().chat.selectedUser;
    if (!to || !text) return;

    sendWS('MSG_SEND', {
      message: {
        to,
        text,
      },
    });

    messageInput.value = '';
  }

  sendButton.addEventListener('click', sendMessage);
  messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
}
