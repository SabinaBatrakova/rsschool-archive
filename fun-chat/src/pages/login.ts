export function renderLogin(container: HTMLElement): void {
  container.innerHTML = '';
  container.className = 'container-login';

  const title = document.createElement('h1');
  title.textContent = 'Login';
  container.append(title);
  const nameInput = document.createElement('input');
  nameInput.placeholder = 'Username';
  container.append(nameInput);

  const passInput = document.createElement('input');
  passInput.placeholder = 'Password';
  passInput.type = 'password';
  container.append(passInput);

  const btn = document.createElement('button');
  btn.textContent = 'Login';
  container.append(btn);
}
