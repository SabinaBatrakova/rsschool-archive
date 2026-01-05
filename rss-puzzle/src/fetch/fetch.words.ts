const DATA_URL =
  'https://raw.githubusercontent.com/rolling-scopes-school/rss-puzzle-data/main/data/wordCollectionLevel1.json';

type Sentence = {
  textExample: string;
};

type Round = {
  words: Sentence[];
};

type GameData = {
  rounds: Round[];
};

export async function fetchPuzzleSentence(): Promise<string> {
  const response = await fetch(DATA_URL);
  const data: GameData = await response.json();

  const round = data.rounds[0];
  const randomWord = round.words[Math.floor(Math.random() * round.words.length)];

  return randomWord.textExample;
}
