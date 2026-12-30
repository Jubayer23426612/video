function opening(time) {
  const shots = [[0, 'menswear', .67], [.59, 'showroom', .49], [1.13, 'loafers', .52], [1.66, 'overhead', .43], [2.4, 'stock', .54]];
  const [at, shot, focus] = shots.findLast(([start]) => start <= time);
  cinema(shot, time - at, focus, 1.01);
  if (time >= 2.4) {
    const split = ease(time, 2.4, .3);
    clip(0, 0, 1080, 1002 * split, 0, () => photo('overhead', 0, 0, 1080, 1040, 1.19 - .15 * split));
    rect(0, 1002 * split, 1080, 6, gold);
  }
  rect(0, 920, 1080, 1000, gradient(0, 920, 0, 1615, '#06142900', '#041224df'));
  brand(68, 113, 242);
  pose(72, 1220 - ease(time, 0, 1.04) * 85, 1, 0, () => {
    bn('প্রতিদিন', 0, 0, 95, white);
    bn('লাখ টাকার', 0, 200, 176, gold, 924, 'left', 900);
    rise(time - .79, 'পণ্য কেনাবেচা', 0, 357, 117, white);
  });
  rect(76, 1608, 919, 8, '#ffffff40', 4);
  rect(76, 1608, 919 * clamp(time / 2.82), 8, gold, 4);
}

