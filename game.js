const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");

const keys = {};
let player, obstacles, score, best, gameOver, spawnTimer, lastTime;

best = Number(localStorage.getItem("webgame_best") || 0);
bestEl.textContent = best;

function resetGame() {
  player = { x: canvas.width / 2 - 20, y: canvas.height - 46, w: 40, h: 24, speed: 340 };
  obstacles = [];
  score = 0;
  gameOver = false;
  spawnTimer = 0;
  lastTime = performance.now();
  scoreEl.textContent = 0;
}

window.addEventListener("keydown", (e) => {
  keys[e.code] = true;
  if (e.code === "Space" && gameOver) resetGame();
});
window.addEventListener("keyup", (e) => { keys[e.code] = false; });

function update(dt) {
  if (gameOver) return;

  if (keys["ArrowLeft"] || keys["KeyA"]) player.x -= player.speed * dt;
  if (keys["ArrowRight"] || keys["KeyD"]) player.x += player.speed * dt;
  player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));

  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    const size = 22 + Math.random() * 26;
    obstacles.push({
      x: Math.random() * (canvas.width - size),
      y: -size,
      w: size,
      h: size,
      vy: 150 + Math.min(260, score * 4) + Math.random() * 90
    });
    spawnTimer = Math.max(0.28, 0.85 - score * 0.01);
  }

  for (let i = obstacles.length - 1; i >= 0; i--) {
    const ob = obstacles[i];
    ob.y += ob.vy * dt;

    const hit =
      player.x < ob.x + ob.w &&
      player.x + player.w > ob.x &&
      player.y < ob.y + ob.h &&
      player.y + player.h > ob.y;

    if (hit) {
      gameOver = true;
      if (score > best) {
        best = score;
        localStorage.setItem("webgame_best", best);
        bestEl.textContent = best;
      }
      break;
    }

    if (ob.y > canvas.height) {
      obstacles.splice(i, 1);
      score += 1;
      scoreEl.textContent = score;
    }
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#38bdf8";
  ctx.fillRect(player.x, player.y, player.w, player.h);

  ctx.fillStyle = "#f43f5e";
  for (const ob of obstacles) ctx.fillRect(ob.x, ob.y, ob.w, ob.h);

  if (gameOver) {
    ctx.fillStyle = "rgba(2, 6, 23, 0.72)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 32px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2 - 10);
    ctx.font = "16px system-ui";
    ctx.fillText("Nhấn Space để chơi lại", canvas.width / 2, canvas.height / 2 + 26);
  }
}

function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

resetGame();
requestAnimationFrame(loop);