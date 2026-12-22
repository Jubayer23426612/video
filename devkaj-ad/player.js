// Draws the ad at any instant: `await seek(seconds)` is deterministic, so frames
// can be rendered out of order and in parallel. `?t=12.5` previews one moment.
const FPS = 30, TRANSITION = .28;
const clamp = x => Math.min(1, Math.max(0, x));
const lerp = (a, b, p) => a + (b - a) * p;
const out = p => 1 - (1 - p) ** 3;
const expo = p => p === 1 ? 1 : 1 - 2 ** (-10 * p);
const back = p => 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2;
const noise = n => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
const $$ = (root, selector) => [...root.querySelectorAll(selector)];

const scenes = SCENES.map((scene, i) => {
  const el = document.createElement('section');
  el.className = 'scene' + (scene.light ? ' light' : '');
  el.innerHTML = scene.html;
  for (const img of $$(el, 'img[data-clip]')) {
    const [, , x, , y = .5] = CLIPS[img.dataset.clip];
    img.style.objectPosition = `${x * 100}% ${y * 100}%`;
    img.style.transformOrigin = `50% ${y * 100}%`;
  }
  document.getElementById('stage').append(el);
  return { ...scene, el, to: SCENES[i + 1]?.from ?? DURATION };
});

function animate(scene, t, frame) {
  const root = scene.el, age = t - scene.from;
  for (const el of $$(root, '[data-since],[data-until]:not([data-at])'))
    el.style.visibility = t >= (el.dataset.since ?? 0) && t < (el.dataset.until ?? 1e9) ? '' : 'hidden';

  for (const el of $$(root, '[data-at]:not([data-count])')) {
    const { at, from = .5, x = 0, y = 0, d = .38, until = 1e9 } = el.dataset, p = clamp((t - at) / d);
    el.hidden = t >= until;
    el.style.opacity = t < at ? 0 : clamp(p * 3);
    el.style.scale = lerp(+from, 1, back(p));
    if (+x || +y) el.style.translate = `${x * (1 - expo(p))}px ${y * (1 - expo(p))}px`;
  }
  for (const img of $$(root, 'img[data-clip]')) {
    const { clip, zoom } = img.dataset, count = FRAMES[clip];
    const n = 'freeze' in img.dataset ? 1 : Math.min(count, 1 + Math.max(0, Math.floor(age * FPS)));
    const src = `build/frames/${clip}/${String(n).padStart(3, '0')}.jpg`;
    if (img.getAttribute('src') !== src) img.src = src;
    const [a, b] = zoom.split(',').map(Number);
    img.style.scale = lerp(a, b, out(clamp(age / (scene.to - scene.from))));
  }
  for (const el of $$(root, '[data-shake]')) {
    const s = clamp(1 - (t - el.dataset.shake) / .45) * (t >= el.dataset.shake);
    el.style.transform = `translate(${(noise(frame) - .5) * 40 * s}px, ${(noise(frame + 7) - .5) * 24 * s}px)`;
  }
  for (const el of $$(root, '[data-count]')) {
    const { at, count } = el.dataset;
    el.textContent = Math.round(count * (+at ? out(clamp((t - at) / .7)) : 1)).toLocaleString('en-IN');
  }
  for (const el of $$(root, '[data-hit]')) {
    const at = +el.dataset.hit, since = t - at;
    el.classList.toggle('waiting', at > 0 && since < 0);
    el.classList.toggle('hot', at > 0 && since >= 0 && since < .6);
    el.style.scale = at > 0 && since >= 0 ? 1 + .05 * Math.sin(Math.PI * clamp(since / .5)) : 1;
    for (const bar of $$(el, '.bars i')) bar.style.scale = `1 ${at ? out(clamp(since / .6)) : 1}`;
    for (const line of $$(el, '.line')) line.style.clipPath = `inset(0 ${at ? 100 * (1 - out(clamp(since / .7))) : 0}% 0 0)`;
  }
  for (const el of $$(root, '[data-scramble]'))
    el.textContent = Array.from({ length: +el.dataset.scramble }, (_, i) => Math.floor(noise(Math.floor(frame / 2) * 9 + i) * 10)).join('');
  for (const path of $$(root, '[data-draw]')) {
    const [at, d] = path.dataset.draw.split(',').map(Number);
    path.style.strokeDashoffset = 1 - out(clamp((t - at) / d));
    path.style.opacity = t < at ? 0 : 1;
  }
  for (const el of $$(root, '[data-type]')) {
    const [at, d] = el.dataset.type.split(',').map(Number);
    el.full ??= el.textContent;
    el.textContent = el.full.slice(0, Math.floor(el.full.length * clamp((t - at) / d)));
  }
  for (const el of $$(root, '[data-err]')) el.classList.toggle('on', t >= el.dataset.err);
  for (const el of $$(root, '[data-tile]')) {
    const p = clamp((t - el.dataset.tile) / .22);
    el.style.opacity = p;
    el.style.transform = `rotateY(${90 * (1 - out(p))}deg)`;
  }
  $$(root, '[data-float]').forEach((el, i) => el.style.rotate = `${Math.sin(t * 3 + i * 2) * 14}deg`);
  $$(root, '.service:last-child .badge svg').forEach(el => el.style.rotate = `${t * 120}deg`);
  $$(root, '.boxes i').forEach((el, i) => el.style.rotate = `${(i % 2 ? 1 : -1) * 5}deg`);
  $$(root, '.rings i').forEach((el, i) => {
    const p = (age * .8 + i / 3) % 1;
    el.style.scale = .3 + p * 2.2;
    el.style.opacity = (1 - p) * .5;
  });
  $$(root, '.chevrons i').forEach((el, i) => el.style.left = `${((age * 900 + i * 280) % 1400) - 200}px`);
  $$(root, '.typing i').forEach((el, i) => el.style.translate = `0 ${-12 * Math.max(0, Math.sin(t * 14 - i))}px`);
  $$(root, '.links path').forEach(el => el.style.strokeDashoffset = -t * 120);
  $$(root, '.flow u').forEach(el => el.style.backgroundPositionY = `${t * 400}px`);
  $$(root, '.cta').forEach(el => el.style.boxShadow = `0 0 0 ${(age * 1.4 % 1) * 70}px rgba(37,211,102,${.5 * (1 - age * 1.4 % 1)})`);
  $$(root, '.tap').forEach(el => {
    const since = t - el.dataset.at - .4;
    el.style.transform = `scale(${1 - .25 * Math.max(0, Math.sin(since * 7)) * (since > 0)})`;
  });
  // The square peg bumps against the round hole until the "no".
  $$(root, '.peg[data-fall]').forEach(el => {
    const { fall, no } = el.dataset, hit = +fall + .5;
    const drop = out(clamp((t - fall) / .5)), bump = t > hit && t < no ? Math.abs(Math.sin((t - hit) * 8)) : 0;
    const bounce = out(clamp((t - no) / .3));
    el.style.translate = `${bounce * 260}px ${lerp(-350, 0, drop) - bump * 90}px`;
    el.style.rotate = `${bump * 8 + bounce * 24}deg`;
  });
}

