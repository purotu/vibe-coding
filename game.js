let x = 200, y = 200;
let cx = 100, cy = 100;   // kolikko
let bx = 0, by = 0;       // pommi
let bombActive = false;

let score = 0;
let highScore = 0;

let coinSound;
let bombSound;
let gameOverSound;        // 🔊 game over -ääni
let newRecordSound; // 🔊 uusi ennätys -ääni
let bgColor;

// ⏱️ Ajastin
let timeLimit = 15;
let startTime;
let gameOver = false;
let gameOverPlayed = false; // estää äänen toiston

function setup() {

  let savedHighScore = localStorage.getItem("highScore");
  if (savedHighScore !== null) {
    highScore = int(savedHighScore);
  }

  createCanvas(windowWidth, windowHeight);
  textSize(18);

  coinSound = loadSound('assets/coin.mp3');
  bombSound = loadSound('assets/boom.mp3');
  gameOverSound = loadSound('assets/game-over.mp3');
  newRecordSound = loadSound('assets/new-record.mp3');

  resetGame();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function resetGame() {
  x = width / 2;
  y = height / 2;

  cx = random(20, width - 20);
  cy = random(20, height - 20);

  bombActive = false;
  score = 0;
  bgColor = color(240);

  startTime = millis();
  gameOver = false;
  gameOverPlayed = false;

  newRecord = false;

}

function draw() {
  background(bgColor);

  // Aika
  let elapsed = (millis() - startTime) / 1000;
  let timeLeft = max(0, ceil(timeLimit - elapsed));

  // ⛔ Peli päättyy
  if (timeLeft <= 0 && !gameOver) {
    gameOver = true;

    // 🏆 Tarkista uusi ennätys
    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore);
      newRecord = true;

      if (newRecordSound?.isLoaded()) {
        newRecordSound.play(); // 🔊 UUSI ENNÄTYS
      }
    }

    if (gameOverSound?.isLoaded() && !gameOverPlayed) {
      gameOverSound.play();
      gameOverPlayed = true;
    }
  }


  // Pelaaja
  fill(50, 100, 220);
  circle(x, y, 30);

  // Kolikko
  fill(240, 180, 0);
  circle(cx, cy, 20);

  // Pommi
  if (bombActive) {
    fill(200, 50, 50);
    circle(bx, by, 22);
  }

  // Liike
  if (!gameOver) {
    if (keyIsDown(LEFT_ARROW)) x -= 3;
    if (keyIsDown(RIGHT_ARROW)) x += 3;
    if (keyIsDown(UP_ARROW)) y -= 3;
    if (keyIsDown(DOWN_ARROW)) y += 3;
  }

  x = constrain(x, 15, width - 15);
  y = constrain(y, 15, height - 15);

  // 🪙 Kolikon osuma
  if (!gameOver && dist(x, y, cx, cy) < 25) {
    score++;

    // ⏱️ Lisää aikaa + s
    timeLimit += 1;

    cx = random(20, width - 20);
    cy = random(20, height - 20);

    bgColor = color(random(255), random(255), random(255));

    // 30 % todennäköisyys pommille
    if (random(1) < 0.3) {
      bombActive = true;
      bx = random(20, width - 20);
      by = random(20, height - 20);
    }

    if (coinSound?.isLoaded()) {
      coinSound.play();
    }
  }

  // 💥 Pommin osuma
  if (!gameOver && bombActive && dist(x, y, bx, by) < 26) {
    score = max(0, score - 2);
    bombActive = false;

    if (bombSound?.isLoaded()) {
      bombSound.play();
    }
  }

  // UI
  fill(0);
  text("Pisteet: " + score, 10, 25);
  text("Aika: " + timeLeft, 10, 50);
  text("Ennätys: " + highScore, 10, 75);

  // ❌ Game Over -ruutu
  if (gameOver) {
    textAlign(CENTER, CENTER);
    textSize(48);
    fill(0);
    text("Peli loppui", width / 2, height / 2 - 20);
    textSize(18);
    text("Paina VÄLILYÖNTIÄ aloittaaksesi uudelleen",
         width / 2, height / 2 + 30);
    textAlign(LEFT, BASELINE);
  }
}

// 🔁 Uusi peli välilyönnillä
function keyPressed() {
  if (gameOver && key === ' ') {
    resetGame();
  }
}
