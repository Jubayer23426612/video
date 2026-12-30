// Renders the animated canvas to 1080x1920 JPEGs for the encoder or a still preview.
//   node render.js            every frame, into build/shots/
//   node render.js 0 4.5 20   only those seconds, into build/stills/
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const FPS = 30, WORKERS = 6;
const [pageName, output, duration] = process.env.SUPPLY === '1' ? ['supply', 'build/supply', 71] :
  process.env.JUBAYER === '1' ? ['jubayer', 'build/jubayer', 35] :
  process.env.STUDIO === '1' ? ['studio', 'build/studio', 70] : ['ad', 'build', 56];
const local = (...parts) => path.join(__dirname, ...parts);
const emptyDir = dir => { fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true }); return dir; };

async function shoot(times, dir, name) {
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(WORKERS, times.length) }, async () => {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    page.on('pageerror', error => { throw error; });
    await page.goto(`file://${local(`${pageName}.html`)}`);
    await page.evaluate(() => window.ready);
    for (let i; (i = next++) < times.length;) {
      const data = await page.evaluate(async time => {
        await window.seek(time);
        return document.querySelector('canvas').toDataURL('image/jpeg', .96).split(',')[1];
      }, times[i]);
      fs.writeFileSync(path.join(dir, name(times[i], i)), Buffer.from(data, 'base64'));
    }
  }));
  await browser.close();
}

(async () => {
  const stills = process.argv.slice(2).map(Number);
  if (stills.length) {
    await shoot(stills, emptyDir(local(output, 'stills')), t => `${t.toFixed(2).padStart(5, '0')}.jpg`);
  } else {
    const times = Array.from({ length: Math.round(duration * FPS) }, (_, i) => i / FPS);
    await shoot(times, emptyDir(local(output, 'shots')), (_, i) => `${String(i).padStart(5, '0')}.jpg`);
  }
})();