// How an incoming scene covers the previous one; p runs 0 → 1.
const transitions = {
  cut: () => {},
  zoom: (el, p) => Object.assign(el.style, { opacity: clamp(p * 2), scale: lerp(1.5, 1, expo(p)), filter: `blur(${24 * (1 - p)}px)` }),
  whip: (el, p, prev) => {
    el.style.translate = `${1080 * (1 - expo(p))}px 0`;
    prev.style.translate = `${-1080 * expo(p)}px 0`;
    el.style.filter = prev.style.filter = `blur(${30 * Math.sin(Math.PI * p)}px)`;
  },
  push: (el, p, prev) => {
    el.style.translate = `0 ${1920 * (1 - expo(p))}px`;
    prev.style.translate = `0 ${-1920 * expo(p)}px`;
  },
  iris: (el, p) => el.style.clipPath = `circle(${out(p) * 1150}px at 540px 900px)`,
  glitch: (el, p, _, frame) => {
    el.style.translate = `${(noise(frame) - .5) * 120 * (1 - p)}px 0`;
    el.style.filter = `hue-rotate(${(noise(frame + 1) - .5) * 180 * (1 - p)}deg) contrast(${1 + (1 - p)})`;
    el.style.clipPath = p < .5 ? `inset(${noise(frame + 2) * 30}% 0 ${noise(frame + 3) * 30}% 0)` : '';
  },
  wipe: (el, p) => el.style.opacity = p < .5 ? 0 : 1,
  flash: (el, p) => el.style.scale = lerp(1.2, 1, expo(p)),
};

function caption(t, scene) {
  const box = document.getElementById('caption');
  const chunk = chunks.find(c => t >= c.from && t < c.to);
  // The end card and the giant phone number already spell out what is being said.
  box.hidden = !chunk || scene.captions === false || /^\d/.test(chunk.words[0].text);
  if (box.hidden) return;
  box.innerHTML = '<p>' + chunk.words.map((w, i) => {
    const now = t >= w.at && t < (chunk.words[i + 1]?.at ?? chunk.to);
    return `<span class="${now ? 'now' : ''}">${w.text}</span>${w.text.endsWith('-') ? '' : ' '}`;
  }).join('') + '</p>';
  box.firstChild.style.scale = lerp(.86, 1, back(clamp((t - chunk.from) / .2)));
}

window.seek = async t => {
  const frame = Math.round(t * FPS);
  const current = scenes.findLastIndex(s => t >= s.from);
  const scene = scenes[current], p = clamp((t - scene.from) / TRANSITION);
  const entering = current > 0 && p < 1;
  for (const [i, s] of scenes.entries()) {
    const visible = i === current || (entering && i === current - 1);
    s.el.style.cssText = visible ? '' : 'display:none';
    if (visible) animate(s, t, frame);
  }
  if (entering) transitions[scene.tr](scene.el, p, scenes[current - 1].el, frame);

  const flash = document.getElementById('flash');
  flash.style.opacity = Math.max(0, ...FLASHES.map(([at, a]) => t >= at ? a * (1 - clamp((t - at) / .25)) : 0));
  const wipes = scenes.filter(s => s.tr === 'wipe').map(s => (t - s.from) / TRANSITION);
  const w = wipes.find(x => x > -.6 && x < 1.6);
  $$(document.getElementById('wipe'), 'i').forEach((el, i) =>
    el.style.translate = w === undefined ? '-3000px 0' : `${lerp(-2500, 1900, clamp((w + .6) / 2.2 - i * .03))}px 0`);

  document.getElementById('bug').style.opacity = scene.brand ? 0 : 1;
  document.getElementById('bug').classList.toggle('light', !!scene.light);
  document.getElementById('progress').style.width = `${100 * t / DURATION}%`;
  caption(t, scene);
  await Promise.all($$(scene.el.parentElement, 'section:not([style*="none"]) img').map(img => img.decode()));
};

window.ready = (async () => {
  await Promise.all(['600', '800'].map(weight => document.fonts.load(`${weight} 40px Anek`, 'ব্যবসা Excel')));
  for (const h of $$(document, '.h'))
    if (h.scrollWidth > h.clientWidth) h.style.fontSize = `${parseFloat(h.style.fontSize) * h.clientWidth / h.scrollWidth}px`;
  const t = new URLSearchParams(location.search).get('t');
  if (t !== null) await seek(+t);
})();
