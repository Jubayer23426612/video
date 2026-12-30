function explain(time) {
  stage(time, true);
  headline('অর্ডার করবেন যেভাবে', 356, ink, 95);
  const start = time < 30 ? 20.06 : 49.83;
  ['পণ্য বাছুন', 'অর্ডার দিন', 'ডেলিভারি নিন'].forEach((label, index) => {
    const reveal = rise(time, start + index * .21, .53);
    layer(540 + (1 - reveal) * 592, 574 + index * 270, 1, 0, () => {
      card(-361, -107, 722, 214, 54);
      circle(-251, 0, 69, blue);
      text(['১', '২', '৩'][index], -251, 25, 69, white);
      text(label, -132, 24, 64, ink, 650, 'left', 340);
      check(258, 0, 47 * reveal, '#009574');
    }, reveal);
  });
}

function shops(time) {
  stage(time, true);
  headline('যে ব্যবসাই হোক', 343, ink, 104);
  const entries = [[25, 'দোকান'], [26.12, 'শোরুম'], [26.84, 'অনলাইন শপ'], [27.73, 'রেস্টুরেন্ট'],
    [28.54, 'ফার্মেসি'], [29.35, 'হাসপাতাল'], [30.1, 'কোচিং']];
  const position = entries.slice(1).reduce((total, [start]) => total + ease(time, start - .15, .45), 0);
  entries.forEach(([, name], index) => {
    const offset = index - position;
    if (Math.abs(offset) > 1.7) return;
    const color = [blue, '#126a92', '#6538bf', '#cd301a', '#007761', '#136bc3', '#7937c9'][index];
    layer(540 + offset * 750, 883 + 80 * offset ** 2, 1 - .27 * Math.abs(offset), 0, () => {
      card(-352, -343, 704, 668, 36, white);
      box(-301, -104, 602, 382, 18, gradient(-240, -100, 318, 286, '#b4daef', '#d9f1ff', '#8eb5db'));
      path('M-301 116L-88-104H51L-301 252ZM93 278L301 46V109L143 278Z', '#fff7');
      box(-352, -377, 704, 146, 30, color);
      text(name, 0, -279, 76, white, 700);
      for (let strip = 0; strip < 9; strip++) {
        const left = -355 + strip * 79;
        path(`M${left} -240h79l${(strip - 3) * 9} 104h-88Z`, strip % 2 ? ivory : color);
        box(-391 + strip * 88, -145, 88, 73, [0, 0, 45, 45], strip % 2 ? ivory : color);
      }
      if (index < 3) layer(0, 98, .36, -.2, () => watch(time));
      else if (index === 3) layer(0, 103, .65, 0, () => burger(14));
      else if (index === 6) {
        path('M-211 54L0-21L211 54L0 130ZM-125 112L0 161L125 112V188Q0 248-125 188Z', color);
        line('M176 69V167', color, 9);
      } else {
        box(-42, -20, 84, 240, 10, color);
        box(-120, 58, 240, 84, 10, color);
      }
      box(-393, 298, 786, 53, 20, '#657493');
    });
  });
}

function brief(time) {
  office(time, true);
  headline('শুরুটা আপনার গল্পে', 349, ink, 94);
  const open = ease(time, 34.54, .63);
  layer(540, 2010 - 1120 * open, open, .32 * (1 - open), () => {
    card(-371, -410, 742, 820, 34);
    box(-311, -333, 245, 86, 23, blue);
    text('স্ক্রিপ্ট', -187, -272, 54, white);
    for (let index = 0; index < 6; index++) {
      const width = (579 - 95 * (index % 3)) * rise(time, 34.97 + index * .17, .47);
      box(-301, -151 + 80 * index, width, 27, 14, index === 0 ? blue : '#c5c9df');
    }
    cursor(172, -121 + 426 * ease(time, 35.08, 1.16));
  });
}

function timeline(time) {
  stage(time);
  headline('ভিডিও তৈরির ধাপ', 342, white, 105);
  card(104, 436, 872, 887, 53, '#111330');
  ctx.save();
  ctx.clip(box(140, 472, 800, 421, 26, blue));
  box(132, 469, 824, 433, 0, radial(510, 680, 520, '#ffdc64', '#ff5b19', '#e82905'));
  layer(327, 689, .58, sin(time * 2) * .26, () => can(time));
  layer(824, 803, .72, time * 1.8, orange);
  text('তাজা স্বাদ!', 683, 685, 95, ivory, 780, 'center', 402);
  ctx.restore();
  const tracks = [['অ্যানিমেশন', 36.47, '#8970ff'], ['ভয়েসওভার', 37.65, mint], ['মিউজিক', 38.49, '#ff9263'], ['সাবটাইটেল', 39.39, lemon]];
  tracks.forEach(([name, start, color], index) => {
    const top = 936 + index * 89;
    text(name, 152, top + 44, 40, white, 570, 'left');
    box(397, top, 529, 62, 12, '#2f3454');
    ctx.save();
    ctx.clip(box(397, top, 529 * rise(time, start, .67), 62, 12, color));
    for (let sample = 0; sample < 46; sample++) {
      const height = index === 1 || index === 2 ? 6 + 43 * sin(sample * 18 + index) ** 2 : 45;
      if (index === 1 || index === 2 || sample % 9 === 0) box(404 + 11.4 * sample, top + 31 - height / 2, 5, height, 3, '#11133080');
    }
    ctx.restore();
  });
  const head = 402 + 515 * progress(time, 36.6, 5.03);
  box(head, 914, 4, 364, 2, white);
  circle(head + 2, 916, 10, white);
}

