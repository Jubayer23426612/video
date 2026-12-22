const whatsapp = new Image();
whatsapp.src = 'whatsapp.svg';
const scenes = [[0, problem], [17.19, solution], [22.73, product], [28.03, connected],
  [33.72, conversation], [42.23, fit], [47.31, endCard]];

function caption(time) {
  const chunk = chunks.findLast(item => time >= item.from && time < item.to);
  if (!chunk || time >= 47.7 || /^\d/.test(chunk.words[0].text)) return;
  const current = chunk.words.findLastIndex(word => time >= word.at);
  ctx.font = '620 59px Anek';
  const widths = chunk.words.map(word => ctx.measureText(word.text).width);
  const width = widths.reduce((sum, value) => sum + value + 15, -15);
  layer(540, 1481, Math.min(1, 872 / width), 0, () => {
    box(-width / 2 - 41, -63, width + 82, 113, 39, ink);
    let left = -width / 2;
    chunk.words.forEach((word, index) => {
      text(word.text, left, 15, 59, current === index ? mint : white, 620, 'left');
      left += widths[index] + 15;
    });
  });
}

window.seek = time => {
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const index = scenes.findLastIndex(([start]) => time >= start);
  const [start, draw] = scenes[index];
  const reveal = ease(time, start, .76);
  if (index && reveal < 1) {
    scenes[index - 1][1](time);
    ctx.save();
    if (index === 1 || index === 4 || index === 6) {
      const radius = 1310 * reveal;
      circle(540, 860, radius + 49 * Math.sin(reveal * Math.PI), mint);
      ctx.clip(circle(540, 860, radius));
    } else {
      const top = 2150 - reveal * 2510;
      const sweep = `M0 ${top}q470 -320 1080 83V2350H0Z`;
      line(sweep, mint, 52);
      ctx.clip(new Path2D(sweep));
    }
    draw(time);
    ctx.restore();
  } else draw(time);
  if (time < 17.42 || time >= 23.26 && time < 47.65) {
    box(412, 97, 256, 88, 39, white);
    brand(540, 141, 204);
  }
  caption(time);
};

window.ready = Promise.all([document.fonts.load('620 59px Anek', 'বিক্রি'), logo.decode(), mark.decode(), whatsapp.decode()])
  .then(() => window.seek(Number(new URLSearchParams(location.search).get('t') || 0)));
