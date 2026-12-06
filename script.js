const MIN_NUMBER = 1;
const MAX_NUMBER = 10;
const MAX_ATTEMPTS = 5;

const guessForm = document.querySelector("#guess-form");
const guessInput = document.querySelector("#guess");
const guessButton = guessForm.querySelector("button");
const restartButton = document.querySelector("#restart-button");
const attemptsDisplay = document.querySelector("#attempts");
const feedback = document.querySelector("#feedback");

function generateSecretNumber() {
  return Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;
}

let secretNumber = generateSecretNumber();
let attempts = 0;
let gameFinished = false;

restartButton.addEventListener("click", restartGame);

guessForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (gameFinished) {
    return;
  }

  const guess = Number(guessInput.value.trim());

  if (
    !Number.isInteger(guess) ||
    guess < MIN_NUMBER ||
    guess > MAX_NUMBER
  ) {
    feedback.textContent = `Digite um número inteiro entre ${MIN_NUMBER} e ${MAX_NUMBER}.`;
    return;
  }

  attempts += 1;
  attemptsDisplay.textContent = `Tentativas: ${attempts} de ${MAX_ATTEMPTS}`;

  if (guess === secretNumber) {
    feedback.textContent = `Você acertou! O número era ${secretNumber}.`;
    finishGame();
  } else if (attempts === MAX_ATTEMPTS) {
    feedback.textContent = `Suas tentativas acabaram. O número era ${secretNumber}.`;
    finishGame();
  } else if (guess < secretNumber) {
    feedback.textContent = "O número secreto é maior. Tente novamente.";
  } else {
    feedback.textContent = "O número secreto é menor. Tente novamente.";
  }

  guessInput.value = "";
  if (!gameFinished) {
    guessInput.focus();
  }
});

function finishGame() {
  gameFinished = true;
  guessInput.disabled = true;
  guessButton.disabled = true;
  restartButton.hidden = false;
  restartButton.focus();
}

function restartGame() {
  secretNumber = generateSecretNumber();
  attempts = 0;
  gameFinished = false;

  guessInput.value = "";
  guessInput.disabled = false;
  guessButton.disabled = false;
  attemptsDisplay.textContent = `Tentativas: 0 de ${MAX_ATTEMPTS}`;
  feedback.textContent = `Digite um número inteiro entre ${MIN_NUMBER} e ${MAX_NUMBER}.`;
  restartButton.hidden = true;
  guessInput.focus();
}
