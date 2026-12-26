const ctx = document.querySelector('canvas').getContext('2d', { alpha: false });
const dark = '#081310', mint = '#a1ffcf', white = '#f8faf5', paper = '#eeeae1';
const images = {};
const clamp = value => Math.min(1, Math.max(0, value));
const progress = (time, start, duration) => clamp((time - start) / duration);
const ease = (time, start, duration) => 1 - (1 - progress(time, start, duration)) ** 3;
const smooth = (time, start, duration) => .5 - .5 * Math.cos(Math.PI * progress(time, start, duration));

function layer(draw, opacity = 1) {
  if (opacity <= 0) return;
  ctx.save();
  ctx.globalAlpha *= opacity;
  draw();
  ctx.restore();
}

function pose(left, top, scale, angle, draw, opacity = 1) {
  layer(() => {
    ctx.translate(left, top);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    draw();
  }, opacity);
}

function rect(left, top, width, height, color, radius = 0) {
  ctx.beginPath();
  ctx.roundRect(left, top, width, height, radius);
  if (color) {
    ctx.fillStyle = color;
    ctx.fill();
  }
}

function clip(left, top, width, height, radius, draw) {
  layer(() => {
    rect(left, top, width, height, null, radius);
    ctx.clip();
    draw();
  });
}

function stroke(color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function line(left, top, right, bottom, color, width) {
  ctx.beginPath();
  ctx.moveTo(left, top);
  ctx.lineTo(right, bottom);
  stroke(color, width);
}

function gradient(left, top, right, bottom, ...colors) {
  const fill = ctx.createLinearGradient(left, top, right, bottom);
  colors.forEach((color, index) => fill.addColorStop(index / (colors.length - 1), color));
  return fill;
}

function label(value, left, baseline, size, color = white, font = 'Space', weight = 600, align = 'left', width = 1400) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.fillText(value, left, baseline, width);
}

function title(time, start, value, baseline, size, color = white, font = 'Hind', left = 76) {
  const amount = ease(time, start, .49);
  clip(0, baseline - size * 1.3, 1080, size * 1.65, 0, () => {
    label(value, left, baseline + (1 - amount) * size * 1.5, size, color, font, 600, 'left', 1000 - left);
  });
}

function photo(name, left = 0, top = 0, width = 1080, height = 1920, zoom = 1, focus = .5) {
  const image = images[name];
  const scale = Math.max(width / image.width, height / image.height) * zoom;
  const cropWidth = width / scale, cropHeight = height / scale;
  ctx.drawImage(image, (image.width - cropWidth) * focus, (image.height - cropHeight) / 2,
    cropWidth, cropHeight, left, top, width, height);
}

function brand(left, top, width) {
  ctx.drawImage(images.logo, left, top, width, width * 232 / 832);
}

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

async function preload() {
  const names = ['code', 'office', 'brief', 'work', 'lounge', 'stairs', 'loft', 'studio', 'facade', 'logo'];
  await Promise.all(names.map(async name => {
    const image = new Image();
    image.src = name === 'logo' ? 'logo.svg' : `build/jubayer/photos/${name}.jpg`;
    await image.decode();
    images[name] = image;
  }));
  const logo = document.createElement('canvas');
  logo.width = 832;
  logo.height = 232;
  const mask = logo.getContext('2d');
  mask.drawImage(images.logo, 0, 0);
  mask.globalCompositeOperation = 'source-in';
  mask.fillStyle = white;
  mask.fillRect(0, 0, 832, 232);
  images.logo = logo;
  await Promise.all(['Space', 'SerifBN', 'Hind'].map(font => document.fonts.load(`600 80px ${font}`)));
}
