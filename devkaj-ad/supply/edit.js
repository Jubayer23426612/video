function opening(time) {
  const shot = time < .78 ? 'aisle' : time < 1.49 ? 'lift' : 'truck';
  cinema(shot, time, shot === 'lift' ? .48 : .5, 1.17 - .15 * ease(time, 0, .8));
  rect(0, 0, 1080, 1920, gradient(0, 100, 0, 1420, '#04172cd9', '#07193370', '#04172c00'));
  brand(68, 113, 242);
  tape(750, 137, 248, gold, time * 200);
  rise(time + .5, 'প্রতিদিন', 540, 399, 117, white, 910, 'center');
  pose(540, 654, 1 + .044 * Math.exp(-time * 5), 0, () => {
    bn('লাখ টাকার', 0, 0, 211, gold, 908, 'center', 925);
  });
  rise(time + .24, 'পণ্য কেনাবেচা', 540, 824, 132, white, 960, 'center');
  pose(-80, 1650, 1, -.095, () => {
    rect(0, 0, 1400, 450, navy);
    tape(0, 0, 1400, gold, time * 390);
    for (let index = -2; index <= 4; index++) {
      const left = index * 370 + time * 243 % 370;
      parcel(300, left, -300, (index + Math.floor(time * 243 / 370)) % 2);
    }
  });
}

function questions(time) {
  const index = time < 3.69 ? 0 : time < 5.58 ? 1 : 2;
  const local = time - [0, 3.69, 5.58][index];
  const [name, text, key] = [['stock', 'গুদামে কত টাকার', 'পণ্য আছে?'], ['market', 'বাজারে কত টাকা', 'পাওনা?'],
    ['audit', 'আজকের প্রকৃত', 'লাভ কত?']][index];
  cinema(name, local, .46, 1.14 - .1 * ease(local, 0, 1.21));
  badge(`0${index + 1}   /   03`, 72, 163);
  if (index === 0) {
    const scan = 336 + smooth(local, .08, 2.85) * 557;
    rect(0, scan - 167, 1080, 167, gradient(0, scan - 167, 0, scan, '#ffbe2300', '#ffbe2377'));
    line(0, scan, 1080, scan, gold, 6);
    for (const [left, top] of [[93, 431], [708, 586], [113, 758]]) {
      layer(() => {
        rect(left, top, 263, 139, '#ffb70021', 8);
        stroke(gold, 4);
        dot(left + 235, top + 39, 25, gold);
        tick(left + 235, top + 39, 13, navy);
      }, ease(scan, top - 40, 140));
    }
  } else if (index === 1) {
    ['রূপালী স্টোর', 'মেঘনা স্টোর', 'জনতা ট্রেডার্স'].forEach((shop, row) => {
      const fly = ease(local, .16 * row, .45);
      pose(94 + (1 - fly) * 481, 396 + row * 174, 1, -.035, () => {
        sheet(0, 0, 873, 141);
        bn(shop, 36, 89, 48, navy);
        bn(['৳৮,৫০০', '৳১২,৭০০', '৳২৩,৫০০'][row], 827, 89, 53, blue, 326, 'right');
      }, fly);
    });
  } else {
    sheet(88, 368, 894, 561, '#071d3bf2');
    bn('বিক্রি ও খরচ', 137, 486, 57);
    bars(local, 134, 545, 793, 302, true);
  }
  const last = local > 2.23 && index === 2;
  rise(last ? local - 2.23 : local, last ? 'এখনই কি' : text, 70, 1260, 118, white);
  rise(last ? local - 2.14 : local - .11, last ? 'বলতে পারবেন?' : key, 70, 1489, 185, gold);
  for (let part = 0; part < 3; part++) rect(74 + part * 310, 1619, 292, 12, part <= index ? gold : '#446082', 5);
}

function industry(time, name, first, second, section, focus) {
  cinema(name, time, focus, 1.16 - ease(time, 0, 2) * .15);
  const enter = ease(time, 0, .45);
  pose(0, 100 * (1 - enter), 1, 0, () => {
    badge(section, 75, 1107);
    rise(time + .1, first, 70, 1358, 123, white);
    rise(time - .09, second, 70, 1548, 152, gold);
    tape(78, 1644, 265 * enter, white, time * 121);
  });
}

function montage(time) {
  if (time < 1.47) return industry(time, 'port', 'প্রতিদিন', 'পণ্য সরবরাহ', 'SUPPLY', .6);
  industry(time - 1.47, 'loading', 'আড়ত থেকে', 'দোকানে দোকানে', 'DELIVERY', .52);
}

