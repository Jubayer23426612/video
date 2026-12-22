// Extracts the stock clips to frames and screenshots the ad into build/.
//   node render.js            every frame, into build/shots/
//   node render.js 0 4.5 20   only those seconds, into build/stills/
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { CLIPS, SCENES, DURATION } = require('./scenes');

const FPS = 30, WORKERS = 6;
const local = (...parts) => path.join(__dirname, ...parts);
const emptyDir = dir => { fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true }); return dir; };

function extract() {
  const need = {};
  SCENES.forEach((scene, i) => {
    const seconds = (SCENES[i + 1]?.from ?? DURATION) - scene.from + .4;
    for (const [, name] of scene.html.matchAll(/data-clip="(\w+)"/g)) need[name] = Math.max(need[name] ?? 0, seconds);
  });
  const counts = {};
  for (const [name, seconds] of Object.entries(need)) {
    const [id, start, focus, shape] = CLIPS[name];
    const dir = emptyDir(local('build/frames', name));
    const fit = shape === 'tall'
      ? `scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920:(iw-1080)*${focus}:(ih-1920)/2,unsharp=5:5:0.5`
      : 'scale=1280:720:force_original_aspect_ratio=increase:flags=lanczos,crop=1280:720';
    execFileSync('ffmpeg', ['-v', 'error', '-ss', `${start}`, '-i', local('build/footage', `${id}.mp4`),
      '-t', `${seconds}`, '-vf', `fps=${FPS},${fit}`, '-q:v', '3', path.join(dir, '%03d.jpg')]);
    counts[name] = fs.readdirSync(dir).length;
  }
  fs.writeFileSync(local('build/frames.js'), `const FRAMES = ${JSON.stringify(counts)};\n`);
}

async function shoot(times, dir, name) {
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(WORKERS, times.length) }, async () => {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    page.on('pageerror', error => { throw error; });
    await page.goto(`file://${local('ad.html')}`);
    await page.evaluate(() => window.ready);
    for (let i; (i = next++) < times.length;) {
      await page.evaluate(t => window.seek(t), times[i]);
      await page.screenshot({ path: path.join(dir, name(times[i], i)), type: 'jpeg', quality: 94 });
    }
  }));
  await browser.close();
}

(async () => {
  const stills = process.argv.slice(2).map(Number);
  if (!stills.length || !fs.existsSync(local('build/frames.js'))) extract();
  if (stills.length) {
    await shoot(stills, emptyDir(local('build/stills')), t => `${t.toFixed(2).padStart(5, '0')}.jpg`);
  } else {
    const times = Array.from({ length: Math.round(DURATION * FPS) }, (_, i) => i / FPS);
    await shoot(times, emptyDir(local('build/shots')), (_, i) => `${String(i).padStart(5, '0')}.jpg`);
  }
})();
