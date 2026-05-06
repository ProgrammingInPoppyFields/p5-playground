function setup() {
  const canvas = createCanvas(700, 450);
  canvas.parent("sketch-holder");

  noStroke();
}

function draw() {
  background(17);

  const t = frameCount * 0.02;

  for (let i = 0; i < 80; i++) {
    const x = width / 2 + cos(t + i * 0.2) * i * 4;
    const y = height / 2 + sin(t * 1.4 + i * 0.25) * i * 2.5;

    const size = 8 + sin(t + i) * 4;

    fill(255, 120 + i, 180, 180);
    circle(x, y, size);
  }
}

function windowResized() {
  // Optional later: make responsive.
}