function response(time) {
  stage(time, true);
  const stop = rise(time, 41.68, 1.6);
  headline(time < 43.83 ? 'স্ক্রল থামবে' : time < 44.65 ? 'বুঝবে' : 'মেসেজ করবে', 335, ink, 108);
  layer(540, 866 + (1 - stop) * 1010, 1, -.06 * stop, () => reel(time, 2, 525, 933));
  layer(540, -154 + (1 - stop) * 1010, 1, .06, () => reel(time, 0, 525, 933), 1 - stop);
  layer(639, 1096, rise(time, 44.52), .03, () => {
    card(-329, -98, 658, 196, 52, '#c7ffe5');
    text('ঘড়িটা নিতে চাই।', 0, 24, 66, ink, 660);
    check(258, 12, 31, '#008461');
  });
}

function identity(time) {
  stage(time);
  orbit(time);
  const open = rise(time, 46.1, .94);
  layer(540, 834, open, (1 - open) * -3, () => {
    card(-364, -171, 728, 342, 78);
    brand(0, 0, 664);
    sparkle(270, -93, 42, aqua, time * 3);
  });
}

function portfolio(time) {
  stage(time);
  headline('সব এক জায়গায়', 368, white, 112);
  for (let index = 0; index < 3; index++) {
    const offset = index - 1;
    layer(540 + offset * 321, 889 + offset ** 2 * 40 + sin(time * 3 + index) * 18, .83, offset * .17,
      () => reel(time, index, 395, 703));
  }
}

const whatsapp = new Image();
whatsapp.src = 'whatsapp.svg';
function contact(time) {
  const end = ease(time, 62.82, .82);
  stage(time, true);
  layer(540, 603 - 137 * end, .9 + .1 * end, 0, () => brand(0, 0, 767));
  layer(0, 0, 1, 0, () => {
    headline('আপনার ব্যবসার ভিডিও', 332, ink, 90);
    headline('বানাতে চান?', 443, blue, 113);
  }, 1 - end);
  layer(540, 850, 1, 0, () => {
    for (let index = 0; index < 3; index++) {
      const enter = rise(time, 63.36 + index * .41);
      layer((index - 1) * 292, -41, enter, 0, () => {
        circle(0, 0, 89, blue);
        if (!index) play(0, 0, .64, white);
        if (index === 1) line('M-20-35L-54 0L-20 35M20-35L54 0L20 35M11-48L-11 48', white, 10);
        if (index === 2) layer(0, 0, 1, time, () => {
          circle(0, 0, 41, null, white, 13);
          for (let tooth = 0; tooth < 8; tooth++) layer(0, 0, 1, tooth * tau / 8, () => box(-7, -57, 14, 20, 5, white));
        });
        text(['ভিডিও', 'সফটওয়্যার', 'অটোমেশন'][index], 0, 163, 48, ink, 650);
      });
    }
  }, end);
  layer(540, 870, 1, 0, () => {
    card(-365, -89, 730, 178, 49);
    text('আমার ব্যবসার ভিডিও বানাতে চাই।', -41, 19, 48, ink, 630, 'center', 561);
    check(291, 1, 43 * rise(time, 56.81), '#008063');
  }, 1 - end);
  const show = rise(time, 55.97, .88);
  layer(540, 1146 + 70 * (1 - show), show, 0, () => {
    const glow = 13 + 10 * sin(time * 4);
    box(-442 - glow, -95 - glow, 884 + 2 * glow, 190 + 2 * glow, 90, '#0bc77c42');
    card(-442, -95, 884, 190, 82, '#006748');
    ctx.drawImage(whatsapp, -389, -58, 116, 116);
    text('01836-804419', 79, 36, 103, white, 680);
    if (time > 58.9) box(-211, 58, 583 * ease(time, 58.91, 3.69), 6, 3, mint);
    text('WhatsApp-এ মেসেজ করুন', 0, 199, 56, ink, 670);
  });
}
