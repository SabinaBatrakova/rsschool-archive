import { getState, setState } from '../app/store';
import { connectWS, sendWS } from '../app/ws';

export function renderLogin(container: HTMLElement): void {
  container.innerHTML = '';
  container.className = 'container-login';

  const title = document.createElement('h1');
  title.textContent = 'Login';
  container.append(title);

  const nameInput = document.createElement('input');
  nameInput.placeholder = 'Username';
  const nameError = document.createElement('p');

  const passInput = document.createElement('input');
  passInput.placeholder = 'Password';
  passInput.type = 'password';
  const passwordError = document.createElement('p');

  const btn = document.createElement('button');
  btn.textContent = 'Login';
  btn.type = 'submit';

  const form = document.createElement('form');
  form.append(nameInput, nameError, passInput, passwordError, btn);
  container.append(form);

  function validateInputs(): boolean {
    const username = nameInput.value.trim();
    const password = passInput.value;

    const usernameMsg = validateUsername(username);
    const passwordMsg = validatePassword(password);

    nameError.textContent = usernameMsg ?? '';
    passwordError.textContent = passwordMsg ?? '';

    const isValid = !usernameMsg && !passwordMsg;
    btn.disabled = !isValid;
    return isValid;
  }

  nameInput.addEventListener('input', validateInputs);
  passInput.addEventListener('input', validateInputs);

  function doLogin(): void {
    if (!validateInputs()) return;

    const login = nameInput.value.trim();
    const password = passInput.value;

    const prev = getState();
    setState({
      auth: {
        ...prev.auth,
        isAuthed: false,
        username: login,
        password,
        loginError: '',
      },
    });

    connectWS();

    sendWS('USER_LOGIN', {
      user: {
        login,
        password,
      },
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    doLogin();
  });
  validateInputs();
}

function validateUsername(value: string): string | undefined {
  if (!/^[A-Za-z0-9]{3,16}$/.test(value)) {
    return 'Username should be 3-16 symbols (letters,numbers 0-9)';
  }
  return undefined;
}

function validatePassword(value: string): string | undefined {
  if (!/^(?=.*[A-Za-z])(?=.*\d).{4,}$/.test(value)) {
    return 'Password must be min 4 characters, one letter and one number';
  }
  return undefined;
}
