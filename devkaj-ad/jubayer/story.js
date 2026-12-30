function kicker(text, baseline, color = mint) {
  rect(78, baseline - 21, 32, 22, color, 3);
  label(text, 133, baseline, 30, color, 'Space', 500);
}

function opening(time) {
  const zoom = 1.19 - .19 * ease(time, 0, 1.98);
  rect(0, 0, 1080, 1920, '#080b10');
  photo('code', 0, 645 - time * 31, 1080, 1275, zoom, .28);
  rect(0, 610 - time * 31, 1080, 1360, gradient(0, 620 - time * 31, 0, 1870, '#080b10', '#080b1005', '#0318121a', '#080b10'));
  brand(65, 118, 247);
  label('SOFTWARE   /   WEB', 1002, 170, 27, mint, 'Space', 500, 'right');
  const reject = smooth(time, 1.83, .34);
  pose(0, -reject * 55, 1, 0, () => {
    title(time, -.42, 'ব্যবসা চলবে', 402, 126);
    title(time, -.32, 'সফটওয়্যারের', 563, 138);
    title(time, -.36, 'নিয়মে?', 777, 173, mint, 'SerifBN');
    line(72, 718, 72 + 510 * reject, 697, mint, 10 * reject);
    title(time, 1.84, 'না।', 777, 178, white, 'SerifBN', 637);
  });
  const cursor = 1100 + 310 * smooth(time, .2, 1.67);
  rect(0, cursor, 1080, 126, '#6bffd31a');
  rect(0, cursor, 9, 126, mint);
  label('01     /     BUSINESS LOGIC', 75, 1670, 26, '#dbfcef');
}

function workflow(time) {
  const camera = smooth(time, 2.5, 3.8);
  photo('stairs', 0, 0, 1080, 1920, 1.27 - .2 * camera, .5 + .28 * camera);
  rect(0, 0, 1080, 1920, gradient(0, 0, 0, 1920, '#0618122b', '#031610bd', '#06150ffb'));
  const entries = ['সাইট ভিজিট', 'ডিজাইন', 'অনুমোদন'];
  entries.forEach((name, index) => {
    const point = ease(time, 2.58 + index * .42, .57);
    const left = 84 + 185 * index, top = 329 + 211 * index;
    layer(() => {
      if (index < 2) {
        line(left + 155, top + 110, left + 155, top + 265, mint, 3);
        line(left + 155, top + 265, left + 185, top + 265, mint, 3);
      }
      pose(left + 120 * (1 - point), top, 1, 0, () => {
        rect(0, 0, 472, 115, index === 2 ? mint : '#06231deb', 16);
        const text = index === 2 ? dark : white;
        label(`0${index + 1}`, 34, 71, 33, text);
        line(108, 29, 108, 87, text, 1);
        label(name, 140, 76, 50, text, 'Hind');
      });
    }, point);
  });
  kicker('CUSTOM WORKFLOW', 1126);
  title(time, 2.56, 'সফটওয়্যার হবে', 1313, 111);
  title(time, 3.63, 'আপনার ব্যবসার', 1467, 117);
  title(time, 4.09, 'নিয়মে।', 1643, 147, mint, 'SerifBN');
}

function mobileApp(time) {
  const local = time - 6.03, ask = smooth(local, 2.29, .48);
  light(time * .55, 1120);
  pose(0, -152 * ask, 1, 0, () => {
    layer(() => kicker('PROJECT MANAGEMENT', 225), 1 - ask);
    title(local, 0, 'যে সফটওয়্যার', 373, 125);
    title(local, .25, 'আপনার দরকার', 519, 111, mint, 'SerifBN');
  });
  const entry = ease(local, -.05, .93);
  pose(543, 1171 + (1 - entry) * 610 - ask * 221, 1.09 + .1 * entry - ask * .15, .37 - .48 * entry + ask * .16, () => {
    pose(-210, -450, 1, 0, () => {
      approval(local);
      layer(() => {
        rect(0, 0, 420, 900, gradient(0, 0, 420, 200, '#fff0', '#fff3', '#fff0'), 59);
      }, .7 - .7 * entry);
    });
  });
  const touch = ease(local, 1, .74);
  layer(() => pointer(905 - 225 * touch, 1750 - 175 * touch, smooth(local, 1.59, .28)), touch * (1 - ease(local, 1.91, .4)));
  title(local, 2.4, 'এখনও তৈরি হয়নি?', 1616, 108);
}

