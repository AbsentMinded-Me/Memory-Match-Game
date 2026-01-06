const cards = document.querySelectorAll(".card");
const movesDisplay = document.querySelector("#moves");
const timeDisplay = document.querySelector(".stats span:first-child");
const restartBtn = document.querySelector(".restart-btn");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;
let timer;
let seconds = 0;

/* ---------------- TIMER ---------------- */
function startTimer() {
  timer = setInterval(() => {
    seconds++;
    let mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    let secs = String(seconds % 60).padStart(2, "0");
    timeDisplay.textContent = `${mins}:${secs}`;
  }, 1000);
}

/* ---------------- FLIP CARD ---------------- */
function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add("flip");

  if (!firstCard) {
    firstCard = this;
    if (moves === 0 && seconds === 0) startTimer();
    return;
  }

  secondCard = this;
  moves++;
  movesDisplay.textContent = moves;

  checkMatch();
}

/* ---------------- CHECK MATCH ---------------- */
function checkMatch() {
  const isMatch =
    firstCard.querySelector(".card-back").textContent ===
    secondCard.querySelector(".card-back").textContent;

  isMatch ? disableCards() : unflipCards();
}

/* ---------------- MATCHED ---------------- */
function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  matchedPairs++;

  resetBoard();

  if (matchedPairs === cards.length / 2) {
    clearInterval(timer);
    setTimeout(() => {
      alert(`🎉 You won in ${moves} moves and ${timeDisplay.textContent} time!`);
    }, 300);
  }
}

/* ---------------- NOT MATCHED ---------------- */
function unflipCards() {
  lockBoard = true;

  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    resetBoard();
  }, 800);
}

/* ---------------- RESET TURN ---------------- */
function resetBoard() {
  [firstCard, secondCard, lockBoard] = [null, null, false];
}

/* ---------------- SHUFFLE CARDS ---------------- */
(function shuffle() {
  cards.forEach(card => {
    let randomPos = Math.floor(Math.random() * cards.length);
    card.style.order = randomPos;
  });
})();

/* ---------------- RESTART GAME ---------------- */
restartBtn.addEventListener("click", () => {
  clearInterval(timer);
  seconds = 0;
  moves = 0;
  matchedPairs = 0;

  timeDisplay.textContent = "00:00";
  movesDisplay.textContent = "0";

  cards.forEach(card => {
    card.classList.remove("flip");
    card.addEventListener("click", flipCard);
    card.style.order = Math.floor(Math.random() * cards.length);
  });

  resetBoard();
});

/* ---------------- EVENT LISTENERS ---------------- */
cards.forEach(card => card.addEventListener("click", flipCard));
