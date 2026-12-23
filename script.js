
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

function updateStats() {
    let possibilities = maximum - minimum + 1;
    let eliminated = ((1000 - possibilities) / 1000) * 100;

    document.getElementById("guesses-left").textContent = guessesLeft;
    document.getElementById("possibilities-left").textContent = possibilities;
    document.getElementById("eliminated-left").textContent =
        eliminated.toFixed(1) + "%";

    let start = ((minimum - 1) / 1000) * 100;
    let end = (maximum / 1000) * 100;

    progressBar.style.background = `linear-gradient(
        to right,
        #dddddd 0%,
        #dddddd ${start}%,
        #76966b ${start}%,
        #76966b ${end}%,
        #dddddd ${end}%,
        #dddddd 100%
    )`;
}
