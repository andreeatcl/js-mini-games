const infoModal = document.querySelector(".info-modal");
const openModalBtn = document.querySelector(".open-modal-btn");
const closeModalBtn = document.querySelector(".close-modal-btn");
const overlay = document.querySelector(".body-overlay");
const resetBtn = document.querySelector(".reset-btn");

const rockBtn = document.getElementById("rock-btn");
const paperBtn = document.getElementById("paper-btn");
const scissorsBtn = document.getElementById("scissors-btn");

const playerScoreSpan = document.getElementById("player-one-score");
const botScoreSpan = document.getElementById("player-two-score");

const topBoardSpan = document.querySelector(".board-top");
const middleBoardSpan = document.querySelector(".board-middle");
const bottomBoardSpan = document.querySelector(".board-bottom");

let playerScore = 0;
let botScore = 0;
const choices = ["ROCK", "PAPER", "SCISSORS"];

const resetDisplay = () => {
  playerScoreSpan.innerText = 0;
  botScoreSpan.innerText = 0;
  playerScore = 0;
  botScore = 0;

  topBoardSpan.innerText = "Let's play Rock-Paper-Scissors!";
  middleBoardSpan.innerText = "Try to beat the Bot.";
  bottomBoardSpan.innerText = "Make your choice!";
};

const updateDisplay = (userChoice, botChoice) => {
  topBoardSpan.innerText = `You chose: ${userChoice}`;
  middleBoardSpan.innerText = `The Bot chose: ${botChoice}`;
  bottomBoardSpan.innerText = displayWinner(userChoice, botChoice);
  playerScoreSpan.innerText = playerScore;
  botScoreSpan.innerText = botScore;
};

const displayWinner = (userChoice, botChoice) => {
  if (userChoice === botChoice) {
    return "You tied! Try again!";
  }

  if (userChoice === "ROCK") {
    if (botChoice === "PAPER") {
      botScore++;
      return "Bot wins the round!";
    }
    playerScore++;
    return "You win the round!";
  }

  if (userChoice === "PAPER") {
    if (botChoice === "SCISSORS") {
      botScore++;
      return "Bot wins the round!";
    }
    playerScore++;
    return "You win the round!";
  }

  if (userChoice === "SCISSORS") {
    if (botChoice === "ROCK") {
      botScore++;
      return "Bot wins the round!";
    }
    playerScore++;
    return "You win the round!";
  }
};

const makeMove = (userChoice) => {
  const botChoice = choices[Math.floor(Math.random() * 3)];
  updateDisplay(userChoice, botChoice);
  setTimeout(checkWinner, 200);
};

const checkWinner = () => {
  if (playerScore >= 3) {
    alert(`You won the game ${playerScore}-${botScore}!`);
    resetDisplay();
  } else if (botScore >= 3) {
    alert(`Bot won the game ${botScore}-${playerScore}!`);
    resetDisplay();
  }
};

const openModal = () => {
  infoModal.hidden = false;
  overlay.hidden = false;
  infoModal.querySelector("button").focus();
};

const closeModal = () => {
  infoModal.hidden = true;
  overlay.hidden = true;
  openModalBtn.focus();
};

// adding timeouts to prevent user double-clicks
rockBtn.addEventListener("click", () => setTimeout(() => makeMove("ROCK"), 50));
paperBtn.addEventListener("click", () =>
  setTimeout(() => makeMove("PAPER"), 50)
);
scissorsBtn.addEventListener("click", () =>
  setTimeout(() => makeMove("SCISSORS"), 50)
);

document.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (k === "r") makeMove("ROCK");
  if (k === "p") makeMove("PAPER");
  if (k === "s") makeMove("SCISSORS");
});

openModalBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);
resetBtn.addEventListener("click", resetDisplay);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !infoModal.hidden) {
    closeModal();
  }
});

window.onload = () => {
  resetDisplay();
};
