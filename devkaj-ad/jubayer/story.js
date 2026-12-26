const phrases = [
  [0, 'আপনাকে সফটওয়্যারের নিয়মে'], [1.39, 'ব্যবসা চালাতে হবে না।'],
  [3.18, 'সফটওয়্যার তৈরি হবে'], [4.52, 'আপনার ব্যবসার নিয়মে।'],
  [6.24, 'আপনার ব্যবসার জন্য'], [7.49, 'যে সফটওয়্যার দরকার,'],
  [8.96, 'সেটা কি এখনও তৈরি হয়নি?'], [10.84, 'কিংবা এমন কোনো'],
  [11.82, 'ওয়েবসাইটের আইডিয়া আছে,'], [13.56, 'যেটা বাস্তবে আনতে চান?'],
  [15.44, 'আপনার ব্যবসা যেমনই হোক,'], [17.16, 'কাজের ধরন আর প্রয়োজন বুঝে'],
  [19.55, 'DevKaj তৈরি করে'], [20.83, 'কাস্টম সফটওয়্যার'], [22, 'ও প্রফেশনাল ওয়েবসাইট।'],
  [23.92, 'ডিজাইন থেকে ফিচার,'], [25.44, 'সবকিছু সাজানো হবে'], [26.51, 'আপনার প্রয়োজন অনুযায়ী।'],
  [28.39, 'আপনার আইডিয়া নিয়ে'], [29.62, 'DevKaj-এর সঙ্গে কথা বলুন,'],
  [31.23, 'ভিজিট করুন devkaj.com।'], [33.44, ''],
];

function opening(time) {
  const fit = ease(time, 2.53, .78);
  burst(time, '#ffdb42', '#ff7634');
  layer(0, 0, 1, 0, () => burst(time, '#89f5d9', '#22bcdc'), fit);
  headline(fit < .5 ? 'কার নিয়মে চলবে ব্যবসা?' : 'আপনার নিয়মেই!', 350, ink, 109);
  const zoom = .81 + .105 * fit + .044 * cos(time * 2.83);
  layer(540, 862 + 18 * sin(time * 3), zoom, -.046 * (1 - fit), () => laptop(() => {
    app(time, 2.92);
    ctx.save();
    ctx.clip(box(-411 + 822 * fit, -265, 822, 515, 0));
      box(-410, -265, 820, 515, 0, '#f5f7ff');
      text('নির্দিষ্ট ছক', 0, -146, 63, ink, 710);
      ['বিক্রি', 'স্টক', 'হিসাব'].forEach((title, index) => {
        const top = -60 + index * 111;
        const shake = sin(progress(time, index * .49, .46) * tau * 2) * 18;
        box(-332, top - 45, 664, 90, 20, white, '#dce2f0');
        icon(['shop', 'stock', 'wallet'][index], -268, top, 1.22, blue);
        text(title, -198, top + 16, 48, ink, 620, 'left');
        layer(264 + shake, top, 1, 0, () => {
          circle(0, 0, 31, '#ff4853');
          line('M-12-12L12 12M-12 12L12-12', white, 7);
        });
      });
    ctx.restore();
  }));
  const items = [storefrontIcon, parcel, coins, () => globe(time)];
  items.forEach((draw, index) => {
    const side = index % 2 ? 1 : -1;
    const vertical = index < 2 ? -1 : 1;
    const enter = ease(time, 2.38 + .11 * index, .57);
    const top = 861 + vertical * (316 + 21 * sin(time * 4 + index));
    layer(540 + side * (317 - 184 * enter), mix(top, 857, enter), (1.06 + .07 * cos(time * 5 + index)) * (1 - enter),
      side * .18 + .15 * sin(time * 4 + index), draw);
  });
  const confirm = rise(time, 3.29);
  layer(540, 1240, confirm, 0, () => {
    card(-297, -67, 594, 134, 65, ink);
    circle(-221, 0, 36, mint);
    check(-221, 0, 36);
    text('কাস্টম সফটওয়্যার', 39, 22, 55, white, 660);
  });
  layer(811, 589, rise(time, 4.39), .13, () => {
    card(-112, -104, 224, 208, 46);
    layer(0, 0, .73, 0, storefrontIcon);
  });
}

