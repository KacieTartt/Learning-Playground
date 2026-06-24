let time = 0;
let tailAngle = 0;
let blinkTimer = 0;
let isBlinking = false;
let blink2Timer = 0;
let isBlinking2 = false;
let pawBatTimer = 0;
let purring = false;
let pounceTimer = 0;
let isPouncing = false;
let wiggleTimer = 0;
let yarn = { x: 0, y: 0, vx: 0, vy: 0, dragging: false };

function setup() {
  createCanvas(750, 500);
  yarn.x = 380;
  yarn.y = 340;
}

function draw() {
  time += 0.02;
  background(245, 240, 230);

  drawRug();
  drawOttoman();
  drawShadow();
  drawKitten1();
  drawKitten2();
  drawYarnBall();
  drawInstructions();

  updateBlink();
  updateBlink2();
  updateYarn();
  updatePounce();
}

// --- Rug (left side) ---
function drawRug() {
  push();
  fill(190, 185, 160);
  noStroke();
  rectMode(CENTER);
  rect(220, 330, 360, 260, 20);

  stroke(175, 170, 145);
  strokeWeight(2);
  for (let y = 215; y < 445; y += 18) {
    for (let x = 60; x < 390; x += 24) {
      let offset = (y % 36 === 0) ? 12 : 0;
      line(x + offset, y, x + offset + 16, y);
      if (y + 9 < 445) {
        line(x + offset + 16, y, x + offset + 16, y + 9);
      }
    }
  }
  pop();
}

// --- Woven ottoman (right side) ---
function drawOttoman() {
  push();
  translate(580, 310);
  noStroke();

  // ottoman body
  fill(200, 180, 150);
  ellipse(0, 20, 200, 60);
  ellipse(0, 0, 200, 140);

  // concentric ring pattern
  let colors = [
    [110, 80, 60],
    [210, 190, 155],
    [180, 165, 135],
    [110, 80, 60],
    [220, 200, 165],
    [190, 175, 145],
  ];
  for (let i = colors.length - 1; i >= 0; i--) {
    let r = 90 - i * 14;
    fill(colors[i][0], colors[i][1], colors[i][2]);
    ellipse(0, -10, r * 2, r * 1.4);
  }

  // woven texture on rings
  stroke(0, 0, 0, 15);
  strokeWeight(0.5);
  for (let a = 0; a < TWO_PI; a += 0.15) {
    let rx = cos(a) * 85;
    let ry = sin(a) * 60 - 10;
    line(0, -10, rx, ry);
  }
  pop();
}

function drawShadow() {
  push();
  noStroke();
  fill(0, 0, 0, 20);
  ellipse(200, 350, 180, 45);
  ellipse(580, 360, 160, 40);
  pop();
}

// --- Kitten 1: lying on side on the rug (original) ---
function drawKitten1() {
  push();
  translate(190, 290);

  let breathe = sin(time * 2) * 2;

  noStroke();
  fill(250, 245, 235);
  ellipse(0, 0 + breathe, 120, 65 + breathe);

  fill(255, 250, 242);
  ellipse(10, 10 + breathe, 75, 40);

  drawLeg(-30, 25 + breathe, -0.3, false);
  drawLeg(-15, 28 + breathe, 0.1, false);

  let batOffset = sin(pawBatTimer) * 8;
  drawLeg(35, 15 + breathe, 0.4, true, batOffset);
  drawLeg(45, 18 + breathe, 0.2, true, 0);

  tailAngle = sin(time * 1.5) * 0.4;
  drawTail(-55, 10 + breathe);

  drawHead1(50, -15 + breathe * 0.5);

  pop();
}

function drawLeg(x, y, angle, isFront, batOff) {
  push();
  translate(x, y);
  rotate(angle);

  fill(250, 245, 235);
  noStroke();
  ellipse(0, 0, 20, 42);

  fill(110, 85, 70);
  if (isFront && batOff) {
    ellipse(batOff, 16, 14, 12);
    fill(180, 140, 130);
    for (let i = -1; i <= 1; i++) {
      ellipse(batOff + i * 3.5, 20, 3.5, 3.5);
    }
  } else {
    ellipse(0, 16, 14, 12);
  }
  pop();
}

function drawTail(x, y) {
  push();
  translate(x, y);
  noFill();
  stroke(250, 245, 235);
  strokeWeight(11);
  strokeCap(ROUND);

  beginShape();
  curveVertex(0, 0);
  curveVertex(0, 0);
  curveVertex(-18 + sin(tailAngle) * 10, -14);
  curveVertex(-32 + sin(tailAngle) * 20, -32);
  curveVertex(-28 + sin(tailAngle) * 25, -50);
  endShape();

  stroke(110, 85, 70);
  strokeWeight(11);
  let tipX = -28 + sin(tailAngle) * 25;
  line(tipX, -50, tipX + sin(tailAngle) * 8, -62);
  pop();
}

