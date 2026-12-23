function stage(time, light = false) {
  const center = 543 + 286 * sin(time * 1.46);
  const fill = light ? radial(center, 650, 1320, white, '#ecedff', '#b1ccff') :
    radial(center, 700, 1060, '#6449ff', '#282075', night, '#06091b');
  box(0, 0, 1080, 1920, 0, fill);
  for (let index = 0; index < 16; index++) {
    const top = 1070 + index * 41 + sin(time + index * .09) * 147;
    line(`M-20 ${top}Q420 ${top - 722} 1102 ${top + 12}`, light ? '#4936ec11' : '#c9beff1c', 2);
  }
  for (let index = 0; index < 13; index++) {
    const angle = index * 2.4 + time * .19;
    sparkle(540 + cos(angle) * 525, 890 + sin(angle) * 590, 11 + 9 * sin(time * 3 + index), light ? '#6756ff99' : '#eeefffcc', angle);
  }
}

function headline(title, top = 370, color = white, size = 114) {
  text(title, 540, top, size, color, 770, 'center', 901);
}

function play(left, top, size, color = lemon) {
  layer(left, top, size, 0, () => {
    circle(0, 0, 84, color);
    path('M-19-35Q-25-38-25-29V29Q-25 38-19 35L36 5Q44 0 36-5Z', ink);
  });
}

function cursor(left, top, angle = 0) {
  layer(left, top, 1, angle, () => path('M0 0L23 114L50 82L78 130L104 114L74 68L119 61Z', night, white, 7));
}

function orbit(time) {
  for (let index = 0; index < 4; index++) {
    const angle = time * .84 + index * 1.52;
    const radius = 401 + 35 * cos(time + index);
    layer(540, 863, 1, angle, () => {
      const arc = new Path2D();
      arc.arc(0, 0, radius, 0, 1.25);
      paint(arc, null, [mint, '#bda3ff', lemon, aqua][index], 5 + index);
      circle(radius, 0, 13, white);
    });
  }
}

function burst(time, center, edge) {
  box(0, 0, 1080, 1920, 0, radial(540, 818, 1100, ivory, center, edge));
  for (let index = 0; index < 24; index++) {
    layer(540, 850, 1, time * .21 + index * tau / 24, () => {
      path('M0 0L-58-1270H63Z', '#fff8c72e');
      const radius = 350 + ((time * 496 + index * 157) % 668);
      box(-5, -radius, 10, 57, 5, '#ffffff88');
    });
  }
  for (let index = 0; index < 18; index++) {
    const angle = index * 2.4 + time * .55;
    layer(540 + 489 * cos(angle), 873 + 469 * sin(angle), 1, angle + time * 2.4, () => {
      if (index % 3 === 0) sparkle(0, 0, 36, white);
      else box(-8, -19, 16, 38, 4, index % 2 ? '#ff3775' : blue);
    });
  }
}

function lineup(time) {
  burst(time, '#ffd93e', '#ff7238');
  headline('পণ্য ভালো!', 370, ink, 158);
  const items = [
    [219, 610, .63, -.27, headphones], [528, 565, .42, -.13, () => burger(27)],
    [856, 642, .66, .34, () => can(time)], [224, 1193, .67, -.23, camera],
    [839, 1181, .41, .41, () => watch(time)], [522, 889, 1.05, -.17, sneaker],
  ];
  const exit = ease(time, 1.65, .46);
  items.forEach(([left, top, size, tilt, render], index) => {
    const beat = sin(Math.PI * progress(time, [0, .22, .43, .82, 1.14, .76][index], .56));
    const drift = time * 4 + index * 2;
    const zoom = 1 + .045 * sin(drift) + .135 * beat;
    layer(left + 15 * sin(drift) + (left - 540) * 2 * exit, top + 24 * cos(drift) - exit * 1220,
      size * zoom, tilt + .13 * sin(drift) + exit * .6, render);
  });
  sparkle(484, 1153, 55 + 18 * sin(time * 7), white, time * 1.6);
}

