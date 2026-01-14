let x = 200, y = 200;
let cx = 100, cy = 100;
let score = 0;
let coinSound;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textSize(18);
  // Load coin sound
  coinSound = loadSound('assets/coin.mp3');
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  // Optionally, reposition player/coin if needed
}

function draw() {
  background(240);

  // Pelaaja (sinä)
  fill(50, 100, 220);
  circle(x, y, 30);

  // “Kolikko”
  fill(240, 180, 0);
  circle(cx, cy, 20);

  // Liike nuolinäppäimillä
  if (keyIsDown(LEFT_ARROW)) x -= 3;
  if (keyIsDown(RIGHT_ARROW)) x += 3;
  if (keyIsDown(UP_ARROW)) y -= 3;
  if (keyIsDown(DOWN_ARROW)) y += 3;

  // Pidä hahmo ruudussa
  x = constrain(x, 15, width - 15);
  y = constrain(y, 15, height - 15);

  // Osuma = piste + uusi kolikon paikka
  let d = dist(x, y, cx, cy);
  if (d < 25) {
    score++;
    cx = random(20, width - 20);
    cy = random(20, height - 20);
    if (coinSound && coinSound.isLoaded()) {
      coinSound.play();
    }
  }

  fill(0);
  text("Pisteet: " + score, 10, 25);
}
