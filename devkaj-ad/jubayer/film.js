function light(time, height) {
  const center = 500 + Math.sin(time) * 340;
  const glow = ctx.createRadialGradient(center, height, 0, center, height, 920);
  glow.addColorStop(0, '#1c7059');
  glow.addColorStop(1, dark);
  rect(0, 0, 1080, 1920, glow);
  for (let index = 0; index < 95; index++) {
    const offset = index * 4;
    ctx.beginPath();
    ctx.moveTo(-10, height + 260 - offset * 1.8);
    ctx.bezierCurveTo(450, height + 610 - offset, center, height - 700 + offset * 2, 1100, height - 460 + offset);
    stroke(`rgba(158,255,211,${.07 + .39 * (1 - index / 95) ** 3})`, 1.5);
  }
}

function pointer(left, top, click) {
  pose(left, top, 1 - .2 * Math.sin(click * Math.PI), -.17, () => {
    const arrow = new Path2D('M0 0L9 70L25 52L38 79L53 72L40 46L65 45Z');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 5;
    ctx.lineJoin = 'round';
    ctx.stroke(arrow);
    ctx.fillStyle = white;
    ctx.fill(arrow);
  });
}
