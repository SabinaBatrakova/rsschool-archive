export function startPage(root: HTMLElement, navigate: (path: string) => void): HTMLElement {
  const container = document.createElement('div');
  // container.textContent = 'Start page';
  container.className = 'container-start';

  const header = document.createElement('header');
  header.className = 'start-header';

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const title = document.createElement('h1');
  title.className = 'start-title';
  title.textContent = 'RSS PUZZLE';

  const logoutButton = document.createElement('button');
  logoutButton.textContent = 'Logout';
  logoutButton.className = 'logout-button';

  logoutButton.addEventListener('click', () => {
    localStorage.removeItem('user');
    navigate('/login');
  });

  header.append(title, logoutButton);

  const main = document.createElement('main');
  main.className = 'start-main';

  const welcomeMessage = document.createElement('span');
  welcomeMessage.className = 'welcome-text';
  welcomeMessage.textContent = `Welcome, ${user.firstName} ${user.lastName} !`;

  const mainDescription = document.createElement('p');
  mainDescription.className = 'start-description';
  mainDescription.textContent =
    'RSS Puzzle is an interactive mini - game for learning English. Build correct sentences from shuffled words to improve grammar and sentence structure. Inspired by Lingualeos Phrase Constructor course, it blends learning with gameplay.';

  const startButton = document.createElement('button');
  startButton.textContent = 'Start';
  startButton.className = 'start-button';

  startButton.addEventListener('click', () => {
    navigate('/game');
  });

  main.append(welcomeMessage, mainDescription, startButton);
  container.append(header, main);

  return container;
}
