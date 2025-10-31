const infoModal = document.getElementById("info-modal");
const overlay = document.querySelector(".body-overlay");
const openModalBtn = document.querySelector(".open-modal-btn");
const closeModalBtn = document.querySelector(".close-modal-btn");
const resetBtn = document.querySelector(".reset-btn");

const keyboard = document.querySelector(".keyboard");
const keyboardTop = document.getElementById("keyboard-top");
const keyboardMiddle = document.getElementById("keyboard-middle");
const keyboardBottom = document.getElementById("keyboard-bottom");

const container = document.querySelector(".game-container");

const topRow = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
const middleRow = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];
const bottomRow = ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACK"];

let allWords = [];
let secretWord = "";
let tries = 0;
let currentWord = [];
let isGameActive = true;

const loadDictionary = async () => {
  try {
    const wordlesRes = await fetch("assets/wordles.json");
    const wordles = await wordlesRes.json();

    const nonwordlesRes = await fetch("assets/nonwordles.json");
    const nonwordles = await nonwordlesRes.json();

    if (!wordlesRes.ok || !nonwordlesRes.ok) {
      alert("Response not ok!");
      return;
    }

    allWords = [...wordles, ...nonwordles];
    console.log(`Successfully loaded ${allWords.length} words`);
    secretWord = getRandomWord(wordles);
  } catch (err) {
    console.error(`Error: ${err}`);
  }
};

const getRandomWord = (wordles) => {
  if (wordles.length === 0) {
    console.log("Dictionary not loaded!");
    return null;
  }
  const index = Math.floor(Math.random() * wordles.length);
  secretWord = wordles[index];
  return secretWord;
};

const isFullWord = () => {
  return currentWord.length === 5;
};

const addLetter = (letter) => {
  if (!isFullWord() && currentWord.length < 5) {
    currentWord.push(letter);
    const index = currentWord.length - 1;
    const currentBox = document.getElementById(`box-${tries}${index}`);
    currentBox.innerText = letter.toUpperCase();
  }
};

const checkLetter = (box, count, index) => {
  const currentLetter = box.innerText.toLowerCase();
  const currentKey = document.getElementById(`key-${currentLetter}`);
  const initial = count;

  if (currentLetter === secretWord[index]) {
    setTimeout(() => {
      box.classList.add("right");
      if (currentKey.classList.contains("exists"))
        currentKey.classList.remove("exists");
      currentKey.classList.add("right");
    }, index * 200);
    count++;
  } else if (initial === count) {
    if (secretWord.includes(currentLetter)) {
      setTimeout(() => {
        box.classList.add("exists");
        if (!currentKey.classList.contains("right"))
          currentKey.classList.add("exists");
      }, index * 200);
    } else {
      setTimeout(() => {
        box.classList.add("wrong-box");
        currentKey.classList.add("wrong-key");
      }, index * 200);
    }
  }
  setTimeout(() => {
    box.classList.add("flipping");
  }, index * 200);
  box.classList.remove("box");
  box.classList.add("used-box");
  return count;
};

const eraseLetter = () => {
  if (currentWord.length > 0) {
    const erasedBox = document.getElementById(
      `box-${tries}${currentWord.length - 1}`
    );
    erasedBox.innerText = "";
    currentWord.pop();
  }
};

const guess = () => {
  if (currentWord.length !== 5) return;
  if (!allWords.includes(currentWord.join(""))) {
    alert("Word does not exist! Try again.");
    return;
  }
  const currentRowNL = document.querySelectorAll(".box");

  let rightCount = 0;
  for (let i = 0; i < 5; i++) {
    rightCount = checkLetter(currentRowNL[i], rightCount, i);
  }
  tries++;
  currentWord = [];
  setTimeout(() => {
    if (rightCount === 5) {
      alert(
        `Congratulations! The word was: ${secretWord.toUpperCase()}. Reset to play again.`
      );
      isGameActive = false;
    } else checkTries();
  }, 1000);
};

const checkTries = () => {
  if (tries === 6) {
    alert(`The word was: ${secretWord.toUpperCase()}. Reset to play again.`);
    isGameActive = false;
  }
};

const createKeyboard = () => {
  createRow(keyboardTop, topRow);
  createRow(keyboardMiddle, middleRow);
  createRow(keyboardBottom, bottomRow);
};

const createRow = (container, letters) => {
  for (let i = 0; i < letters.length; i++) {
    const letter = letters[i];
    const key = document.createElement("div");
    key.className = "key";
    key.id = `key-${letter.toLowerCase()}`;
    key.ariaLabel = `add ${letter}`;
    key.textContent = letter;
    key.tabIndex = 0;
    key.addEventListener("click", (e) => handleKey(e));

    container.appendChild(key);
  }
};

const createGrid = () => {
  const grid = document.createElement("div");
  grid.className = "grid";

  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 5; j++) {
      createBox(grid, i, j);
    }
  }
  container.appendChild(grid);
};

const createBox = (grid, row, col) => {
  const box = document.createElement("div");
  box.className = "box";
  box.id = `box-${row}${col}`;
  box.textContent = "";
  box.tabIndex = 0;

  grid.appendChild(box);
  return box;
};

const resetDisplay = () => {
  container.innerHTML = "";
  keyboardTop.innerHTML = "";
  keyboardMiddle.innerHTML = "";
  keyboardBottom.innerHTML = "";

  isGameActive = true;
  tries = 0;
  currentWord = [];
  createGrid();
  createKeyboard();
  loadDictionary();
};

const openModal = () => {
  infoModal.hidden = false;
  overlay.hidden = false;
};

const closeModal = () => {
  infoModal.hidden = true;
  overlay.hidden = true;
};

const handleKey = (e) => {
  // handle both keyboard clicks and window typing
  const pressedKey = e.key || e.target.textContent;

  if (isGameActive) {
    if (pressedKey.length === 1 && /[a-zA-Z]/.test(pressedKey)) {
      addLetter(pressedKey.toLowerCase());
    } else if (pressedKey === "Enter" || pressedKey === "ENTER") {
      guess();
    } else if (pressedKey === "Backspace" || pressedKey === "BACK")
      eraseLetter();
  }
};

openModalBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);
resetBtn.addEventListener("click", resetDisplay);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !infoModal.hidden) {
    closeModal();
  }
});

window.addEventListener("keydown", (e) => handleKey(e));

window.onload = function () {
  createKeyboard();
  createGrid();
  loadDictionary();
};
