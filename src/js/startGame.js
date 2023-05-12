import data from '../questions.json';
import { createDOMElement } from './utils.js';

export const gameState = { isEnd: false, counter: 0, wordLetters: {} };

function sortData(items) {
  return [...items.sort(() => Math.random() - 0.5)];
}

let questions = sortData(data);
let secretWord = '';

function renderLetter(charIndex) {
  return createDOMElement({
    tagName: 'li',
    textContent: '_',
    classList: ['header-primary'],
    attributes: {
      'data-index': charIndex,
    },
  });
}

/**
 * Retrieves the current secret word.
 * @returns {string[]} - An array of characters representing the secret word.
 */
export function getSecretWord() {
  return secretWord;
}

/**
 * Initializes the game by selecting a new word, rendering its letters, and displaying the hint.
 * @param {Object} elements - An object containing the DOM elements used in the game.
 */
export function startGame(elements) {
  if (questions.length === 0) {
    questions = sortData(data);
  }
  const question = questions.pop();
  secretWord = question.word.split('');
  elements.hint.replaceChildren(question.question);
  gameState.wordLetters = {};
  secretWord.forEach((_, index) => {
    gameState.wordLetters[index] = renderLetter(index);
    elements.wordWrapper.append(gameState.wordLetters[index]);
  });
  // eslint-disable-next-line no-console
  console.log('secret word:', secretWord.join(''));
}
