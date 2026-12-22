const icons = {
  shop: 'M-21-6L-16-20H16L21-6Q16 5 10-6Q5 5 0-6Q-5 5-10-6Q-16 5-21-6ZM-17 3V19H17V3M-6 19V7H5V19',
  stock: 'M0-22L20-11V11L0 22L-20 11V-11ZM-20-11L0 0L20-11M0 0V22M-10-16L10-5V4',
  wallet: 'M18-10H-15Q-22-11-18-17L10-22V-11M-19-14V14Q-19 19-14 19H18V-10M20 1H9Q0 6 9 11H20Z',
  branch: 'M-20 20H20M-17 20V-19H5V20M5-7H17V20M-9-11H-4M-9-2H-4M-9 7H-4',
  code: 'M-10-12L-22 0L-10 12M10-12L22 0L10 12M5-21L-5 21',
  web: 'M-21 0A21 21 0 1 0 21 0A21 21 0 1 0-21 0H21M0-21C-14-12-14 12 0 21C14 12 14-12 0-21',
  flow: 'M-4-15H8Q19-15 19-4M13-9L19-3L25-9M4 15H-8Q-19 15-19 4M-13 9L-19 3L-25 9M-12-15A5 5 0 1 1-22-15A5 5 0 1 1-12-15M12 15A5 5 0 1 1 22 15A5 5 0 1 1 12 15',
  call: 'M-19-11Q-21-18-10-20L-4-8L-9-3Q-5 6 4 9L9 4L21 10Q19 21 12 20Q-12 16-19-11Z',
};
function icon(name, left, top, scale, color) {
  layer(left, top, scale, 0, () => line(icons[name], color, 3.6));
}

const metrics = [
  ['বিক্রি', 482000, 24.45, mint], ['কালেকশন', 354000, 25.25, '#19a995'],
  ['বাকি', 128000, 26.03, '#f17c55'], ['স্টক', 2640, 26.73, blue], ['লাভ', 86200, 27.66, '#168693'],
];
const digits = value => value.toLocaleString('bn-BD');
function amount(index, time) {
  const [, value, start] = metrics[index];
  const count = digits(Math.round(value * rise(time, start, .6)));
  return index === 3 ? `${count} পিস` : `৳${count}`;
}

function chart(time, start) {
  const points = [124, 98, 113, 65, 90, 87, 42, 57, 25, 31, 2];
  const curve = points.reduce((data, height, index) => index === 0 ? `M0 ${height}` :
    `${data} C${index * 72 - 36} ${points[index - 1]} ${index * 72 - 36} ${height} ${index * 72} ${height}`, '');
  const width = 720 * ease(time, start, 1.5);
  for (const height of [0, 55, 110]) line(`M0 ${height}h720`, '#ffffff26', 2);
  ctx.save();
  ctx.clip(box(-7, -15, width + 14, 178, 0));
  path(`${curve}V156H0Z`, gradient(0, 0, 0, 156, '#78f8d673', '#78f8d600'));
  line(curve, mint, 9);
  ctx.restore();
  const index = Math.min(points.length - 2, Math.floor(width / 72));
  const height = mix(points[index], points[index + 1], ease(width / 72, index, 1));
  circle(width, height, 20 + 5 * Math.sin(time * 6), '#aeffe855');
  circle(width, height, 11, mint, white, 4);
}

function dashboard(time) {
  card(-444, -466, 888, 932, 51, paper);
  brand(-295, -397, 214);
  text('ঢাকা শাখা', 302, -381, 37, ink, 600, 'right');
  circle(363, -393, 38, '#d3e7fc');
  layer(359, -390, .15, 0, () => portrait(time, true));
  box(-408, -329, 816, 345, 36, gradient(-368, -334, 352, 36, '#3921d1', '#5951ff', '#3932d9'));
  text('আজকের বিক্রি', -361, -258, 41, white, 550, 'left');
  text(amount(0, time), -365, -179, 79, white, 700, 'left');
  box(168, -283, 196, 63, 32, '#ffffff26');
  text('গত ৭ দিন', 266, -236, 36, white);
  layer(-360, -128, 1, 0, () => chart(time, 24));
  for (let index = 1; index < metrics.length; index++) {
    const [label, , start, color] = metrics[index];
    const reveal = rise(time, start, .48);
    const emphasis = Math.sin(progress(time, start, .76) * Math.PI);
    const left = index % 2 ? -211 : 211;
    const top = index < 3 ? 133 : 333;
    layer(left, top, 1 + .042 * emphasis, 0, () => {
      box(-197, -90, 394, 180, 31, white, emphasis ? color : '#e2e7f7', 2 + 4 * emphasis);
      circle(-156, -39, 12, color);
      text(label, -129, -24, 40, muted, 550, 'left');
      text(reveal ? amount(index, time) : '—', -170, 51, 54, ink, 690, 'left', 248);
      for (let bar = 0; bar < 5; bar++) {
        const height = [16, 38, 25, 47, 59][bar] * rise(time, start + bar * .04, .35);
        box(104 + bar * 14, 51 - height, 10, height, 5, color);
      }
    });
  }
}