function feed(time) {
  burst(time, '#6bead9', '#0aabda');
  const slides = ease(time, 2.53, .52) + ease(time, 3.37, .56);
  const missed = rise(time, 3.96, .51);
  headline(time < 3.72 ? 'পোস্ট দিলেন…' : 'কেউ দেখছে না?', 358, ink, 124);
  const posts = [[camera, '#ffcbdc'], [headphones, '#c4f9ed'], [sneaker, '#e5deff']];
  posts.forEach(([render, color], index) => {
    const offset = index - slides;
    if (Math.abs(offset) > 1.31) return;
    layer(540 + 852 * offset, 860 + 105 * offset ** 2, 1 - .29 * Math.abs(offset), .14 * offset, () => {
      card(-371, -413, 742, 826, 58);
      circle(-279, -322, 48, '#1877ed');
      text('f', -277, -282, 101, white, 780);
      text('নতুন কালেকশন', -199, -301, 50, ink, 670, 'left');
      for (let dot = 0; dot < 3; dot++) circle(238 + dot * 26, -322, 7, muted);
      box(-338, -229, 676, 458, 30, color);
      layer(0, 5, (index === 1 ? .76 : .93) + .04 * sin(time * 5), -.18 + .1 * sin(time * 4), render);
      line('M-291 318Q-251 268-211 318Q-251 368-291 318Z', muted, 5);
      circle(-251, 318, 12, muted);
      text('০ ভিউ', -113, 337, 52, muted);
      box(61, 267, 248, 102, 26, '#e9ebff');
      text('পোস্ট', 185, 340, 54, blue, 660);
    });
  });
  layer(675, 1135, 1, 0, () => cursor(0, 0, -.17), 1 - ease(time, 2.43, .37));
  layer(697, 1036 - 26 * sin(time * 5), missed, -.11, () => {
    card(-222, -79, 444, 158, 50, '#e52848');
    text('০ মেসেজ', 0, 25, 77, white, 720);
  });
}

function spotlight(time) {
  const shots = [
    [5.2, '#ffb0cf', '#ff4189', 1.35, camera], [6.14, '#8af7e6', '#02b3c0', 1.57, headphones],
    [7.02, '#ffe948', '#ff6921', 1.39, sneaker], [8.02, '#ffc3fa', '#9674ff', 1.26, () => burger(50 + 46 * cos(time * 7))],
  ];
  const [start, center, edge, scale, draw] = shots.findLast(([at]) => at <= time);
  burst(time, center, edge);
  const age = time - start;
  const pop = rise(age, 0, .51);
  headline(time < 7.02 ? 'সমস্যা পণ্যে নয়।' : 'উপস্থাপনায়।', 374, ink, 123);
  oval(540, 1305, 252 + 52 * sin(age * 5), 36, '#4a143928');
  layer(540 + (1 - pop) * 360, 857 - 44 * sin(age * 5), scale * (1.18 - .22 * pop + .09 * age),
    -.31 + .43 * age + .38 * (1 - pop), draw);
  sparkle(195, 572, 58, white, time * 2.5);
  sparkle(885, 1147, 69, lemon, -time * 2.5);
}

function hook(time) {
  if (time < 1.8) lineup(time);
  else if (time < 5.2) feed(time);
  else spotlight(time);
}

function citrus(time) {
  box(0, 0, 1080, 1920, 0, radial(540 + sin(time) * 170, 786, 1090, '#ffe785', '#ff9d23', '#f64a14', '#c41a0e'));
  for (let index = 0; index < 18; index++) {
    layer(540, 860, 1, time * .18 + index * tau / 18, () => path('M0 0L-92-1220H96Z', '#ffefa01c'));
  }
  for (let index = 0; index < 44; index++) {
    const left = 540 + 535 * sin(index * 87 + time * .22);
    const top = 1750 - (index * 523 + time * 144) % 1750;
    const radius = 5 + index % 19;
    circle(left, top, radius, '#fff3ba20', '#fff6bf8c', 2);
    circle(left - radius * .34, top - radius * .46, radius * .18, ivory);
  }
  headline('এক চুমুকে', 323, '#871a0a', 89);
  headline('তাজা স্বাদ!', 465, ivory, 153);
  oval(540, 1321, 310, 41, '#9e210842');
  for (let index = 0; index < 3; index++) {
    const angle = index * 2.09 + time * .8;
    layer(540 + 380 * cos(angle), 897 + 279 * sin(angle), 1.08 + .26 * sin(angle), angle * 2, orange);
  }
  layer(540, 894 + 25 * sin(time * 3), 1.24 + .065 * sin(time * 3), -.24 + .19 * sin(time * 2.4), () => can(time));
  sparkle(788, 616, 53, white, time);
  sparkle(274, 1112, 42, white, time * 1.5);
}