function drawHead1(x, y) {
  push();
  translate(x, y);
  let headTilt = sin(time) * 0.08;
  rotate(headTilt);

  noStroke();
  fill(250, 245, 235);
  ellipse(0, 0, 52, 45);

  fill(110, 85, 70);
  ellipse(0, 8, 28, 20);

  drawEar(-17, -20, -0.3);
  drawEar(17, -20, 0.3);

  let eyeOpen = isBlinking ? 1 : 8;
  fill(70, 130, 180);
  ellipse(-10, -2, 13, eyeOpen);
  ellipse(10, -2, 13, eyeOpen);

  if (!isBlinking) {
    fill(20, 20, 40);
    let px = constrain((yarn.x - 190 - x) * 0.01, -2, 2);
    let py = constrain((yarn.y - 290 - y) * 0.01, -2, 2);
    ellipse(-10 + px, -2 + py, 5.5, 6.5);
    ellipse(10 + px, -2 + py, 5.5, 6.5);

    fill(255, 255, 255, 200);
    ellipse(-7, -4, 3, 3);
    ellipse(13, -4, 3, 3);
  }

  fill(180, 140, 140);
  triangle(-3, 6, 3, 6, 0, 9);

  stroke(150, 120, 120);
  strokeWeight(1);
  noFill();
  arc(-3, 10, 6, 4, 0, PI);
  arc(3, 10, 6, 4, 0, PI);

  stroke(220, 215, 200);
  strokeWeight(0.8);
  for (let i = 0; i < 3; i++) {
    let wy = 6 + i * 3;
    let ww = sin(time * 3 + i) * 2;
    line(-14, wy, -38, wy - 5 + ww);
    line(14, wy, 38, wy - 5 - ww);
  }

  if (purring) {
    stroke(200, 200, 200, 150);
    strokeWeight(1);
    for (let i = 0; i < 3; i++) {
      let px = 28 + i * 6;
      let py = 5 + sin(time * 20 + i) * 2;
      line(px, py, px + 4, py);
    }
  }

  pop();
}

// --- Kitten 2: crouching on the ottoman, ready to pounce ---
function drawKitten2() {
  push();
  translate(580, 240);

  let breathe2 = sin(time * 2.3 + 1) * 1.5;
  let wiggle = sin(wiggleTimer * 6) * 2;

  // butt wiggle when about to pounce
  let nearYarn = dist(yarn.x, yarn.y, 580, 310) < 150;
  if (nearYarn && !isPouncing) {
    wiggleTimer += 0.02;
  } else {
    wiggleTimer *= 0.95;
  }

  let pounceOffset = 0;
  if (isPouncing) {
    pounceOffset = sin(pounceTimer * PI) * -30;
  }

  push();
  translate(pounceOffset * 0.5, pounceOffset);

  // body - crouching/loaf position
  noStroke();
  fill(248, 243, 233);
  ellipse(wiggle, 5 + breathe2, 90, 55);

  // tucked front paws peeking out
  fill(248, 243, 233);
  ellipse(-18, 28, 18, 12);
  ellipse(18, 28, 18, 12);
  fill(120, 95, 80);
  ellipse(-18, 32, 14, 8);
  ellipse(18, 32, 14, 8);

  // tail curled around the side
  noFill();
  stroke(248, 243, 233);
  strokeWeight(10);
  strokeCap(ROUND);
  let tw = sin(time * 2) * 0.3;
  beginShape();
  curveVertex(-40, 10);
  curveVertex(-40, 10);
  curveVertex(-48, 20);
  curveVertex(-45 + tw * 10, 30);
  curveVertex(-35 + tw * 15, 25);
  endShape();
  stroke(120, 95, 80);
  strokeWeight(10);
  line(-35 + tw * 15, 25, -28 + tw * 18, 20);

  // head - facing forward, alert
  drawHead2(0, -22 + breathe2 * 0.5);

  pop();
  pop();
}

