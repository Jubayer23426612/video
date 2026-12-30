const phoneNumber = '01836-804419';

function backdrop(time, dark = false) {
  box(0, 0, 1080, 1920, 0, dark ? gradient(0, 0, 1080, 1920, '#111633', '#302399', '#131533') :
    gradient(0, 0, 940, 1800, '#d6eaff', '#fafbff', '#d9d9ff'));
  const color = dark ? '#aabaff21' : '#4a36f51a';
  layer(540, 870, 1, time * .084, () => {
    for (let index = 0; index < 8; index++) {
      const radius = 355 + index * 74;
      circle(0, 0, radius, null, color, 2);
      const angle = index * 2.34 + Math.sin(time * .9 + index) * .22;
      const top = radius * Math.sin(angle + time * .084) + 870;
      if (top > 425 && top < 1320) circle(radius * Math.cos(angle), radius * Math.sin(angle), 8 + index, index % 2 ? aqua : dark ? mint : blue);
    }
  });
}

function title(value, reveal, color = ink, baseline = 352) {
  layer(540, baseline + 68 * (1 - reveal), 1, 0, () => text(value, 0, 0, 89, color, 730, 'center', 910), reveal);
}

function ledger(time) {
  const enter = ease(time, 1.58, .87);
  const excel = ease(time, 3.46, .83);
  const exit = ease(time, 5.11, .82);
  layer(540, 2430 - 1570 * enter - 1430 * exit, .82 + enter * .18, -.11 - .23 * (1 - enter) + .15 * excel, () => {
    card(-375, -411, 750, 822, 32, '#ae553a');
    box(-356, -392, 712, 784, 20, '#fffcf1');
    line('M-246-390V390', '#e79888', 3);
    for (let index = 0; index < 9; index++) {
      const top = index * 75 - 265;
      line(`M-346 ${top}h692`, '#b3c8e0', 2);
      box(-391, top - 23, 69, 16, 8, ink);
    }
    text('হিসাব খাতা', 0, -296, 61);
    ['বিক্রি', 'কালেকশন', 'বাকি', 'স্টক'].forEach((label, index) => {
      const top = index * 75 - 205;
      text(label, -213, top, 46, ink, 500, 'left');
      text(['৪,৮২,০০০', '৩,৫৪,০০০', '?', '?'][index], 271, top, 47, blue, 600, 'right');
    });
    layer(785 * (1 - excel), 122, 1, .08, () => {
      card(-402, -219, 804, 438, 30);
      box(-402, -219, 804, 100, [30, 30, 0, 0], '#117854');
      text('Excel', -351, -149, 51, white, 650, 'left');
      for (let row = 0; row < 4; row++) line(`M-402 ${row * 82 - 38}h804`, '#c5d2d9');
      for (let column = 0; column < 3; column++) line(`M${column * 201 - 201} -119v338`, '#c5d2d9');
      ['শাখা', 'বিক্রি', 'বাকি', 'স্টক', 'ঢাকা', '২,৬০,০০০', '?', '১,৮০০', 'চট্টগ্রাম', '২,২২,০০০', '?', '৮৪০'].forEach((value, index) =>
        text(value, -302 + index % 4 * 201, -60 + Math.floor(index / 4) * 82, 38, Math.floor(index / 4) ? ink : '#117854'));
      box(0, -38, 201, 165, 0, null, '#117854', 6);
    }, excel);
  });
}

function problem(time) {
  office(time);
  const enter = ease(time, 1.43, .89);
  layer(0, 0, 1, 0, () => backdrop(time), enter);
  title('ব্যবসা বড় হয়েছে।', 1 - enter, ink, 376 - 38 * rise(time, 0, 1.2));
  title('হিসাবটা এখনো খাতায়?', enter * (1 - ease(time, 5, .5)));
  ledger(time);
  const phone = ease(time, 10.32, .86);
  const end = ease(time, 12.89, .8);
  title('আজকের হিসাব', rise(time, 5.36) * (1 - phone));
  title('আবারও ফোন?', phone * (1 - end));
  const calls = [['shop', 'ডিলারের বাকি', 'বিক্রয় বিভাগ', 5.62], ['stock', 'গুদামের স্টক', 'গুদাম ব্যবস্থাপক', 6.93], ['wallet', 'আজকের কালেকশন', 'হিসাব বিভাগ', 8.8]];
  calls.forEach(([symbol, prompt, contact, start], index) => {
    const reveal = rise(time, start, .78);
    const change = ease(time, 10.43 + index * .23, .58);
    const ring = progress(time, 10.83 + index * .55, .76);
    layer(540 + (index % 2 ? -1 : 1) * 820 * (1 - reveal), 580 + index * 283 - 690 * end, 1, 0, () => {
      card(-402, -103, 804, 206, 49);
      box(-362, -61, 122, 122, 38, '#e6eaff');
      icon(symbol, -301, 0, 1.56, blue);
      layer(-194, 18 - 45 * change, 1, 0, () => text(prompt, 0, 0, 54, ink, 650, 'left', 417), 1 - change);
      layer(-194, 18 + 45 * (1 - change), 1, 0, () => text(contact, 0, 0, 54, ink, 650, 'left'), change);
      layer(307, 33, 1 - change, 0, () => text('?', 0, 0, 94, '#db5336'));
      if (change) {
        layer(307, 0, change, Math.sin(ring * tau * 3) * .18, () => {
          circle(0, 0, 62, mint);
          icon('call', 0, 0, 1.29, ink);
          circle(0, 0, 62 + 45 * ring, null, `rgba(17,178,140,${1 - ring})`, 5);
        });
      }
    }, reveal * (1 - end));
  });
  layer(0, 0, 1, 0, () => {
    office(time);
    title('পুরো হিসাব কোথায়?', rise(time, 13.53));
    for (let index = 0; index < 3; index++) {
      const reveal = rise(time, 14.37 + index * .46);
      const left = [174, 803, 860][index];
      const top = [629, 537, 815][index] + 12 * Math.cos(time * 3 + index);
      layer(left, top, reveal, index ? .13 : -.17, () => {
        card(-80, -80, 160, 160, 53);
        text('?', 0, 46, 128, blue, 720);
      });
    }
  }, end);
}