function questions(time) {
  const index = time < 3.69 ? 0 : time < 5.58 ? 1 : 2;
  const local = time - [0, 3.69, 5.58][index];
  const [text, key] = [['গুদামে কত টাকার', 'পণ্য আছে?'], ['বাজারে কত টাকা', 'পাওনা?'], ['আজকের প্রকৃত', 'লাভ কত?']][index];
  const [at, name, focus] = [[0, 'stock', .57], [1.3, 'aisle', .5], [2.5, 'lift', .5], [3.69, 'leather', .57],
    [4.6, 'apparel', .65], [5.58, 'audit', .5], [6.72, 'meeting', .53], [7.81, 'stock', .49]].findLast(([start]) => start <= time);
  cinema(name, time - at, focus);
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
    ['রূপালী ফ্যাশন', 'মেঘনা পোলট্রি', 'জনতা ট্রেডার্স'].forEach((shop, row) => {
      const fly = ease(local, .16 * row, .45);
      pose(94 + (1 - fly) * 481, 396 + row * 174, 1, -.035, () => {
        sheet(0, 0, 873, 141);
        bn(shop, 36, 89, 48, navy);
        bn(['৳৮,৫০০', '৳১২,৭০০', '৳২৩,৫০০'][row], 827, 89, 53, blue, 326, 'right');
      }, fly);
    });
  } else if (local <= 2.23) {
    sheet(88, 368, 894, 561, '#071d3bf2');
    bn('বিক্রি ও খরচ', 137, 486, 57);
    bars(local, 134, 545, 793, 302, true);
  } else {
    const amount = ease(local, 2.23, .5);
    pose(540, 710, .4 + amount * .6, -.22 * (1 - amount), () => {
      dot(0, 0, 241, '#071d3bdd');
      latin('?', 0, 129, 397, gold, 'center');
    }, amount);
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

function distribution(time) {
  if (time < 1.09) return industry(time, 'dhaka', 'ঢাকার', 'বড় মোকাম থেকে', 'DHAKA', .55);
  if (time < 3.13) return routes(time - .74);
  if (time < 4.31) {
    const travel = time - 3.13;
    photo(images.motion ? 'motion' : 'yard', 0, -445, 1080, 1920, 1.02, .59 - travel * .31);
    rect(0, 806, 1080, 1114, gradient(0, 806, 0, 1460, '#08183000', navy));
    rise(travel, 'আড়ত থেকে', 74, 1333, 121, white);
    rise(travel - .09, 'শহরের পথে', 74, 1524, 154, gold);
    return;
  }
  if (time < 5.48) return industry(time - 4.31, 'mall', 'শহরের', 'পাইকারি বাজারে', 'DHAKA', .49);
  if (time < 6.54) return industry(time - 5.48, 'fashion', 'শহরের', 'পাইকারি বাজারে', 'WHOLESALE', .69);
  if (time < 7.62) return industry(time - 6.54, 'stock', 'প্রতিদিন', 'পণ্য সরবরাহ', 'PACKING', .5);
  if (time < 8.65) return industry(time - 7.62, 'port', 'পণ্য সরবরাহ', 'দেশজুড়ে', 'DISTRIBUTION', .55);
  industry(time - 8.65, 'aisle', 'আড়ত থেকে', 'দোকানে দোকানে', 'DELIVERY', .63);
}

function traders(time) {
  const rows = [[0, 'goods', 'কৃষিপণ্যের', 'আড়তদার', 'AGRICULTURE', .55],
    [1.14, 'goods', 'চাল ও শস্য', 'পাইকারি সরবরাহ', 'WHOLESALE', .51],
    [2.12, 'chicken', 'পোলট্রি', 'ডিলার', 'POULTRY', .49],
    [3.91, 'build', 'নির্মাণসামগ্রীর', 'ডিলার', 'CONSTRUCTION', .47],
    [5.49, 'showroom', 'পোশাকের', 'শোরুম', 'APPAREL', .48],
    [6.54, 'footwear', 'জুতার', 'ডিলার', 'FOOTWEAR', .6],
    [7.46, 'fabric', 'পাইকারি', 'ব্যবসায়ী', 'TEXTILES', .56]];
  const [start, ...args] = rows.findLast(([at]) => time >= at);
  industry(time - start, ...args);
}

function reveal(time) {
  slate(time);
  const open = smooth(time, 2.43, 1.06);
  for (let index = 0; index < 3; index++) {
    const left = 63 + index * 322;
    const flip = smooth(time, .75 + index * .28, .62);
    const top = 261 + 77 * Math.sin(index + time * 1.56) - 1100 * open;
    const name = (flip < .5 ? ['apparel', 'chicken', 'loafers'] : ['showroom', 'overhead', 'sneakers'])[index];
    const width = Math.max(2, 307 * Math.abs(Math.cos(Math.PI * flip)));
    clip(left + (307 - width) / 2, top, width, 739, 28, () => photo(name, left, top, 307, 739, 1.11, .48));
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
  const steps = [[0, 'leather', 'মাল কেনা', 'ক্রয় নিবন্ধন'], [.93, 'aisle', 'গুদামে জমা', 'মজুত আপডেট'],
    [1.98, 'menswear', 'দোকানভিত্তিক অর্ডার', 'রূপালী ফ্যাশন'], [3.41, 'store', 'ডেলিভারি', 'পণ্য পৌঁছেছে'],
    [4.32, 'payment', 'বাকি আদায়', 'টাকা জমা হয়েছে'], [5.38, 'audit', 'লাভ–ক্ষতির হিসাব', 'নিট লাভ  ৳১৮,৫০০']];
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
  const zoom = smooth(time, 1.21, .53) - smooth(time, 2.07, .63);
  pose(540 - 76 * zoom, 1074 + 413 * (1 - ease(time, 0, .62)) + 15 * zoom, .977 + .17 * zoom, -.09 + .09 * ease(time, 0, 1.5), () => {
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
  const detail = smooth(local, .57, .49) - smooth(local, 1.57, .5);
  const scale = 1.01 + .036 * Math.sin(local * 1.89) + .12 * detail;
  pose(540, 1116 + 399 * (1 - ease(time, 0, .66)) + 28 * detail, scale, -.11 + .15 * ease(time, 0, 2) - phase * .07, () => {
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
      bn('রূপালী ফ্যাশন  •  ৳১০,৫০০', 187, 143, 38, steel);
    }, arrived * (1 - smooth(local, 3.28, .56)));
  }
}

function services(time) {
  if (time < 1.05) return industry(time, 'meeting', 'আপনার ব্যবসা', 'আপনার নিয়মে', 'DEVKAJ', .54);
  if (time < 2.16) return industry(time - 1.05, 'store', 'আপনার জন্য', 'আলাদা সমাধান', 'DEVKAJ', .57);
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
  const [start, scene] = [[0, 'dhaka'], [.9, 'overhead'], [1.86, 'fashion'], [2.99, 'leather'], [4, 'yard']].findLast(([at]) => at <= time);
  cinema(scene, time - start, .57);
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
  if (time < 2.31) {
    cinema(time < 1.22 ? 'apparel' : 'menswear', time % 1.22);
    rect(0, 0, 1080, 1920, '#0818309e');
  }
  layer(() => slate(time, '#0e4396'), smooth(time, 1.78, .53));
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
  const reveal = smooth(time, 2.4, .7);
  pose(0, 330 * (1 - reveal), 1, 0, () => {
    for (let index = -1; index <= 5; index++) {
      const size = 301 + (index % 3) * 33;
      parcel(size, -210 + index * 313 + time * 29, 1888 - size * .75 + 19 * Math.sin(time + index), index % 2);
    }
  });
}

const timeline = [[0, opening], [2.82, questions], [12.19, distribution], [22.09, traders],
  [30.6, reveal], [35.29, process], [41.98, oneSystem], [44.87, mobile], [52.78, services],
  [59.5, growth], [64.59, closeFilm]];

window.seek = async time => {
  const frame = Math.round(time * 30);
  images.motion = null;
  if (inserts.some(([first, stop]) => first <= frame && frame < stop)) {
    const image = new Image();
    image.src = `build/supply/footage/${String(frame).padStart(4, '0')}.jpg`;
    await image.decode();
    images.motion = image;
  }
  const [start, draw] = timeline.findLast(([at]) => at <= time);
  draw(time - start);
  const wipes = [2.82, 6.51, 8.4, 10.63, 12.19, 13.28, 15.32, 18.73, 22.09, 24.21, 26, 27.58,
    30.6, 35.29, 37.27, 38.7, 40.67, 41.98, 44.87, 52.78, 54.94, 57.69, 59.5, 64.59];
  for (const [index, cut] of wipes.entries()) {
    if (Math.abs(cut - time) > .14) continue;
    const ratio = smooth(time, cut - .14, .28);
    if (index % 3 === 0) {
      pose(-320 + ratio * 1910, -200, 1, .14, () => {
        rect(-110, 0, 146, 2300, gold);
        rect(36, 0, 41, 2300, white);
      });
    } else if (index % 3 === 1) {
      const amount = 1 - Math.abs(2 * ratio - 1);
      rect(0, 0, 1080, 963 * amount, navy);
      rect(0, 1920 - 963 * amount, 1080, 963 * amount, navy);
      rect(0, 963 * amount, 1080, 10, gold);
    } else {
      layer(() => rect(0, 0, 1080, 1920, '#ffebc5'), .36 * Math.sin(Math.PI * ratio));
    }
  }
};

window.ready = preload('supply', photos, ['Bengali', 'Narrow']).then(() => {
  return window.seek(Math.max(0, Number(new URLSearchParams(location.search).get('t')) || 0));
});