function question(time) {
  office(time);
  headline('ঠিক যা দরকার…', 346, ink, 104);
  ['স্টক', 'বিক্রি', 'হিসাব'].forEach((name, index) => {
    const top = 505 + 143 * index + sin(time * 4 + index) * 13;
    const show = rise(time, 6.14 + index * .38) * (1 - ease(time, 8.41 + index * .09, .55));
    layer(810, top, show, .05 * (index - 1), () => {
      card(-148, -57, 296, 114, 35);
      icon(['stock', 'shop', 'wallet'][index], -82, 0, 1.15, blue);
      text(name, 35, 19, 52, ink, 670);
    });
  });
  layer(809, 666, rise(time, 8.81), .08 * sin(time * 4), () => {
    circle(0, 0, 135, blue, white, 9);
    text('?', 0, 79, 262, lemon, 780);
    circle(-91, 155, 25, blue, white, 5);
    circle(-125, 206, 12, blue, white, 4);
  });
}

function idea(time) {
  burst(time, '#97f2ec', '#55a3fb');
  const fill = ease(time, 12.75, 1.18);
  headline(fill < .45 ? 'ওয়েবসাইটের আইডিয়া?' : 'আইডিয়া থেকে বাস্তবে', 361, ink, 101);
  layer(540, 864, .9 + .05 * sin(time * 2), .04 * (1 - fill), () => laptop(() => storefront(time, fill)));
  layer(540, 1318, 1, 0, () => {
    for (let index = 0; index < 3; index++) {
      const active = time > [10.42, 11.8, 13.13][index];
      const left = (index - 1) * 289;
      box(left - 125, -48, 250, 96, 48, active ? ink : white);
      text(['স্কেচ', 'ডিজাইন', 'ওয়েবসাইট'][index], left, 17, 44, active ? mint : ink, 650);
    }
  });
  cursor(208 + 565 * ease(time, 11.65, 1.25) - 494 * ease(time, 13.44, .77), 871 + 55 * cos(time * 4));
}

function business(time) {
  stage(time, true);
  headline(time < 17.11 ? 'যে ব্যবসাই হোক' : 'কাজের ধরন বুঝে', 352, ink, 103);
  const align = ease(time, 16.79, .76);
  const samples = [[headphones, .4, 'শোরুম', 'স্টক ম্যানেজমেন্ট', '#b3f8e5'],
    [() => burger(34), .39, 'রেস্টুরেন্ট', 'অর্ডার ট্র্যাকিং', '#ffe096'],
    [camera, .49, 'অনলাইন শপ', 'ডেলিভারি রিপোর্ট', '#ffc3dd']];
  samples.forEach(([draw, scale, title, feature, tint], index) => {
    const show = rise(time, 15.1 + index * .28);
    const left = 540 + (index - 1) * 315 * (1 - align);
    const top = mix(857 + 37 * sin(time * 4 + index), 583 + index * 277, align);
    layer(left, top, show, (index - 1) * .12 * (1 - align), () => {
      const width = mix(287, 840, align), height = mix(430, 235, align);
      card(-width / 2, -height / 2, width, height, 44, tint);
      layer(-291 * align, -49 * (1 - align), scale * (1 - .27 * align), -.13, draw);
      text(title, -37 * align, 158 * (1 - align) - 10 * align, 46, ink, 660);
      layer(0, 0, 1, 0, () => {
        text(feature, -37, 56, 41, blue, 610);
        const done = rise(time, 17.46 + index * .45, .38);
        circle(302, 0, 46, done ? ink : white);
        check(302, 0, 44 * done, mint);
      }, align);
    });
  });
}

function demo(time) {
  stage(time);
  const swap = ease(time, 21.68, .63);
  layer(540, 300, 1, 0, () => {
    card(-237, -93, 474, 186, 65);
    brand(0, 0, 406);
  });
  const titles = ['কাস্টম সফটওয়্যার', 'প্রফেশনাল ওয়েবসাইট'];
  titles.forEach((title, index) => {
    layer(540 + 1120 * (index - swap), 910, .916, (index - swap) * .14, () => {
      text(title, 0, -382, 90, white, 720);
      laptop(() => index ? storefront(time, 1) : app(time, 19.51));
    });
  });
  layer(804, 1172, .98 * rise(time, 20.46), .13, () => {
    card(-108, -104, 216, 208, 55);
    if (swap < .5) icon('code', 0, 0, 2.9, blue);
    else layer(0, 0, .79, 0, () => globe(time));
  });
}

