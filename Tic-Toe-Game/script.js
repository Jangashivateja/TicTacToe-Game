const cells = document.querySelectorAll("[data-cell]");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X"; // Player always starts
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function startGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  currentPlayer = "X";
  statusText.textContent = "Your Turn (X)";
  cells.forEach((cell, index) => {
    cell.textContent = "";
    cell.className = "cell";
    cell.addEventListener("click", () => handleClick(cell, index));
  });
}

function handleClick(cell, index) {
  if (!gameActive || board[index] !== "" || currentPlayer !== "X") return;

  makeMove(index, "X");

  if (checkGameOver("X")) return;

  // Delay computer move
  setTimeout(() => {
    let move = getBestMove();
    if (move !== -1) {
      makeMove(move, "O");
      checkGameOver("O");
    }
  }, 500);
}

function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;
  cells[index].classList.add(player.toLowerCase());
  cells[index].removeEventListener("click", handleClick);
}

function getBestMove() {
  let emptyIndices = board.map((val, i) => val === "" ? i : null).filter(i => i !== null);
  if (emptyIndices.length === 0) return -1;

  // Random move (easy AI)
  return emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
}

function checkGameOver(player) {
  const won = WINNING_COMBINATIONS.find(combo => 
    combo.every(i => board[i] === player)
  );

  if (won) {
    won.forEach(i => cells[i].classList.add("win"));
    statusText.textContent = player === "X" ? "You Win! 🎉" : "Computer Wins 🤖";
    gameActive = false;
    return true;
  }

  if (board.every(cell => cell !== "")) {
    statusText.textContent = "It's a Draw!";
    gameActive = false;
    return true;
  }

  currentPlayer = player === "X" ? "O" : "X";
  statusText.textContent = currentPlayer === "X" ? "Your Turn (X)" : "Computer Thinking...";
  return false;
}

restartBtn.addEventListener("click", startGame);

// Start game
startGame();
