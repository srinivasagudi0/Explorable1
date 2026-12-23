
let secretNumber = Math.floor(Math.random() * 1000) + 1;
let guessesLeft = 10;
let minimum = 1;
let maximum = 1000;
let gameOver = false;

// Get HTML elements
const guessInput = document.getElementById("guess");
const feedback = document.getElementById("feedback");
const guessButton = document.getElementById("guess-button");
const midpointButton = document.getElementById("sm");
const restartButton = document.getElementById("restart");
const progressBar = document.querySelector(".progress-bar");