function solution(time) {
  backdrop(time, true);
  const unfold = ease(time, 18.73, .87);
  layer(540, 856 - 630 * unfold, (1 - .66 * unfold) * (.85 + .15 * rise(time, 17.34, 1.2)), 0, () => {
    card(-425, -158, 850, 316, 108);
    brand(0, 0, 734);
  });
  title('আপনার নিয়মে অটোমেশন', rise(time, 19.18), white, 414);
  workflow(time);
}

function product(time) {
  backdrop(time);
  title('এক নজরে ব্যবসা', rise(time, 22.8));
  const enter = rise(time, 22.86, .97);
  layer(540, 887 + 249 * (1 - enter), .86 + enter * .14 + .025 * ease(time, 24, 4), -.075 * (1 - enter), () => dashboard(time));
}

function connected(time) {
  backdrop(time, true);
  const morph = ease(time, 31.49, .5);
  title('সব এক সিস্টেমে', 1 - morph, white);
  title('মোবাইল ও কম্পিউটারে', morph, white);
  network(time);
  devices(time);
}

function contact(time, final) {
  const reveal = rise(time, final ? 51.32 : 36.29, .76);
  const top = final ? 1164 : 1083;
  layer(540, top + 128 * (1 - reveal), .94 + .06 * reveal, 0, () => {
    const pulse = Math.sin((time - 38) * 3) * 6;
    box(-458 - pulse, -114 - pulse, 916 + pulse * 2, 228 + pulse * 2, 87, '#2bd79c38');
    card(-439, -96, 878, 192, 70, '#00694d');
    ctx.drawImage(whatsapp, -390, -56, 112, 112);
    text(phoneNumber, 72, 37, 103, white, 680);
  }, reveal);
  layer(540, top + 208, 1, 0, () => text('WhatsApp-এ মেসেজ করুন', 0, 0, 57, ink, 620), reveal);
}

function conversation(time) {
  backdrop(time);
  title('আপনারও এমন সিস্টেম চাই?', rise(time, 34.08));
  layer(540, 668, 1, 0, () => {
    card(-417, -202, 834, 403, 50);
    brand(-224, -114, 284);
    circle(258, -111, 10, '#00896b');
    text('অনলাইন', 294, -99, 32, muted, 500, 'left', 98);
    line('M-416-40H416', '#e3e4f5', 2);
    const sent = rise(time, 36.55, .48);
    circle(-312, 76, 66, '#d3e7fc');
    layer(-316, 81, .27, 0, () => portrait(time, true));
    box(-222, 12, 594, 128, 40, '#d0fae5');
    text('আমার ব্যবসার জন্য সফটওয়্যার চাই।', -190, 91, 42, ink, 540, 'left', 451);
    check(299, 89, sent * 29, '#098be2');
    check(314, 89, sent * 29, '#098be2');
  });
  contact(time, false);
  if (time > 38.8) {
    const pulse = ease(time, 38.81, 1.47) + ease(time, 40.28, 1.71);
    box(303, 1142, pulse * 298, 5, 3, mint);
  }
}

function fit(time) {
  const aligned = ease(time, 45, .87);
  backdrop(time);
  title('রেডিমেড সফটওয়্যার?', 1 - aligned);
  title('ব্যবসার মাপেই সফটওয়্যার', aligned);
  layer(540, 846, .94, 0, () => {
    card(-410, -403, 820, 806, 63);
    brand(0, -290, 320);
    for (let index = 0; index < 3; index++) {
      const offset = (1 - ease(time, 44.94 + index * .22, .86)) * (index % 2 ? -1 : 1);
      const top = -102 + index * 183;
      box(-351, top - 77, 702, 154, 33, '#eaedfc');
      layer(offset * 167, top, 1, offset * .084, () => {
        box(-351, -77, 702, 154, 33, blue);
        icon(['shop', 'wallet', 'stock'][index], -273, 0, 1.33, white);
        text(['বিক্রি', 'হিসাব', 'স্টক'][index], -198, 18, 55, white, 610, 'left');
        circle(265, 0, 37, Math.abs(offset) > .3 ? coral : mint);
        if (Math.abs(offset) > .3) line('M250-15L280 15M280-15L250 15', ink, 6);
        else check(265, 0, 35);
      });
    }
  });
}

function endCard(time) {
  backdrop(time);
  const enter = rise(time, 47.44, .83);
  layer(540, 528 + 157 * (1 - enter), .84 + enter * .16, 0, () => brand(0, 0, 764));
  [['code', 'কাস্টম সফটওয়্যার', 48.73], ['web', 'ওয়েবসাইট', 49.62], ['flow', 'অটোমেশন', 50.46]].forEach(([symbol, label, at], index) => {
    const reveal = rise(time, at, .57);
    layer(240 + index * 300, 832 + 83 * (1 - reveal), reveal, 0, () => {
      circle(0, -15, 85, blue);
      icon(symbol, 0, -15, 1.96, white);
      text(label, 0, 131, 42, ink, 620, 'center', 281);
    });
  });
  contact(time, true);
}