function traders(time) {
  const rows = [[0, 'farm', 'কৃষিপণ্যের', 'আড়তদার', '01   /   AGRICULTURE', .55],
    [2.12, 'food', 'খাদ্যপণ্যের', 'ডিস্ট্রিবিউটর', '02   /   FOOD', .42],
    [3.91, 'build', 'নির্মাণসামগ্রীর', 'ডিলার', '03   /   CONSTRUCTION', .47],
    [5.49, 'goods', 'যেকোনো পণ্যের', 'পাইকারি ব্যবসায়ী', '04   /   WHOLESALE', .45]];
  const [start, ...args] = rows.findLast(([at]) => time >= at);
  industry(time - start, ...args);
}

function reveal(time) {
  slate(time);
  const open = smooth(time, 2.43, 1.06);
  for (let index = 0; index < 3; index++) {
    const left = 63 + index * 322;
    const top = 261 + 77 * Math.sin(index + time * 1.56) - 1100 * open;
    clip(left, top, 307, 739, 28, () => photo(['farm', 'pack', 'truck'][index], left, top, 307, 739, 1.11, .48));
  }
  pose(0, -630 * open, 1, 0, () => {
    rise(time, 'ব্যবসা পরিচালনা', 540, 1250, 116, white, 944, 'center');
    rise(time - .43, 'হোক আরও সহজ', 540, 1429, 131, gold, 966, 'center');
  });
  pose(540, 1111, .82 + .18 * open, 0, () => {
    brand(-385, -111, 770);
    tape(-363, 194, 726, gold, time * 109);
  }, open);
}

function process(time) {
  const steps = [[0, 'pack', 'মাল কেনা', 'ক্রয় নিবন্ধন'], [.93, 'aisle', 'গুদামে জমা', 'মজুত আপডেট'],
    [1.98, 'food', 'দোকানভিত্তিক অর্ডার', 'রূপালী স্টোর'], [3.41, 'van', 'ডেলিভারি', 'পণ্য পৌঁছেছে'],
    [4.32, 'market', 'বাকি আদায়', 'টাকা জমা হয়েছে'], [5.38, 'audit', 'লাভ–ক্ষতির হিসাব', 'নিট লাভ  ৳১৮,৫০০']];
  const index = steps.findLastIndex(([start]) => start <= time);
  const [start, photoName, head, message] = steps[index];
  const amount = ease(time, start, .39);
  cinema(photoName, time - start, .47);
  badge(`0${index + 1}   /   06`, 77, 155);
  rise(time - start + .19, head, 72, 1218, 133, white);
  pose(73, 1320 + 70 * (1 - amount), 1, 0, () => {
    sheet(0, 0, 926, 159, gold);
    dot(90, 80, 46, navy);
    tick(90, 80, 23, white);
    bn(message, 170, 107, 64, navy, 707);
  }, amount);
  line(97, 1610, 977, 1610, '#486083', 7);
  line(97, 1610, 97 + index * 176, 1610, gold, 7);
  for (let part = 0; part < 6; part++) dot(97 + part * 176, 1610, 17, part <= index ? gold : '#637999');
}

function oneSystem(time) {
  slate(time, blue);
  rise(time, 'সব হিসাব', 540, 310, 118, white, 930, 'center');
  rise(time - .2, 'এক সিস্টেমে', 540, 478, 142, gold, 934, 'center');
  pose(540, 1074 + 413 * (1 - ease(time, 0, .62)), .977, -.09 + .09 * ease(time, 0, 1.5), () => {
    pose(-480, -389, 1, 0, () => overview(time));
  });
  tape(75, 1655, 930, gold, time * 90);
}

function mobile(time) {
  const report = time >= 3.35;
  const local = report ? time - 3.35 : time;
  const phase = smooth(time, 3.06, .58);
  rect(0, 0, 1080, 1920, gold);
  layer(() => slate(time, blue), phase);
  const text = report ? white : navy;
  rise(local, report ? 'যেখানেই থাকুন' : 'মাঠ থেকেই', 540, 262, 100, text, 910, 'center');
  rise(local - .11, report ? 'হিসাব দেখুন' : 'মোবাইলে অর্ডার', 540, 421, 130, report ? gold : navy, 947, 'center');
  const scale = 1.01 + .036 * Math.sin(local * 1.89);
  pose(540, 1116 + 399 * (1 - ease(time, 0, .66)), scale, -.11 + .15 * ease(time, 0, 2) - phase * .07, () => {
    ctx.scale(1 - .994 * Math.sin(Math.PI * phase), 1);
    ctx.translate(-270, -540);
    if (report) mobileReport(local);
    else newOrder(local);
  });
  if (report) {
    const arrived = ease(local, 1.23, .59);
    pose(154 + (1 - arrived) * 993, 1287, 1, 0, () => {
      sheet(0, 0, 774, 191);
      dot(93, 96, 57, '#0a8966');
      tick(93, 96, 30, white);
      bn('নতুন অর্ডার এসেছে', 187, 83, 45, navy);
      bn('রূপালী স্টোর  •  ৳১০,৫০০', 187, 143, 38, steel);
    }, arrived * (1 - smooth(local, 3.28, .56)));
  }
}