function customize(time) {
  stage(time, true);
  headline('আপনার মতো করে', 355, ink, 109);
  const theme = time < 24.61 ? blue : time < 25.21 ? '#096c5c' : '#d63e18';
  layer(540, 683, .91, 0, () => {
    card(-441, -287, 882, 570, 46);
    storefront(time, 1, theme);
  });
  card(125, 977, 830, 364, 47);
  text('রং', 182, 1065, 48, ink, 690, 'left');
  [blue, '#096c5c', '#d63e18'].forEach((shade, index) => {
    circle(663 + index * 102, 1049, 35, shade);
    if (shade === theme) check(663 + index * 102, 1049, 32, white);
  });
  ['অনলাইন অর্ডার', 'স্টক রিপোর্ট'].forEach((label, index) => {
    const top = 1161 + 103 * index;
    const on = ease(time, 25.67 + index * .82, .32);
    text(label, 182, top + 19, 47, ink, 590, 'left');
    box(757, top - 33, 142, 66, 33, on > .5 ? '#008268' : '#acb6d1');
    circle(792 + on * 72, top, 26, white);
  });
  cursor(676 + 102 * ease(time, 24.24, .38) + 102 * ease(time, 24.86, .38),
    1064 + 114 * ease(time, 25.28, .43) + 97 * ease(time, 26.13, .4));
}

function visit(time) {
  stage(time, true);
  const settle = rise(time, 28.18, .92);
  layer(540, 518 + 77 * (1 - settle), .85 + .15 * settle, 0, () => brand(0, 0, 782));
  headline('আপনার আইডিয়া নিয়ে', 800, ink, 87);
  headline('কথা বলুন', 931, blue, 126);
  const show = rise(time, 29.54, .72);
  layer(540, 1163, show, 0, () => {
    const pulse = 14 + 10 * sin(time * 4);
    box(-438 - pulse, -104 - pulse, 876 + 2 * pulse, 208 + 2 * pulse, 85, '#4a36f522');
    card(-438, -104, 876, 208, 72, blue);
    icon('web', -332, 0, 1.78, white);
    text('devkaj.com', -9, 34, 114, white, 730, 'center', 488);
    circle(332, 0, 63, lemon);
    line('M309 24L355-22H315M355-22V18', ink, 10);
  });
  layer(900, 1185 + 193 * (1 - ease(time, 31.16, .8)), .91, 0, () => cursor(0, 0), rise(time, 31.13));
}

const cuts = [[0, opening], [5.79, question], [10.38, idea], [14.93, business], [19.15, demo], [23.45, customize], [27.95, visit]];

function subtitle(time) {
  const [start, copy] = phrases.findLast(([at]) => at <= time);
  if (!copy) return;
  ctx.font = '620 58px Anek';
  const width = Math.min(866, ctx.measureText(copy).width);
  layer(540, 1480 + 12 * (1 - rise(time, start, .16)), 1, 0, () => {
    box(-width / 2 - 39, -62, width + 78, 115, 37, night, '#ffffff48');
    text(copy, 0, 18, 58, mint, 620, 'center', 866);
  });
}

window.seek = time => {
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const index = cuts.findLastIndex(([at]) => time >= at);
  const [start, draw] = cuts[index];
  const reveal = ease(time, start, .51);
  if (index && reveal < 1) {
    cuts[index - 1][1](time);
    ctx.save();
    if (index % 2) {
      const radius = reveal * 1260;
      circle(540, 875, radius + 56 * sin(reveal * Math.PI), lemon);
      ctx.clip(circle(540, 875, radius));
    } else {
      const wave = `M0 2100V${2180 - reveal * 2620}q498 -340 1080 75V2100Z`;
      line(wave, mint, 47);
      ctx.clip(new Path2D(wave));
    }
    draw(time);
    ctx.restore();
  } else draw(time);
  if (time < 19.4 || time > 23.73 && time < 28.21) {
    box(405, 94, 270, 92, 41, white);
    brand(540, 140, 214);
  }
  subtitle(time);
};

window.ready = Promise.all([document.fonts.load('620 58px Anek', 'বাংলা'), logo.decode(), mark.decode()])
  .then(() => window.seek(Number(new URLSearchParams(location.search).get('t') || 0)));
