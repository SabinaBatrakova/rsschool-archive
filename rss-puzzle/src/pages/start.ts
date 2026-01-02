export function startPage(root: HTMLElement, navigate: (path: string) => void): HTMLElement {
  const container = document.createElement('div');
  // container.textContent = 'Start page';
  container.className = 'container-start';

  const header = document.createElement('header');
  header.className = 'start-header';

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const welcomeMessage = document.createElement('h1');
  welcomeMessage.textContent = `Welcome, ${user.firstName} ${user.lastName}`;

  const logoutButton = document.createElement('button');
  logoutButton.textContent = 'Logout';
  logoutButton.className = 'logout-button';

  logoutButton.addEventListener('click', () => {
    localStorage.removeItem('user');
    navigate('/login');
  });

  header.append(welcomeMessage, logoutButton);

  container.append(header);

  return container;
}

/* const startButton = document.createElement('button');
  startButton.textContent = 'Start';
  startButton.className = 'start-button'; */
