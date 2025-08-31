const boardSize = 20;
const board = document.getElementById("game-board");
const scoreDisplay = document.getElementById("score");
const startButton = document.getElementById("start-button");

let snake = [];
let dx = 1;
let dy = 0;
let food = {};
let score = 0;
let intervalId = null;

function drawGame() {
  board.innerHTML = "";
  for (let y = 0; y < boardSize; y++) {
    for (let x = 0; x < boardSize; x++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");

      if (x === food.x && y === food.y) {
        cell.classList.add("food");
      }

      for (let segment of snake) {
        if (segment.x === x && segment.y === y) {
          cell.classList.add("snake");
        }
      }

      board.appendChild(cell);
    }
  }
}

function moveSnake() {
  const head = { x: snake[0].x + dx, y: snake[0].y + dy };
  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 1;
    scoreDisplay.textContent = "Punkte : " + score;
    generateFood();
  } else {
    snake.pop();
  }
}

function generateFood() {
  food = {
    x: Math.floor(Math.random() * boardSize),
    y: Math.floor(Math.random() * boardSize),
  };
}

function changeDirection(event) {
  const key = event.key;
  if (key === "ArrowUp" && dy !== 1) { dx = 0; dy = -1; }
  else if (key === "ArrowDown" && dy !== -1) { dx = 0; dy = 1; }
  else if (key === "ArrowLeft" && dx !== 1) { dx = -1; dy = 0; }
  else if (key === "ArrowRight" && dx !== -1) { dx = 1; dy = 0; }
}

function isGameOver() {
  const head = snake[0];
  if (head.x < 0 || head.x >= boardSize || head.y < 0 || head.y >= boardSize) {
    return true;
  }
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      return true;
    }
  }
  return false;
}

function gameLoop() {
  if (isGameOver()) {
    clearInterval(intervalId);
    alert("Game Over! Score: " + score);
    return;
  }
  moveSnake();
  drawGame();
}

function resetGame() {
  snake = [{ x: 10, y: 10 }];
  dx = 1;
  dy = 0;
  score = 0;
  scoreDisplay.textContent = "Punkte : 0";
  generateFood();
  drawGame();
}

startButton.addEventListener("click", () => {
  if (intervalId) clearInterval(intervalId);
  resetGame();
  intervalId = setInterval(gameLoop, 200);
});

document.addEventListener("keydown", changeDirection);
drawGame();
