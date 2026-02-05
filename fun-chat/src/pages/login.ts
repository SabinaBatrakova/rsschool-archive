import { getState, setState } from '../app/store';

export function renderLogin(container: HTMLElement): void {
  container.innerHTML = '';
  container.className = 'container-login';

  const title = document.createElement('h1');
  title.textContent = 'Login';
  container.append(title);

  const nameInput = document.createElement('input');
  nameInput.placeholder = 'Username';

  const passInput = document.createElement('input');
  passInput.placeholder = 'Password';
  passInput.type = 'password';

  const btn = document.createElement('button');
  btn.textContent = 'Login';
  btn.type = 'submit';

  const form = document.createElement('form');
  form.append(nameInput, passInput, btn);
  container.append(form);

  function doLogin(): void {
    const username = nameInput.value.trim();
    if (!username) return;

    const prevState = getState();
    setState({
      ...prevState,
      auth: { isAuthed: true, username },
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    doLogin();
  });
}
