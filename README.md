<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Web Game Mini - Né Chướng Ngại Vật</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="game-wrap">
    <div class="hud">
      <span>Điểm: <strong id="score">0</strong></span>
      <span>Kỷ lục: <strong id="best">0</strong></span>
    </div>
    <canvas id="game" width="640" height="420"></canvas>
    <div class="controls">
      Dùng <strong>A / D</strong> hoặc <strong>← / →</strong> để di chuyển • Nhấn <strong>Space</strong> để chơi lại
    </div>
  </main>
  <script src="game.js"></script>
</body>
</html>