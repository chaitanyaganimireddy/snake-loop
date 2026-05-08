const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;

let snake, food, direction, score, game;

// ---------------- INIT GAME ----------------
function initGame() {
  snake = [{ x: 9 * box, y: 9 * box }];
  direction = null;
  score = 0;

  document.getElementById("score").innerText = score;

  food = {
    x: Math.floor(Math.random() * 19) * box,
    y: Math.floor(Math.random() * 19) * box
  };

  clearInterval(game);
  game = setInterval(drawGame, 120);
}

// ---------------- KEYBOARD CONTROLS ----------------
document.addEventListener("keydown", changeDirection);

function changeDirection(event) {
  if (event.keyCode == 37 && direction != "RIGHT") direction = "LEFT";
  else if (event.keyCode == 38 && direction != "DOWN") direction = "UP";
  else if (event.keyCode == 39 && direction != "LEFT") direction = "RIGHT";
  else if (event.keyCode == 40 && direction != "UP") direction = "DOWN";
}

// ---------------- SWIPE CONTROLS (MOBILE) ----------------
let startX = 0;
let startY = 0;

canvas.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
});

canvas.addEventListener("touchend", (e) => {
  let endX = e.changedTouches[0].clientX;
  let endY = e.changedTouches[0].clientY;

  let diffX = endX - startX;
  let diffY = endY - startY;

  if (Math.abs(diffX) > Math.abs(diffY)) {
    if (diffX > 0 && direction != "LEFT") direction = "RIGHT";
    else if (diffX < 0 && direction != "RIGHT") direction = "LEFT";
  } else {
    if (diffY > 0 && direction != "UP") direction = "DOWN";
    else if (diffY < 0 && direction != "DOWN") direction = "UP";
  }
});

// ---------------- GAME LOOP ----------------
function drawGame() {

  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // snake
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "lime" : "green";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  // food
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  let headX = snake[0].x;
  let headY = snake[0].y;

  // movement
  if (direction === "LEFT") headX -= box;
  if (direction === "RIGHT") headX += box;
  if (direction === "UP") headY -= box;
  if (direction === "DOWN") headY += box;

  // 🌍 wrap walls
  if (headX < 0) headX = canvas.width - box;
  else if (headX >= canvas.width) headX = 0;

  if (headY < 0) headY = canvas.height - box;
  else if (headY >= canvas.height) headY = 0;

  // eat food
  if (headX === food.x && headY === food.y) {
    score++;
    document.getElementById("score").innerText = score;

    food = {
      x: Math.floor(Math.random() * 19) * box,
      y: Math.floor(Math.random() * 19) * box
    };
  } else {
    snake.pop();
  }

  let newHead = { x: headX, y: headY };

  // ❌ self collision only game over
  if (collision(newHead, snake)) {
    clearInterval(game);
    alert("Game Over! Score: " + score);
    return;
  }

  snake.unshift(newHead);
}

// ---------------- COLLISION ----------------
function collision(head, array) {
  for (let i = 0; i < array.length; i++) {
    if (head.x === array[i].x && head.y === array[i].y) {
      return true;
    }
  }
  return false;
}

// ---------------- RESTART ----------------
function restartGame() {
  initGame();
}

// start
initGame();