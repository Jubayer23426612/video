const navy = '#081830', blue = '#1055e7', gold = '#ffbf27', ice = '#edf4ff', steel = '#526987';
const number = new Intl.NumberFormat('bn-BD');
const bn = (text, left, base, size, color = white, width = 930, align = 'left', weight = 750) =>
  label(text, left, base, size, color, 'Bengali', weight, align, width);
const latin = (text, left, base, size, color = white, align = 'left') =>
  label(text, left, base, size, color, 'Narrow', 700, align);
const dot = (left, top, radius, color) => rect(left - radius, top - radius, 2 * radius, 2 * radius, color, radius);

function rise(time, text, left, base, size, color, width = 925, align = 'left') {
  const amount = ease(time, 0, .43);
  layer(() => bn(text, left, base + (1 - amount) * 74, size, color, width, align, 830), amount);
}

function slate(time, color = navy) {
  rect(0, 0, 1080, 1920, gradient(0, 0, 900, 1640, color, '#112f57', navy));
  for (let index = -8; index < 31; index++) {
    const offset = index * 100 + (time * 21) % 100;
    line(0, offset, 1080, offset - 370, '#c4dcff11', 2);
    line(offset, 0, offset - 450, 1920, '#c4dcff0c', 2);
  }
}

function tape(left, top, width, color, offset = 0) {
  clip(left, top, width, 22, 0, () => {
    for (let index = left - 48 + offset % 45; index < left + width + 34; index += 45) {
      line(index, top + 30, index + 24, top - 8, color, 20);
    }
  });
}

function badge(text, left, top, color = gold, ink = navy) {
  ctx.font = '700 34px Narrow';
  rect(left, top, ctx.measureText(text).width + 51, 61, color, 7);
  latin(text, left + 25, top + 42, 34, ink);
}

function cinema(name, time, focus = .5, zoom = 1.04) {
  photo(name, 0, 0, 1080, 1920, zoom + time * .039, focus);
  rect(0, 0, 1080, 1920, gradient(0, 0, 0, 1830, '#061429a8', '#06142911', '#06142930', '#051428e8', navy));
}

function parcel(size, left, top, tone = 0) {
  pose(left, top, size / 400, 0, () => {
    const face = (coords, color) => {
      const path = new Path2D(coords);
      ctx.fillStyle = color;
      ctx.fill(path);
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#80552e50';
      ctx.stroke(path);
    };
    face('M0 87L161 0L400 60L240 151Z', tone ? '#ffd681' : '#f4cc95');
    face('M0 87L240 151V371L0 301Z', gradient(0, 83, 90, 362, tone ? '#ffc849' : '#edb773', tone ? '#ec9313' : '#c28645'));
    face('M240 151L400 60V276L240 371Z', gradient(255, 87, 395, 261, '#bc7731', '#794018'));
    face('M91 111L251 23L301 35L141 125V203L91 188Z', tone ? '#1e4673' : '#ffe4b398');
    ctx.transform(1, .277, 0, 1, 20, 197);
    rect(0, 0, 148, 83, '#fffbf1', 4);
    latin('DK   /   0672', 12, 24, 20, navy);
    for (let index = 0; index < 24; index++) rect(12 + index * 5.3, 34, 1 + (index * 7) % 4, 36, navy);
    for (const pos of [168, 195]) {
      line(pos, 73, pos, 31, navy, 5);
      line(pos, 30, pos - 8, 44, navy, 4);
      line(pos, 30, pos + 8, 44, navy, 4);
    }
  });
}

function routes(time) {
  slate(time);
  const reverse = time > 3.12;
  const move = smooth(time, 2.7, .88);
  const point = (longitude, latitude) => [535 + (longitude - 90.35) * 186, 1024 - (latitude - 23.7) * 200];
  const [hubX, hubY] = point(90.41, 23.81);
  const cities = [[89.25, 25.75, 'রংপুর'], [91.87, 24.9, 'সিলেট'], [89.54, 22.82, 'খুলনা'],
    [91.81, 22.35, 'চট্টগ্রাম'], [88.61, 24.37, 'রাজশাহী'], [90.4, 22.7, 'বরিশাল']];
  pose(540, 1010, 1.02 + .06 * Math.sin(time * .85), 0, () => {
    ctx.translate(-540, -1010);
    for (const ring of outline) {
      ctx.beginPath();
      for (const coordinate of ring) ctx.lineTo(...point(...coordinate));
      ctx.closePath();
      ctx.fillStyle = '#154b86';
      ctx.fill();
      stroke('#5f9ad4', 2.2);
    }
    cities.forEach(([longitude, latitude, city], index) => {
      const [left, top] = point(longitude, latitude);
      const amount = ease(time, .22 + index * .29, 1.02);
      const flow = (time * .61 + index * .28) % 1;
      const travel = Math.min(amount, reverse ? 1 - flow : flow);
      const bend = index % 2 ? 77 : -71;
      const coord = ratio => [hubX + (left - hubX) * ratio + bend * Math.sin(Math.PI * ratio), hubY + (top - hubY) * ratio];
      ctx.beginPath();
      for (let step = 0; step <= 64; step++) ctx.lineTo(...coord(amount * step / 64));
      stroke(reverse ? '#81d9ff' : gold, 5);
      dot(...coord(travel), 10, white);
      layer(() => {
        dot(left, top, 15, gold);
        dot(left, top, 32 + flow * 25, '#ffc42630');
        const above = index < 2 || index === 4;
        bn(city, left, top + (above ? -32 : 66), 40, white, 202, 'center');
      }, amount);
    });
    dot(hubX, hubY, 40 + 24 * Math.sin(time * 5), '#ffca2350');
    dot(hubX, hubY, 24, white);
    dot(hubX, hubY, 14, blue);
    rect(hubX - 75, hubY - 122, 150, 77, gold, 12);
    bn('ঢাকা', hubX, hubY - 66, 50, navy, 130, 'center');
  });
  const age = reverse ? time - 3.12 : time;
  rise(age, reverse ? 'আড়ত থেকে' : 'ঢাকার মোকাম থেকে', 74, 259, 100, white);
  rise(age - .12, reverse ? 'শহরের বাজারে' : 'জেলা–উপজেলায়', 74, 397, 118, gold);
  tape(75, 1684, 930, gold, 85 * time * (1 - move * 2));
}

function bars(time, left, top, width, height, darkMode = false) {
  const sales = [.34, .47, .4, .59, .55, .74, .94];
  const track = darkMode ? '#ffffff1f' : '#dae4f3';
  const step = width / sales.length;
  for (let tick = 0; tick <= 4; tick++) line(left, top + height * tick / 4, left + width, top + height * tick / 4, track, 2);
  sales.forEach((value, index) => {
    const length = value * height * ease(time, .1 * index, .81);
    rect(left + (index + .17) * step, top + height - length, step * .66, length,
      index === 6 ? gold : darkMode ? '#88cfff' : blue, 8);
  });
}
