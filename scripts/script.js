const infoModal = document.getElementById("info-modal");
const openModalBtn = document.querySelector(".open-modal-btn");
const closeModalBtn = document.querySelector(".close-modal-btn");
const overlay = document.querySelector(".body-overlay");

const prevCardImage = document.querySelector(".prev img");
const prevCardTitle = document.querySelector(".prev span");
const prevCardPlayButton = document.querySelector(".prev a");

const selectedCardImage = document.querySelector(".selected img");
const selectedCardTitle = document.querySelector(".selected span");
const selectedCardPlayButton = document.querySelector(".selected a");

const nextCardImage = document.querySelector(".next img");
const nextCardTitle = document.querySelector(".next span");
const nextCardPlayButton = document.querySelector(".next a");

const arrowNextBtn = document.getElementById("arrow-button-next");
const arrowPrevBtn = document.getElementById("arrow-button-prev");

const games = [
  {
    title: "Wordle",
    imageLink: "images/wordle-full.png",
    altDesc: "Photo of Wordle Game",
  },
  {
    title: "Rock-Paper-Scissors",
    imageLink: "images/rps-full.png",
    altDesc: "Photo of Rock-Paper-Scissors Game",
  },
  {
    title: "Tic-Tac-Toe",
    imageLink: "images/tictactoe-full.png",
    altDesc: "Photo of Tic-Tac-Toe Game",
  },
];

let currentIndex = 0;

const displayCarousel = (currIndex) => {
  const count = games.length;
  const index = ((currIndex % count) + count) % count;
  const prevIndex = (index - 1 + count) % count;
  const nextIndex = (index + 1) % count;

  prevCardTitle.innerText = games[prevIndex].title;
  prevCardImage.src = games[prevIndex].imageLink;
  prevCardImage.setAttribute("alt", games[prevIndex].altDesc);
  prevCardPlayButton.setAttribute("href", getGameLink(games[prevIndex].title));

  selectedCardTitle.innerText = games[index].title;
  selectedCardImage.src = games[index].imageLink;
  selectedCardImage.setAttribute("alt", games[index].altDesc);
  selectedCardPlayButton.setAttribute("href", getGameLink(games[index].title));

  nextCardTitle.innerText = games[nextIndex].title;
  nextCardImage.src = games[nextIndex].imageLink;
  nextCardImage.setAttribute("alt", games[nextIndex].altDesc);
  nextCardPlayButton.setAttribute("href", getGameLink(games[nextIndex].title));
};

const getGameLink = (title) => {
  switch (title) {
    case "Tic-Tac-Toe":
      return "pages/tic-tac-toe/tic-tac-toe.html";
    case "Rock-Paper-Scissors":
      return "pages/rock-paper-scissors/rock-paper-scissors.html";
    case "Wordle":
      return "pages/wordle/wordle.html";
    default:
      break;
  }
};

openModalBtn.addEventListener("click", () => {
  infoModal.hidden = false;
  overlay.hidden = false;
});

closeModalBtn.addEventListener("click", () => {
  infoModal.hidden = true;
  overlay.hidden = true;
});

arrowNextBtn.addEventListener("click", () => {
  displayCarousel(++currentIndex);
});

arrowPrevBtn.addEventListener("click", () => {
  displayCarousel(--currentIndex);
});

window.onload = () => {
  displayCarousel(currentIndex);
};
