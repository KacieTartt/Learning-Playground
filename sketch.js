let time = 0;
let tailAngle = 0;
let blinkTimer = 0;
let isBlinking = false;
let pawBatTimer = 0;
let purring = false;
let yarn = { x: 0, y: 0, vx: 0, vy: 0, dragging: false };

function setup() {
  createCanvas(600, 500);
  yarn.x = 400;
  yarn.y = 350;
}

function draw() {
  time += 0.02;
  background(245, 240, 230);

  drawRug();
  drawShadow();
  drawKitten();
  drawYarnBall();
  drawInstructions();

  updateBlink();
  updateYarn();
}

function drawRug() {
  push();
  fill(190, 185, 160);
  noStroke();
  rectMode(CENTER);
  rect(300, 320, 500, 280, 20);

  stroke(175, 170, 145);
  strokeWeight(2);
  for (let y = 200; y < 440; y += 18) {
    for (let x = 80; x < 520; x += 24) {
      let offset = (y % 36 === 0) ? 12 : 0;
      line(x + offset, y, x + offset + 16, y);
      if (y + 9 < 440) {
        line(x + offset + 16, y, x + offset + 16, y + 9);
      }
    }
  }
  pop();
}

function drawShadow() {
  push();
  noStroke();
  fill(0, 0, 0, 20);
  ellipse(280, 340, 200, 50);
  pop();
}

function drawKitten() {
  push();
  translate(270, 290);

  let breathe = sin(time * 2) * 2;

  // body - lying on side
  noStroke();
  fill(250, 245, 235);
  ellipse(0, 0 + breathe, 130, 70 + breathe);

  // belly (lighter, exposed)
  fill(255, 250, 242);
  ellipse(10, 10 + breathe, 80, 45);

  // back legs
  drawLeg(-35, 25 + breathe, -0.3, false);
  drawLeg(-20, 30 + breathe, 0.1, false);

  // front paws - one batting at yarn
  let batOffset = sin(pawBatTimer) * 8;
  drawLeg(40, 15 + breathe, 0.4, true, batOffset);
  drawLeg(50, 20 + breathe, 0.2, true, 0);

  // tail
  tailAngle = sin(time * 1.5) * 0.4;
  drawTail(-60, 10 + breathe);

  // head
  drawHead(55, -15 + breathe * 0.5);

  pop();
}

function drawLeg(x, y, angle, isFront, batOff) {
  push();
  translate(x, y);
  rotate(angle);

  fill(250, 245, 235);
  noStroke();
  ellipse(0, 0, 22, 45);

  // dark point on paw
  fill(110, 85, 70);
  if (isFront && batOff) {
    ellipse(batOff, 18, 16, 14);
    // tiny toe beans
    fill(180, 140, 130);
    for (let i = -1; i <= 1; i++) {
      ellipse(batOff + i * 4, 22, 4, 4);
    }
  } else {
    ellipse(0, 18, 16, 14);
  }
  pop();
}

function drawTail(x, y) {
  push();
  translate(x, y);
  noFill();
  stroke(250, 245, 235);
  strokeWeight(12);
  strokeCap(ROUND);

  beginShape();
  curveVertex(0, 0);
  curveVertex(0, 0);
  curveVertex(-20 + sin(tailAngle) * 10, -15);
  curveVertex(-35 + sin(tailAngle) * 20, -35);
  curveVertex(-30 + sin(tailAngle) * 25, -55);
  endShape();

  // dark tip
  stroke(110, 85, 70);
  strokeWeight(12);
  let tipX = -30 + sin(tailAngle) * 25;
  let tipY = -55;
  line(tipX, tipY, tipX + sin(tailAngle) * 8, tipY - 12);
  pop();
}

function drawHead(x, y) {
  push();
  translate(x, y);

  let headTilt = sin(time) * 0.08;
  rotate(headTilt);

  // head shape
  noStroke();
  fill(250, 245, 235);
  ellipse(0, 0, 55, 48);

  // dark face mask (Siamese point)
  fill(110, 85, 70);
  ellipse(0, 8, 30, 22);

  // ears
  drawEar(-18, -22, -0.3);
  drawEar(18, -22, 0.3);

  // eyes - big blue Siamese eyes
  let eyeOpen = isBlinking ? 1 : 8;
  fill(70, 130, 180);
  ellipse(-10, -2, 14, eyeOpen);
  ellipse(10, -2, 14, eyeOpen);

  if (!isBlinking) {
    // pupils
    fill(20, 20, 40);
    let pupilX = (yarn.x - 270 - x) * 0.01;
    let pupilY = (yarn.y - 290 - y) * 0.01;
    pupilX = constrain(pupilX, -2, 2);
    pupilY = constrain(pupilY, -2, 2);
    ellipse(-10 + pupilX, -2 + pupilY, 6, 7);
    ellipse(10 + pupilX, -2 + pupilY, 6, 7);

    // eye shine
    fill(255, 255, 255, 200);
    ellipse(-7, -4, 3, 3);
    ellipse(13, -4, 3, 3);
  }

  // nose
  fill(180, 140, 140);
  triangle(-3, 6, 3, 6, 0, 9);

  // mouth
  stroke(150, 120, 120);
  strokeWeight(1);
  noFill();
  arc(-3, 10, 6, 4, 0, PI);
  arc(3, 10, 6, 4, 0, PI);

  // whiskers
  stroke(220, 215, 200);
  strokeWeight(0.8);
  for (let i = 0; i < 3; i++) {
    let wy = 6 + i * 3;
    let wWiggle = sin(time * 3 + i) * 2;
    line(-15, wy, -40, wy - 5 + wWiggle);
    line(15, wy, 40, wy - 5 - wWiggle);
  }

  // purr vibration lines
  if (purring) {
    stroke(200, 200, 200, 150);
    strokeWeight(1);
    for (let i = 0; i < 3; i++) {
      let px = 30 + i * 6;
      let py = 5 + sin(time * 20 + i) * 2;
      line(px, py, px + 4, py);
    }
  }

  pop();
}

function drawEar(x, y, angle) {
  push();
  translate(x, y);
  rotate(angle);

  // outer ear - dark
  fill(110, 85, 70);
  noStroke();
  triangle(-8, 5, 8, 5, 0, -18);

  // inner ear - pink
  fill(200, 160, 160);
  triangle(-4, 3, 4, 3, 0, -12);
  pop();
}

function drawYarnBall() {
  push();
  translate(yarn.x, yarn.y);

  let hover = sin(time * 3) * 2;

  // yarn ball
  noStroke();
  fill(200, 60, 80);
  ellipse(0, hover, 28, 28);

  // yarn texture lines
  stroke(220, 80, 100);
  strokeWeight(1.5);
  noFill();
  arc(-2, hover, 20, 12, 0.5, PI + 0.5);
  arc(2, hover, 14, 18, -0.8, PI - 0.2);
  arc(0, hover, 22, 8, PI, TWO_PI);

  // trailing yarn string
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
  text("drag the yarn ball to play with the kitten!", 300, 480);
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

function updateYarn() {
  if (!yarn.dragging) {
    yarn.vx *= 0.96;
    yarn.vy *= 0.96;
    yarn.x += yarn.vx;
    yarn.y += yarn.vy;

    yarn.x = constrain(yarn.x, 50, 550);
    yarn.y = constrain(yarn.y, 100, 450);
  }

  let d = dist(yarn.x, yarn.y, 325, 305);
  if (d < 120) {
    pawBatTimer += 0.15;
    purring = true;
  } else {
    pawBatTimer *= 0.95;
    purring = false;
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
