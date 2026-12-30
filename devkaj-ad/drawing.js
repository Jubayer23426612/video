const ctx = document.querySelector('canvas').getContext('2d', { alpha: false });
const ink = '#101737', blue = '#4a36f5', mint = '#86f4cc', paper = '#f5f7ff';
const white = '#fff', muted = '#657193', aqua = '#0db5d8', coral = '#ff8666';
const tau = Math.PI * 2;
const clamp = value => Math.min(1, Math.max(0, value));
const mix = (start, end, progress) => start + (end - start) * progress;
const progress = (time, start, length) => clamp((time - start) / length);
const ease = (time, start, length = .65) => (1 - Math.cos(Math.PI * progress(time, start, length))) / 2;
const rise = (time, start, length = .65) => 1 - (1 - progress(time, start, length)) ** 4;

function layer(left, top, scale, angle, draw, opacity = 1) {
  if (opacity <= 0 || scale <= 0) return;
  ctx.save();
  ctx.globalAlpha *= clamp(opacity);
  ctx.translate(left, top);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  draw();
  ctx.restore();
}

function gradient(left, top, right, bottom, ...colors) {
  const fill = ctx.createLinearGradient(left, top, right, bottom);
  colors.forEach((color, index) => fill.addColorStop(index / (colors.length - 1), color));
  return fill;
}

function paint(shape, fill, stroke, width) {
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill(shape);
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke(shape);
  }
  return shape;
}
const path = (data, fill, stroke, width = 3) => paint(new Path2D(data), fill, stroke, width);
const line = (data, color, width = 3) => path(data, null, color, width);

function box(left, top, width, height, radius, fill, stroke, weight = 2) {
  const shape = new Path2D();
  shape.roundRect(left, top, width, height, radius);
  return paint(shape, fill, stroke, weight);
}

function circle(left, top, radius, fill, stroke, weight = 2) {
  const shape = new Path2D();
  shape.arc(left, top, radius, 0, tau);
  return paint(shape, fill, stroke, weight);
}

function card(left, top, width, height, radius = 36, fill = white) {
  ctx.save();
  ctx.shadowColor = '#12194330';
  ctx.shadowBlur = 45;
  ctx.shadowOffsetY = 21;
  const shape = box(left, top, width, height, radius, fill);
  ctx.restore();
  return shape;
}

function text(value, left, baseline, size, color = ink, weight = 600, align = 'center', limit = 940) {
  ctx.font = `${weight} ${size}px Anek`;
  ctx.textAlign = align;
  ctx.fillStyle = color;
  ctx.fillText(value, left, baseline, limit);
}

const logo = new Image(), mark = new Image();
logo.src = 'logo.svg';
mark.src = 'mark.svg';
function brand(center, middle, width) {
  const height = width * 232 / 832;
  ctx.drawImage(logo, center - width / 2, middle - height / 2, width, height);
}

function check(left, top, size, color = ink) {
  layer(left, top, size / 24, 0, () => line('M-10 0l7 7 14-15', color, 3.5));
}