function services(time) {
  if (time < 2.16) return industry(time, 'audit', 'আপনার ব্যবসা', 'আপনার নিয়মে', 'DEVKAJ', .54);
  const mode = time < 3.96 ? 0 : time < 4.91 ? 1 : 2;
  const local = time - [2.16, 3.96, 4.91][mode];
  slate(time);
  brand(69, 125, 286);
  tape(775, 160, 230, gold, time * 188);
  rise(local + .09, ['কাস্টম সফটওয়্যার', 'মোবাইল অ্যাপ', 'ওয়েবসাইট'][mode], 68, 458, 130, gold);
  const fly = ease(local, -.04, .5);
  pose(540 + 692 * (1 - fly), 1090, 1 + local * .024, .09 * (1 - fly), () => {
    if (mode === 0) pose(-480, -385, 1, 0, () => overview(local + .42));
    if (mode === 1) pose(-266, -504, .97, -.045, () => newOrder(local + .9));
    if (mode === 2) pose(-480, -403, 1, 0, () => website(local));
  });
}

function growth(time) {
  cinema('yard', time, .63);
  rect(0, 0, 1080, 1920, '#0518309c');
  const shift = smooth(time, 1.47, .84);
  pose(0, -shift * 202, 1, 0, () => {
    badge('GROWTH', 76, 393);
    rise(time, 'ব্যবসা বড় হচ্ছে।', 73, 650, 118, white);
    rise(time - 1.73, 'হিসাবও হোক', 73, 821, 125, gold);
    rise(time - 2.38, 'আধুনিক।', 73, 1048, 190, gold);
  });
  bars(time * .52, 78, 990, 910, 608, true);
}

function closeFilm(time) {
  slate(time, '#0e4396');
  const show = ease(time, 2.18, .66);
  for (let index = 0; index < 6; index++) {
    const offset = index * 87;
    line(-80, 335 - offset, 1100, -82 - offset, '#609df22e', 41);
  }
  pose(0, -130 * show, 1, 0, () => {
    brand(177, 576, 726);
    rise(time, 'আজই যোগাযোগ করুন', 540, 1023, 95, white, 949, 'center');
  });
  pose(540, 1173 + 184 * (1 - show), .88 + .12 * show, 0, () => {
    sheet(-460, -112, 920, 225, gold, 31);
    latin('devkaj.com', -385, 52, 141, navy);
    line(258, 53, 364, -53, navy, 15);
    line(256, -53, 372, -53, navy, 15);
    line(364, -53, 364, 60, navy, 15);
  }, show);
  for (let index = -1; index <= 5; index++) {
    const size = 301 + (index % 3) * 33;
    parcel(size, -210 + index * 313 + time * 29, 1888 - size * .75 + 19 * Math.sin(time + index), index % 2);
  }
}

const timeline = [[0, opening], [2.82, questions], [12.19, routes], [18.73, montage], [22.09, traders],
  [30.6, reveal], [35.29, process], [41.98, oneSystem], [44.87, mobile], [52.78, services],
  [59.5, growth], [64.59, closeFilm]];

window.seek = time => {
  const [start, draw] = timeline.findLast(([at]) => at <= time);
  draw(time - start);
  for (const [cut] of timeline) {
    if (!cut) continue;
    if (Math.abs(cut - time) > .168) continue;
    const offset = (time - cut) * 9300;
    pose(offset - 28, -198, 1, .12, () => {
      rect(0, 0, 1120, 2270, gold);
      rect(862, 0, 315, 2270, blue);
      rect(1095, 0, 336, 2270, navy);
    });
  }
};

window.ready = preload('supply', photos, ['Bengali', 'Narrow']).then(() => {
  window.seek(Math.max(0, Number(new URLSearchParams(location.search).get('t')) || 0));
});