function drawHead2(x, y) {
  push();
  translate(x, y);

  // head slightly bigger relative to body (kitten proportions)
  noStroke();
  fill(248, 243, 233);
  ellipse(0, 0, 50, 44);

  // lighter face mask — this kitten has fainter points
  fill(170, 155, 145);
  ellipse(0, 7, 25, 18);

  // tall pointed ears (very alert/upright)
  drawEar2(-16, -21, -0.2);
  drawEar2(16, -21, 0.2);

  // big round blue eyes — wide and alert
  let eyeOpen2 = isBlinking2 ? 1 : 10;
  fill(65, 125, 175);
  ellipse(-9, -2, 14, eyeOpen2);
  ellipse(9, -2, 14, eyeOpen2);

  if (!isBlinking2) {
    // dilated pupils (excited/hunting)
    fill(15, 15, 35);
    let px = constrain((yarn.x - 580) * 0.012, -2.5, 2.5);
    let py = constrain((yarn.y - 240 + 22) * 0.012, -2, 2);
    ellipse(-9 + px, -2 + py, 8, 9);
    ellipse(9 + px, -2 + py, 8, 9);

    fill(255, 255, 255, 210);
    ellipse(-6, -4, 3, 3);
    ellipse(12, -4, 3, 3);
  }

  // nose
  fill(185, 145, 145);
  triangle(-2.5, 5, 2.5, 5, 0, 8);

  // mouth
  stroke(155, 125, 125);
  strokeWeight(1);
  noFill();
  arc(-2.5, 9, 5, 3.5, 0, PI);
  arc(2.5, 9, 5, 3.5, 0, PI);

  // whiskers
  stroke(225, 220, 210);
  strokeWeight(0.8);
  for (let i = 0; i < 3; i++) {
    let wy = 5 + i * 2.5;
    let ww = sin(time * 4 + i) * 1.5;
    line(-13, wy, -36, wy - 4 + ww);
    line(13, wy, 36, wy - 4 - ww);
  }

  pop();
}

function drawEar2(x, y, angle) {
  push();
  translate(x, y);
  rotate(angle);

  // taller, more upright ears
  fill(140, 125, 115);
  noStroke();
  triangle(-7, 5, 7, 5, 0, -22);

  fill(210, 170, 170);
  triangle(-3.5, 3, 3.5, 3, 0, -15);
  pop();
}

function drawEar(x, y, angle) {
  push();
  translate(x, y);
  rotate(angle);

  fill(110, 85, 70);
  noStroke();
  triangle(-8, 5, 8, 5, 0, -18);

  fill(200, 160, 160);
  triangle(-4, 3, 4, 3, 0, -12);
  pop();
}

function drawYarnBall() {
  push();
  translate(yarn.x, yarn.y);

  let hover = sin(time * 3) * 2;

  noStroke();
  fill(200, 60, 80);
  ellipse(0, hover, 28, 28);

  stroke(220, 80, 100);
  strokeWeight(1.5);
  noFill();
  arc(-2, hover, 20, 12, 0.5, PI + 0.5);
  arc(2, hover, 14, 18, -0.8, PI - 0.2);
  arc(0, hover, 22, 8, PI, TWO_PI);

  stroke(200, 60, 80);
  strokeWeight(2);
  noFill();
  beginShape();
  curveVertex(12, hover);
  curveVertex(12, hover);
  curveVertex(25, hover + 15 + sin(time * 2) * 5);
  curveVertex(15, hover + 35);
  curveVertex(30, hover + 45 + sin(time * 2.5) * 3);
  endShape();

  pop();
}

function drawInstructions() {
  push();
  fill(180, 175, 165);
  noStroke();
  textSize(13);
  textAlign(CENTER);
  text("drag the yarn ball between the kittens to make them play!", 375, 485);
  pop();
}

function updateBlink() {
  blinkTimer += deltaTime;
  if (isBlinking && blinkTimer > 150) {
    isBlinking = false;
    blinkTimer = 0;
  }
  if (!isBlinking && blinkTimer > random(2000, 5000)) {
    isBlinking = true;
    blinkTimer = 0;
  }
}

function updateBlink2() {
  blink2Timer += deltaTime;
  if (isBlinking2 && blink2Timer > 120) {
    isBlinking2 = false;
    blink2Timer = 0;
  }
  if (!isBlinking2 && blink2Timer > random(3000, 7000)) {
    isBlinking2 = true;
    blink2Timer = 0;
  }
}

function updateYarn() {
  if (!yarn.dragging) {
    yarn.vx *= 0.96;
    yarn.vy *= 0.96;
    yarn.x += yarn.vx;
    yarn.y += yarn.vy;

    yarn.x = constrain(yarn.x, 50, 700);
    yarn.y = constrain(yarn.y, 100, 450);
  }

  let d1 = dist(yarn.x, yarn.y, 240, 305);
  if (d1 < 120) {
    pawBatTimer += 0.15;
    purring = true;
  } else {
    pawBatTimer *= 0.95;
    purring = false;
  }
}

function updatePounce() {
  if (isPouncing) {
    pounceTimer += 0.03;
    if (pounceTimer >= 1) {
      isPouncing = false;
      pounceTimer = 0;
    }
  }

  let d2 = dist(yarn.x, yarn.y, 580, 310);
  if (d2 < 80 && !isPouncing && random() < 0.005) {
    isPouncing = true;
    pounceTimer = 0;
  }
}

function mousePressed() {
  if (dist(mouseX, mouseY, yarn.x, yarn.y) < 20) {
    yarn.dragging = true;
  }
}

function mouseDragged() {
  if (yarn.dragging) {
    yarn.vx = mouseX - yarn.x;
    yarn.vy = mouseY - yarn.y;
    yarn.x = mouseX;
    yarn.y = mouseY;
  }
}

function mouseReleased() {
  yarn.dragging = false;
}
