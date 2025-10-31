const infoModal = document.getElementById("info-modal");
const openModalBtn = document.querySelector(".open-modal-btn");
const closeModalBtn = document.querySelector(".close-modal-btn");
const overlay = document.querySelector(".body-overlay");
const board = document.querySelectorAll(".cell-button");
const tableDiv = document.querySelector(".table");
const playBtn = document.getElementById("play-btn");
const resetBtn = document.getElementById("reset-btn");
const scoreOneSpan = document.getElementById("score-one");
const scoreTwoSpan = document.getElementById("score-two");
const playerOneSpan = document.getElementById("player-one");
const playerTwoSpan = document.getElementById("player-two");

const winningFormulas = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let gameActive = false;
let currentPlayer = "X";
let boardState = ["", "", "", "", "", "", "", "", ""];
let scorePlayerOne = 0;
let scorePlayerTwo = 0;
let prevWinner = null;

const startGame = () => {
  gameActive = true;
  currentPlayer = prevWinner || "X";
  boardState = ["", "", "", "", "", "", "", "", ""];
  clearBoard();
  enableCells();
  updateScoreDisplay();
  highlightTurn();
};

const clearBoard = () => {
  board.forEach((cell) => {
    cell.innerText = "";
    cell.style.color = "";
  });
};

const enableCells = () => {
  board.forEach((cell) => {
    cell.disabled = false;
  });
};

const disableCells = () => {
  board.forEach((cell) => {
    cell.disabled = true;
  });
};

const makeMove = (cellIndex, cell) => {
  if (!gameActive || boardState[cellIndex] !== "") {
    return;
  }

  boardState[cellIndex] = currentPlayer;
  cell.innerText = currentPlayer;
  cell.style.color = currentPlayer === "X" ? "var(--blue)" : "var(--orange)";

  const winningFormula = checkWin(currentPlayer);
  if (winningFormula) {
    gameActive = false;
    disableCells();
    highlightWinnerCells(winningFormula);

    prevWinner = currentPlayer;
    currentPlayer === "X" ? scorePlayerOne++ : scorePlayerTwo++;
    updateScoreDisplay();

    setTimeout(() => {
      alert(`${currentPlayer} wins this round!`);
      board.forEach((cell) => cell.classList.remove("winner-cell"));

      if (scorePlayerOne === 2) {
        alert("PLAYER ONE wins the match!");
        resetGame();
      } else if (scorePlayerTwo === 2) {
        alert("PLAYER TWO wins the match!");
        resetGame();
      } else {
        startGame();
      }
    }, 100);
    return;
  }

  if (checkTie()) {
    gameActive = false;
    disableCells();
    setTimeout(() => {
      alert("It's a tie!");
      startGame();
    }, 100);
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  highlightTurn();
};

const checkWin = (player) => {
  return winningFormulas.find((formula) =>
    formula.every((index) => boardState[index] === player)
  );
};

const checkTie = () => {
  return boardState.every((cell) => cell !== "");
};

const updateScoreDisplay = () => {
  scoreOneSpan.innerText = scorePlayerOne;
  scoreTwoSpan.innerText = scorePlayerTwo;
};

const highlightTurn = () => {
  if (currentPlayer === "X") {
    playerOneSpan.style.color = "var(--blue)";
    playerTwoSpan.style.color = "var(--black)";
  } else {
    playerOneSpan.style.color = "var(--black)";
    playerTwoSpan.style.color = "var(--red)";
  }
};

const highlightWinnerCells = (winFormula) => {
  winFormula.forEach((index) => {
    board[index].classList.add("winner-cell");
  });
};

const resetGame = () => {
  scorePlayerOne = 0;
  scorePlayerTwo = 0;
  gameActive = false;
  currentPlayer = "X";
  boardState = ["", "", "", "", "", "", "", "", ""];
  clearBoard();
  disableCells();
  updateScoreDisplay();
  playerOneSpan.style.color = "var(--black)";
  playerTwoSpan.style.color = "var(--black)";
  board.forEach((cell) => cell.classList.remove("winner-cell"));
  prevWinner = null;
};

openModalBtn.addEventListener("click", () => {
  infoModal.hidden = false;
  overlay.hidden = false;
});

closeModalBtn.addEventListener("click", () => {
  infoModal.hidden = true;
  overlay.hidden = true;
});

playBtn.addEventListener("click", startGame);

resetBtn.addEventListener("click", resetGame);

tableDiv.addEventListener("click", (event) => {
  if (event.target.classList.contains("cell-button")) {
    const cellIndex = Array.from(board).indexOf(event.target);
    makeMove(cellIndex, event.target);
  }
});

window.onload = () => {
  disableCells();
  updateScoreDisplay();
};