function webDesign(time) {
  const local = time - 10.59, reveal = smooth(local, 1.65, 1.41);
  rect(0, 0, 1080, 1920, paper);
  for (let left = 30; left < 1080; left += 51) {
    for (let top = 25; top < 1920; top += 51) rect(left, top, 2.5, 2.5, '#273a3040');
  }
  kicker('WIREFRAME   /   WEB DESIGN', 215, '#1d5c49');
  title(local, 0, 'ওয়েবসাইটের', 408, 134, dark);
  title(local, .2, 'আইডিয়া আছে?', 580, 122, '#155541', 'SerifBN');
  const fly = ease(local, -.08, .81);
  pose(540, 1110 + 212 * (1 - fly), .903 + .034 * reveal, -.11 * (1 - fly), () => {
    layer(() => {
      ctx.shadowColor = '#09231947';
      ctx.shadowOffsetY = 44;
      ctx.shadowBlur = 70;
      rect(-500, -380, 1000, 760, white, 23);
    });
    pose(-500, -380, 1, 0, () => portfolio(time, reveal));
    if (reveal < 1) {
      rect(-500, -380, 1000, 760, null, 23);
      stroke('#1b8765', 3);
      for (const left of [-500, 500]) for (const top of [-380, 380]) {
        rect(left - 9, top - 9, 18, 18, white);
        stroke('#1b8765', 3);
      }
    }
  });
  const travel = smooth(local, .38, 1.32);
  layer(() => pointer(492 - 396 * travel + reveal * 816, 1480 - travel * 290, smooth(local, 1.51, .31)), 1 - ease(local, 2.94, .39));
  const show = ease(local, 3.05, .74);
  pose(1240 - 571 * show, 856 - 24 * show, .81, .13 - .07 * show, () => mobileSite(local));
  label(reveal < .5 ? '01   /   Layout' : '02   /   Responsive design', 74, 1632, 34, dark);
}

function discovery(time) {
  const local = time - 15.39;
  const scene = local < .75 ? 'office' : local < 1.62 ? 'work' : 'brief';
  photo(scene, 0, 0, 1080, 1920, 1.17 - local * .039, scene === 'work' ? .39 : .61 - local * .04);
  rect(0, 0, 1080, 1920, gradient(0, 0, 0, 1920, '#07130d5c', '#07130d06', '#07130dd9', dark));
  brand(67, 121, 230);
  if (local < 1.62) {
    title(local, 0, 'ব্যবসা যেমনই হোক', 1440, 110);
  } else {
    kicker('DISCOVERY', 1160);
    title(local, 1.59, 'আগে বুঝি', 1355, 147);
    title(local, 1.8, 'আপনার কাজ।', 1549, 139, mint, 'SerifBN');
  }
}

function development(time) {
  const local = time - 19.4, show = ease(local, .35, .75);
  light(time * .51, 814);
  brand(65, 148, 325);
  const snippet = ['const project = {', '  name: "Gulshan Residence",', '  stages: ["Survey", "Design",', '           "Approval", "Install"]', '};', 'renderTimeline(project);'];
  pose(54, 426 + 340 * show, 1, 0, () => {
    snippet.forEach((value, index) => label(value.slice(0, Math.floor(Math.max(0, local * 300 - index * 24))), 20,
      82 * index, 48, index % 2 ? mint : paper, 'monospace', 400, 'left', 930));
  }, 1 - show);
  pose(540, 808 + 790 * (1 - show), .99 - .057 * show, .13 * (1 - show) - .03, () => {
    pose(-500, -380, 1, 0, () => schedule(local - .62));
  });
  title(local, .86, 'কাস্টম', 1420, 147);
  title(local, 1.05, 'সফটওয়্যার', 1605, 153, mint, 'SerifBN');
}

function responsive(time) {
  const local = time - 21.85;
  photo('studio', 0, 0, 1080, 1920, 1.13 - .05 * local);
  rect(0, 0, 1080, 1920, gradient(0, 0, 0, 1920, '#041110f0', '#03120fb3', '#03120f45'));
  title(local, 0, 'প্রফেশনাল', 333, 128);
  title(local, .11, 'ওয়েবসাইট', 522, 147, mint, 'SerifBN');
  pose(47 - 17 * local, 703 + 401 * (1 - ease(local, 0, .57)), 1.04, -.053, () => portfolio(time, 1, 1));
  pose(1200 - 586 * ease(local, .24, .69), 739 + 29 * local, .94, .067, () => mobileSite(time));
}

