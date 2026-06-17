// Normally, a JavaScript file is structured in the following way:
// 1. Get elements from HTML (DOM)
// 2. Store data (variables / state)
// 3. Define functions (actions / logic)
// 4. Listen for events (clicks, input, etc.)
// 5. Start the app (initialize)

// ---------------------
// GAME STATE
// ---------------------

let score = 0;
let timeLeft = 10;
let gameRunning = false;

let timer;

// ---------------------
// DOM ELEMENTS
// ---------------------

const box = document.getElementById("box");

const scoreText =
  document.getElementById("score");

const timeText =
  document.getElementById("time");

const finalScore =
  document.getElementById("final-score");

const highScoreText =
  document.getElementById("high-score");

const startScreen =
  document.getElementById("start-screen");

const gameScreen =
  document.getElementById("game-screen");

const gameOverScreen =
  document.getElementById("game-over");

const startBtn =
  document.getElementById("start-btn");

const restartBtn =
  document.getElementById("restart-btn");

// ---------------------
// MOVE BOX
// ---------------------

function moveBox() {

  const x =
    Math.random() *
    (window.innerWidth - 100);

  const y =
    Math.random() *
    (window.innerHeight - 150);

  box.style.left = x + "px";
  box.style.top = y + "px";

}

// ---------------------
// TIMER
// ---------------------

function startTimer() {

  timer = setInterval(() => {

    timeLeft--;

    timeText.textContent = timeLeft;

    if (timeLeft <= 0) {

      clearInterval(timer);

      endGame();

    }

  }, 1000);

}

// ---------------------
// END GAME
// ---------------------

function endGame() {

  gameRunning = false;

  gameScreen.classList.add("hidden");

  gameOverScreen.classList.remove("hidden");

  finalScore.textContent = score;

  let highScore =
    localStorage.getItem("highScore");

  if (highScore === null) {
    highScore = 0;
  }

  if (score > highScore) {

    highScore = score;

    localStorage.setItem(
      "highScore",
      highScore
    );

  }

  highScoreText.textContent =
    highScore;

}

// ---------------------
// START GAME
// ---------------------

startBtn.addEventListener(
  "click",
  () => {

    startScreen.classList.add(
      "hidden"
    );

    gameScreen.classList.remove(
      "hidden"
    );

    score = 0;
    timeLeft = 10;

    gameRunning = true;

    scoreText.textContent = score;

    timeText.textContent = timeLeft;

    moveBox();

    startTimer();

  }
);

// ---------------------
// BOX CLICK
// ---------------------

box.addEventListener(
  "click",
  () => {

    if (!gameRunning) return;

    score++;

    scoreText.textContent =
      score;

    box.classList.add("pop");

    setTimeout(() => {

      box.classList.remove("pop");

    }, 200);

    moveBox();

  }
);

// ---------------------
// RESTART
// ---------------------

restartBtn.addEventListener(
  "click",
  () => {

    location.reload();

  }
);