function devices(time) {
  const desktop = ease(time, 32.65, .91);
  const enter = rise(time, 31.65, .84);
  layer(540 + 48 * desktop, 898, desktop * .92, 0, () => {
    path('M-63 215L-92 339H92L63 215Z', gradient(0, 210, 0, 339, '#7986b5', '#e6eeff'));
    box(-186, 330, 372, 20, 10, '#adbde1');
    card(-462, -315, 924, 587, 39, ink);
    box(-445, -297, 890, 526, 24, white);
    brand(-316, -234, 174);
    ['ওভারভিউ', 'বিক্রি', 'রিপোর্ট', 'সেটিংস'].forEach((item, index) => {
      if (!index) box(-419, -171, 191, 58, 16, '#ecebff');
      text(item, -397, index * 73 - 130, 31, index ? muted : blue, 600, 'left');
    });
    layer(110, -36, .53, 0, () => dashboard(time));
  });
  layer(540 - desktop * 282, 882 + desktop * 163 + 450 * (1 - enter), enter * (.95 - desktop * .41), -.21 * (1 - enter) - .07 * desktop, () => {
    card(-281, -499, 562, 998, 76, ink);
    box(-266, -484, 532, 968, 64, paper);
    box(-73, -467, 146, 33, 20, ink);
    text('9:41', -177, -438, 26);
    layer(0, -32, .58, 0, () => dashboard(time));
    text('সাম্প্রতিক লেনদেন', -220, 302, 36, ink, 630, 'left');
    box(-229, 320, 458, 90, 22, white);
    icon('shop', -182, 364, .78, blue);
    text('মিরপুর', -140, 378, 33, muted, 520, 'left');
    text('+ ৳৮,২০০', 201, 378, 35, '#008268', 650, 'right');
    box(-90, 450, 180, 9, 6, ink);
  });
}

function workflow(time) {
  const steps = [['shop', 'অর্ডার', 'ঢাকা শাখা'], ['stock', 'স্টক আপডেট', 'গুদাম'], ['wallet', 'ইনভয়েস', 'হিসাব বিভাগ']];
  steps.forEach(([symbol, title, place], index) => {
    const start = 19.6 + index * .78;
    const reveal = rise(time, start);
    const done = rise(time, start + .52, .36);
    const top = 627 + index * 274;
    if (index) line(`M540 ${top - 191}v${100 * reveal}`, mint, 7);
    layer(540 + (1 - reveal) * 410, top, 1, 0, () => {
      card(-359, -92, 718, 184, 41);
      box(-322, -58, 116, 116, 32, '#eeecff');
      icon(symbol, -264, 0, 1.44, blue);
      text(title, -166, 0, 57, ink, 670, 'left');
      text(place, -166, 53, 38, muted, 510, 'left');
      circle(264, 0, 41, '#e6ebf5');
      circle(264, 0, 41 * done, mint);
      check(264, 0, 35 * done);
    }, reveal);
  });
}

function network(time) {
  const converge = ease(time, 30.34, 1.05);
  const nodes = [['shop', 'ডিলার', -265, -245, 28.47], ['stock', 'গুদাম', 265, -245, 29.02], ['branch', 'শাখা', 0, 319, 29.78]];
  layer(540, 884, 1 - .7 * ease(time, 31.58, .6), 0, () => {
    for (const [symbol, label, left, top, start] of nodes) {
      const reveal = rise(time, start);
      const distance = 1 - .20 * converge;
      line(`M0 0L${left * reveal * distance} ${top * reveal * distance}`, '#ffffff85', 6);
      const travel = (time - start) % 1;
      if (travel > 0) circle(left * travel * distance, top * travel * distance, 11, mint);
      layer(left * distance, top * distance, reveal * (1 - .21 * converge), 0, () => {
        card(-134, -112, 268, 224, 56);
        icon(symbol, 0, -32, 1.89, blue);
        text(label, 0, 73, 48, ink, 640);
      });
    }
    circle(0, 0, 117 + 22 * converge, '#86f4cc42');
    circle(0, 0, 94 + 13 * converge, white);
    ctx.drawImage(mark, -76, -76, 152, 152);
  }, 1 - ease(time, 31.58, .54));
}
