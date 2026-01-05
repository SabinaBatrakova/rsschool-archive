import { fetchPuzzleSentence } from '../fetch/fetch.words';

export function gamePage(root: HTMLElement, navigate: (path: string) => void): HTMLElement {
  const container = document.createElement('div');
  container.className = 'container-game';

  root.setAttribute('data-page', 'game');

  const restartButton = document.createElement('button');
  restartButton.textContent = 'Restart';
  restartButton.className = 'restart-button';
  restartButton.addEventListener('click', () => {
    navigate('/start');
  });

  const header = document.createElement('header');
  header.className = 'game-header';

  const title = document.createElement('h1');
  title.className = 'game-title';
  title.textContent = 'RSS PUZZLE';

  header.append(title, restartButton);

  const main = document.createElement('main');
  main.className = 'game-main';

  const puzzleSection = document.createElement('section');
  puzzleSection.className = 'section-random-words';

  const puzzleTitle = document.createElement('h2');
  puzzleTitle.textContent = 'Random words';
  puzzleTitle.className = 'puzzle-title';

  const puzzleWords = document.createElement('div');
  puzzleWords.className = 'puzzle-words';

  puzzleSection.append(puzzleTitle, puzzleWords);

  const resultSection = document.createElement('section');
  resultSection.className = 'section-result';

  const resultTitle = document.createElement('h2');
  resultTitle.textContent = 'Your sentence';
  resultTitle.className = 'result-title';

  const selectedWords = document.createElement('div');
  selectedWords.className = 'sentence-result';

  resultSection.append(resultTitle, selectedWords);

  fetchPuzzleSentence().then((sentence) => {
    const words = sentence.split(' ');
    const randomWords = [...words].sort(() => Math.random() - 0.5);

    randomWords.forEach((word) => {
      const card = document.createElement('button');
      card.className = 'card-button';
      card.textContent = word;

      card.addEventListener('click', () => {
        if (card.parentElement === puzzleWords) {
          selectedWords.appendChild(card);
        } else {
          puzzleWords.appendChild(card);
        }
      });
      puzzleWords.append(card);
    });
  });

  main.append(puzzleSection, resultSection);
  container.append(header, main);
  return container;
}