function grill(time, offer = false) {
  box(0, 0, 1080, 1920, 0, radial(540, 810, 1098, '#ffb93d', '#e63617', '#8f1015', '#3f0911'));
  for (let index = 0; index < 46; index++) {
    const left = 535 + 520 * sin(76 * index + time * .1);
    const top = (time * 152 + index * 81) % 1920;
    layer(left, top, .8 + .3 * sin(index), index + time, () => oval(0, 0, 13, 5, '#ffdb8788'));
  }
  headline(offer ? 'আজকের অফার' : 'চিজ বার্গার', 405, ivory, 132);
  const spread = 73 + 68 * sin(time * 4.6);
  oval(540, 1317, 332, 47, '#56151663');
  layer(540, 882, 1.23, -.065 + .04 * sin(time * 3), () => burger(spread));
  if (offer) layer(800, 1128, .97 + .055 * sin(time * 7), .14, () => {
    for (let index = 0; index < 16; index++) layer(0, 0, 1, index * tau / 16, () => circle(0, -113, 41, lemon));
    circle(0, 0, 120, lemon);
    text('২০%', 0, 8, 95, ink, 770);
    text('ছাড়', 0, 75, 65, ink, 700);
  });
}

function reel(time, product, width, height) {
  ctx.save();
  ctx.clip(card(-width / 2, -height / 2, width, height, 57, night));
  layer(0, 0, width / 1080, 0, () => {
    ctx.translate(-540, -960);
    if (product === 0) citrus(time);
    if (product === 1) grill(time, true);
    if (product === 2) {
      stage(time);
      headline('A E R O', 440, white, 118);
      orbit(time);
      layer(540, 900, .94, -.32 + .2 * sin(time), () => watch(time));
    }
    box(80, 1568, 920, 14, 7, '#fff5');
    box(80, 1568, 920 * ((time * .32) % 1), 14, 7, white);
    play(147, 1441, .69, white);
  });
  ctx.restore();
  box(-width / 2, -height / 2, width, height, 57, null, white, 7);
}

function carousel(time, start) {
  stage(time);
  headline('রিলস ভিডিও', 348, white, 106);
  const slide = ease(time, start + .49, .72) + ease(time, start + 1.66, .72);
  for (let index = -1; index < 4; index++) {
    const offset = index - slide;
    layer(540 + 530 * offset, 877 + 72 * Math.abs(offset), 1 - .18 * Math.abs(offset), .13 * offset, () => reel(time, (index + 3) % 3, 521, 926));
  }
}

function reading(time) {
  stage(time, true);
  const change = ease(time, 10.46, .68);
  headline(change > .45 ? 'ভিডিও দেখে সিদ্ধান্ত' : 'এত লেখা পড়বে কে?', 352, ink, 95);
  layer(540, 855 - 510 * change, 1 - change, -.1 * change, () => {
    card(-373, -391, 746, 782, 43);
    for (let index = 0; index < 11; index++) {
      box(-293, -303 + index * 59, 536 + 52 * sin(index * 15), 23, 12, '#d7dbed');
    }
    play(0, 0, 1.35);
    cursor(20 + 190 * (1 - rise(time, 9.65)), 33 + 253 * (1 - rise(time, 9.65)));
  });
  layer(540, 869, change, .08 * change, () => reel(time, 0, 518, 921));
  layer(769, 1140, rise(time, 11.57), -.06, () => {
    card(-180, -65, 360, 130, 44, blue);
    text('অর্ডার করব', 0, 21, 55, white, 650);
  });
}

function motion(time) {
  stage(time);
  const reveal = ease(time, 14.42, .68);
  headline(reveal < .5 ? 'আপনার ব্যবসার জন্য' : 'মোশন গ্রাফিক্স', 371, white, 101);
  for (let index = 0; index < 15; index++) {
    const angle = index * tau / 15 + time * .84;
    const radius = 374 + 40 * sin(index * .7 + time * 4);
    layer(540 + radius * cos(angle), 857 + radius * sin(angle), .86 + .23 * sin(angle), angle * 2, () => {
      const color = [lemon, mint, coral, white, '#ac88ff'][index % 5];
      if (index % 3 === 0) circle(0, 0, 43, null, color, 21);
      if (index % 3 === 1) box(-45, -45, 90, 90, 23, color);
      if (index % 3 === 2) sparkle(0, 0, 77, color);
    });
  }
  layer(540, 857, 1 - .3 * reveal, -.1 * reveal, () => {
    card(-292, -125, 584, 250, 75);
    brand(0, 0, 507);
  }, 1 - reveal);
  layer(540, 855, reveal, (1 - reveal) * -2, () => {
    for (let index = 5; index >= 0; index--) {
      layer(-index * 10, index * 16, 2.35, sin(time * 3 - index * .18) * .21, () => {
        path('M-61-91Q-80-102-80-77V77Q-80 102-61 91L87 13Q109 0 87-13Z', [lemon, mint, aqua, blue, '#7446f4', '#a883f5'][index]);
      });
    }
  });
}