function customize(time) {
  const local = time - 23.88, book = smooth(local, 1.29, .62);
  rect(0, 0, 1080, 1920, paper);
  kicker('DESIGN   /   FEATURES', 225, '#185340');
  title(local, 0, 'ডিজাইন থেকে', 403, 116, dark);
  title(local, .2, 'ফিচার', 572, 143, '#16513f', 'SerifBN');
  pose(43 - book * 1100, 744, .99, 0, () => portfolio(time, 1, local > .87));
  pose(514 + book * 475, 1064 - 115 * book, 1, 0, () => {
    rect(0, 0, 413, 316, dark, 25);
    label('Brand palette', 34, 70, 38);
    ['#eeeae1', '#a28568', '#1f624b', '#a1ffcf'].forEach((color, index) => {
      rect(35 + index * 89, 116, 74, 74, color, 37);
      if (index === (local > .87 ? 2 : 0)) {
        rect(30 + index * 89, 111, 84, 84, null, 42);
        stroke(white, 2);
      }
    });
    label(local > .87 ? 'Forest green' : 'Warm ivory', 34, 264, 30, mint);
  }, 1 - book);
  layer(() => pointer(946 - 180 * ease(local, .17, .72), 1365 - 139 * ease(local, .17, .72), smooth(local, .77, .27)), 1 - book);
  pose(1145 - 1072 * book, 670, 1.09, 0, () => mobileSite(time, smooth(local, 1.72, .47)));
  layer(() => {
    label('অনলাইন', 606, 1057, 87, dark, 'Hind');
    label('বুকিং', 606, 1170, 99, '#145442', 'SerifBN');
    line(605, 1238, 963, 1238, '#739385', 3);
    label('তারিখ ও সময়', 606, 1327, 51, dark, 'Hind');
    label('বেছে নিন', 606, 1394, 51, dark, 'Hind');
  }, book);
  const step = smooth(local, 2.87, .25), finish = smooth(local, 3.21, .3);
  layer(() => pointer(352 - step * 98 + finish * 70, 1159 + step * 185 + finish * 159, smooth(local, 3.37, .28)),
    ease(local, 2.38, .22) * (1 - ease(local, 3.62, .27)));
}

function contact(time) {
  const local = time - 28.28, end = smooth(local, 1.64, .92);
  light(time * .64, 1260);
  layer(() => {
    photo('facade', 0, 0, 1080, 1920, 1.24 - .076 * Math.min(local, 2.6));
    rect(0, 0, 1080, 1920, '#031a13bc');
  }, 1 - end);
  const width = 370 + 244 * end;
  brand(75 + 156 * end, 228 + 237 * end, width);
  pose(0, 191 * end, 1, 0, () => {
    title(local, 0, 'আপনার আইডিয়া', 654, 112);
    title(local, .25, 'নিয়ে কথা বলুন।', 823, 121, mint, 'SerifBN');
  });
  const show = ease(local, 2.58, .52);
  layer(() => {
    line(78, 1184, 78 + show * 925, 1184, '#9bdfc3', 2);
    label('devkaj.com', 76, 1375, 143, white, 'Space', 600, 'left', 773);
    pose(875 + 22 * show, 1344 - 22 * show, 1, 0, () => {
      line(0, 0, 94, -94, mint, 12);
      line(3, -94, 100, -94, mint, 12);
      line(94, -94, 94, 0, mint, 12);
    });
    line(78, 1456, 78 + show * 925, 1456, '#9bdfc3', 2);
  }, show);
}

const cuts = [[0, opening], [2.56, workflow], [6.03, mobileApp], [10.59, webDesign],
  [15.39, discovery], [19.4, development], [21.85, responsive], [23.88, customize], [28.28, contact]];

window.seek = time => {
  const shot = cuts.findLastIndex(([start]) => start <= time);
  cuts[shot][1](time);
  for (const [start] of cuts.slice(1)) {
    const distance = time - start;
    if (Math.abs(distance) > .22 || start === 15.39 || start === 19.4) continue;
    const edge = (1 + distance / .22) * 1350;
    pose(edge, -160, 1, .092, () => {
      rect(-1360, 0, 1320, 2280, start === 10.59 || start === 23.88 ? dark : mint);
    });
  }
};

window.ready = preload('jubayer', ['code', 'office', 'brief', 'work', 'lounge', 'stairs', 'loft', 'studio', 'facade'],
  ['Space', 'SerifBN', 'Hind']).then(() => window.seek(Math.max(0, Number(new URLSearchParams(location.search).get('t')) || 0)));
