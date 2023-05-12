import { gameState, startGame } from './startGame.js';

/**
 * Resets the game state, updates the UI elements, and starts a new game.
 * @param { Object } elements - An object containing the DOM elements used in the game.
 */
export function resetGame(elements) {
  elements.image.setAttribute('src', './images/empty-gallows.png');
  elements.guessesCounter.replaceChildren('0');
  elements.wordWrapper.replaceChildren();
  elements.keyboardWrapper
    .querySelectorAll('.button-keyboard')
    .forEach((button) => button.removeAttribute('disabled'));
  gameState.isEnd = false;
  gameState.counter = 0;
  startGame(elements);
}
