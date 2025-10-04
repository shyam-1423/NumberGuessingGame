const MIN = 1;
const MAX = 20;
const INITIAL_SCORE = 20;

let targetNumber;
let userGuesses;
let attempts;
let score;
let highscore;
let gameOver;

const guessInput = document.getElementById('guessInput');
const checkBtn = document.getElementById('checkBtn');
const resetBtn = document.getElementById('resetBtn');
const feedback = document.getElementById('feedback');
const guessesList = document.getElementById('guessesList');
const attemptCount = document.getElementById('attemptCount');
const scoreDisplay = document.getElementById('score');
const highscoreDisplay = document.getElementById('highscore');
const errorMessage = document.getElementById('errorMessage');
const gameOverScreen = document.getElementById('gameOver');
const winningNumber = document.getElementById('winningNumber');
const totalAttempts = document.getElementById('totalAttempts');

function initGame() {
    targetNumber = Math.floor(Math.random() * MAX) + MIN;
    userGuesses = [];
    attempts = 0;
    score = INITIAL_SCORE;
    gameOver = false;

    guessInput.value = '';
    guessInput.disabled = false;
    checkBtn.disabled = false;
    guessesList.innerHTML = '';
    attemptCount.textContent = '0';
    scoreDisplay.textContent = score;
    errorMessage.textContent = '';

    feedback.textContent = 'Start guessing...';
    feedback.className = 'feedback info';
    feedback.classList.remove('hidden');

    gameOverScreen.classList.remove('show');

    loadHighscore();
    guessInput.focus();
}

function loadHighscore() {
    const saved = localStorage.getItem('numberGameHighscore');
    highscore = saved ? parseInt(saved) : 0;
    highscoreDisplay.textContent = highscore;
}

function saveHighscore() {
    if (score > highscore) {
        highscore = score;
        localStorage.setItem('numberGameHighscore', highscore);
        highscoreDisplay.textContent = highscore;
    }
}

function validateInput(value) {
    errorMessage.textContent = '';

    if (value === '') {
        errorMessage.textContent = '⚠️ Please enter a number!';
        return false;
    }

    const num = Number(value);

    if (isNaN(num)) {
        errorMessage.textContent = '⚠️ Please enter a valid number!';
        return false;
    }

    if (num < MIN || num > MAX) {
        errorMessage.textContent = `⚠️ Please enter a number between ${MIN} and ${MAX}!`;
        return false;
    }

    if (!Number.isInteger(num)) {
        errorMessage.textContent = '⚠️ Please enter a whole number!';
        return false;
    }

    if (userGuesses.includes(num)) {
        errorMessage.textContent = '⚠️ You already guessed this number!';
        return false;
    }

    return true;
}
function updateScore() {
    if (score > 1) {
        score--;
        scoreDisplay.textContent = score;
    }
}

function displayFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `feedback ${type}`;
}

function addGuessToList(guess) {
    const guessItem = document.createElement('div');
    guessItem.className = 'guess-item';
    guessItem.textContent = guess;
    guessesList.appendChild(guessItem);
}

function handleGuess() {
    const guess = guessInput.value.trim();

    if (!validateInput(guess)) {
        return;
    }

    const guessNum = Number(guess);
    attempts++;
    userGuesses.push(guessNum);

    attemptCount.textContent = attempts;
    addGuessToList(guessNum);
    updateScore();

    if (guessNum === targetNumber) {
        displayFeedback('🎉 Correct Number!', 'correct');
        gameOver = true;
        guessInput.disabled = true;
        checkBtn.disabled = true;

        saveHighscore();

        winningNumber.textContent = targetNumber;
        totalAttempts.textContent = attempts;
        gameOverScreen.classList.add('show');
    } else if (guessNum > targetNumber) {
        displayFeedback('📉 Too high! Try a lower number.', 'wrong');
    } else {
        displayFeedback('📈 Too low! Try a higher number.', 'wrong');
    }

    guessInput.value = '';
    guessInput.focus();
}

checkBtn.addEventListener('click', handleGuess);

guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleGuess();
    }
});

guessInput.addEventListener('input', () => {
    errorMessage.textContent = '';
});

resetBtn.addEventListener('click', initGame);

initGame();