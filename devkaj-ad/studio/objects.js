const lemon = '#e2ff69', tangerine = '#ff5525', night = '#090b25', ivory = '#fff8e7';
const sin = Math.sin, cos = Math.cos;

function radial(left, top, radius, ...colors) {
  const fill = ctx.createRadialGradient(left, top, 0, left, top, radius);
  colors.forEach((color, index) => fill.addColorStop(index / (colors.length - 1), color));
  return fill;
}

function oval(left, top, width, height, color) {
  const shape = new Path2D();
  shape.ellipse(left, top, width, height, 0, 0, tau);
  return paint(shape, color);
}

function sparkle(left, top, size, color, angle = 0) {
  layer(left, top, size / 50, angle, () => path('M0-50Q4-3 44 0Q4 4 0 50Q-4 4-44 0Q-4-3 0-50', color));
}

function sneaker() {
  const upper = gradient(-120, -177, 68, 91, '#a081ff', '#563aff', '#3620b8', '#181365');
  path('M-279 65L-265-107Q-262-132-234-128L-207-112Q-123-52-80-142L-49-173L128-35Q163-9 263 9Q314 15 305 77L217 107H-227Z', upper);
  path('M-263-109L-289-179L-254-189L-220-119ZM-90-125L-68-187L-28-179L-8-109Z', lemon);
  path('M-268-115Q-155-21-87-137L-45-108Q-142 16-268-76Z', '#1a1744');
  path('M-269-90L-213-55L-157 36L-255 54Z', '#8260ff');
  path('M-277 6L-197 10L-129 52L-273 63Z', lemon);
  path('M-65-141L-41-168L144-31L92 0Z', '#8b68ff');
  for (let index = 0; index < 5; index++) {
    layer(-38 + index * 31, -117 + index * 22, 1, -.61, () => {
      circle(-20, 0, 10, ink);
      box(-23, -6, 71, 12, 6, ivory);
    });
  }
  path('M-162 34L-78-46L-11-27L-100 34ZM-76 34L3-22L59-5L-6 34Z', mint);
  path('M120 46Q162-8 231 11Q305 22 302 54Z', '#7352fe');
  path('M-283 64Q56 107 310 47L295 94Q220 136-268 115Z', ink);
  path('M-284 40Q-228 22-110 49Q66 85 312 39L305 76Q257 119-14 103L-285 94Z', gradient(0, 40, 0, 112, white, '#bacef4'));
  box(-257, 55, 153, 26, 13, '#171341');
  box(-246, 60, 130, 13, 7, mint);
  for (let index = 0; index < 8; index++) line(`M${-44 + index * 37} 89l-7 19`, '#6773ae', 4);
}

function headphones() {
  const teal = gradient(-222, -201, 220, 190, '#2ff1cb', '#049eaf', '#045369');
  const padding = gradient(-62, 0, 66, 0, '#101632', '#394662', '#060e28');
  line('M-187 39V-24C-187-312 187-312 187-24V39', ink, 58);
  line('M-188 0C-216-339 216-339 188 0', teal, 44);
  line('M-195-64C-165-294 165-294 195-64', '#a7fff6', 6);
  for (const side of [-1, 1]) {
    layer(side * 163, 102, 1, -side * .32, () => {
      box(-57, -125, 114, 250, 53, padding, '#323e5d', 6);
      box(side * 58 - 46, -110, 92, 219, 44, teal, '#0b606e', 5);
      box(side * 73 - 14, -62, 28, 125, 14, '#033946');
      box(side * 73 - 7, -33, 14, 67, 7, mint);
    });
  }
}

function camera() {
  const body = gradient(0, -126, 0, 127, '#ffb6d7', '#ff689a', '#d7255f');
  box(-195, -136, 97, 45, 12, '#971744');
  box(-82, -165, 203, 78, 25, body);
  box(-38, -149, 114, 37, 8, night);
  box(-239, -113, 478, 263, 53, '#a6224a');
  box(-239, -130, 478, 262, 53, body);
  box(-209, -91, 77, 43, 12, white);
  circle(-167, 24, 32, '#ee244e', ivory, 6);
  circle(182, -71, 17, '#fff9bf');
  layer(26, 10, 1, 0, () => {
    circle(0, 9, 127, '#7f1c57');
    circle(0, 0, 126, ink, white, 8);
    circle(0, 0, 98, '#39405a', '#7787a6', 4);
    circle(0, 0, 82, radial(14, 21, 93, '#58edfc', '#3546a7', '#110d2e', '#685fba'));
    circle(0, 0, 41, '#060b34');
    circle(-24, -41, 21, '#ffffffbc');
    circle(34, 35, 11, mint);
  });
}

function watch(time) {
  const steel = gradient(-216, -175, 229, 185, '#273651', '#b8cbdf', '#fffeff', '#57687a', '#162439', '#fff', '#71859a');
  box(-118, -440, 236, 880, 75, gradient(-118, 0, 118, 0, '#15273c', '#405974', '#1a314a', '#13253c', '#486581'));
  for (let index = -17; index <= 17; index++) {
    box(-106, index * 23, 212, 17, 8, '#0617287a', '#617389', 1);
    box(-56, index * 23, 112, 16, 7, '#273e58');
  }
  box(-150, -265, 300, 530, 50, steel);
  box(213, -36, 48, 72, 12, steel);
  for (let index = -4; index <= 4; index++) box(242, index * 7, 17, 3, 1, '#1d2438');
  circle(0, 12, 235, '#08112c');
  circle(0, 0, 235, steel, '#d8efff', 3);
  circle(0, 0, 220, night, '#293751', 4);
  circle(0, 0, 205, radial(-67, -96, 264, '#3e6491', '#0c2e49', '#061125'), steel, 4);
  for (let index = 0; index < 60; index++) {
    layer(0, 0, 1, tau * index / 60, () => {
      if (index % 5) box(-1.5, -195, 3, 11, 2, '#c0dbf9');
      else box(-5, -192, 10, 30, 3, index ? white : lemon);
    });
  }
  text('A E R O', 0, -83, 30, white, 650);
  text('SPORT', 0, -58, 16, mint);
  circle(0, 92, 49, '#0e253a', '#7797bc', 2);
  for (let index = 0; index < 12; index++) layer(0, 92, 1, index * tau / 12, () => box(-1, -43, 2, 7, 0, mint));
  layer(0, 92, 1, time * 2, () => box(-2, -32, 4, 43, 2, coral));
  box(101, -18, 48, 36, 5, ivory);
  text('24', 125, 10, 29, ink, 700);
  for (const [angle, length] of [[-.99, 116], [.91 + .024 * time, 164]]) {
    layer(0, 0, 1, angle, () => {
      box(-9, -length, 18, length + 25, 8, white, '#8294aa', 3);
      box(-4, -length + 8, 8, length * .54, 4, mint);
    });
  }
  layer(0, 0, 1, 2.5 + time * .52, () => box(-2, -190, 4, 241, 2, '#ff7633'));
  circle(0, 0, 13, '#ff7337', white, 2);
  ctx.save();
  ctx.clip(circle(0, 0, 217));
  const shine = 360 * sin(time * 1.42);
  box(-230, -230, 460, 460, 0, gradient(shine - 155, -70, shine + 115, 95, '#fff0', '#ffffff32', '#fff0'));
  ctx.restore();
}

function orange() {
  circle(0, 0, 132, '#fe960d', '#ffce56', 4);
  circle(0, 0, 122, '#fff9c9');
  for (let index = 0; index < 10; index++) {
    layer(0, 0, 1, index * tau / 10, () => {
      path('M-27-107Q0-117 27-107Q34-106 29-90L5-15Q0-8-5-15L-29-90Q-34-106-27-107',
        gradient(0, -110, 0, -20, '#ff9a0d', '#ffca39', '#ff951a'));
      line('M-19-94L-8-47M7-88L4-68M15-98L12-82', '#fff4b688', 4);
    });
  }
}

function can(time) {
  const metal = gradient(-147, 0, 147, 0, '#676277', '#fffbf9', '#afabb5', '#676577', '#fff', '#787286');
  box(-153, -291, 306, 589, 24, metal);
  box(-149, 280, 298, 22, 11, metal);
  ctx.save();
  ctx.clip(path('M-143-287H143Q146-263 168-239V249Q166 264 148 285H-148Q-166 264-168 249V-239Q-146-263-143-287', '#ff8127'));
  box(-170, -290, 340, 580, 0, gradient(0, -280, 0, 291, '#ffce49', '#ff5a14', '#fc340d', '#f68b11'));
  path('M-180-80Q80-213 175-155L180 72Q30 10-175 139Z', '#f43913');
  text('C I T R U S', 0, -173, 32, '#671c11', 750);
  layer(0, 0, 1, -.2, () => {
    text('Zest', -3, 22, 174, '#af1a00', 800, 'center', 296);
    text('Zest', 0, 14, 174, ivory, 800, 'center', 296);
    text('O R A N G E', 0, 64, 27, ivory, 760);
  });
  layer(25, 211, .86, 0, orange);
  path('M25 136Q-77 49-133 117Q-89 169 25 136', '#117643');
  line('M-113 116Q-51 108 17 136', '#a4d856', 4);
  box(-170, -292, 340, 600, 0, gradient(-169, 0, 169, 0, '#58160799', '#fffeee55', '#ffada900', '#c12d1500', '#67200570', '#fff3bc55'));
  const shine = 87 * sin(time * 2) - 50;
  box(-170, -292, 340, 600, 0, gradient(shine - 38, 0, shine + 38, 0, '#fff0', '#ffffff40', '#fff0'));
  for (let index = 1; index < 68; index++) {
    const left = sin(index * 67) * 158, top = cos(index * 14) * 249;
    if (Math.abs(top) < 86) continue;
    const radius = 2 + index % 6;
    circle(left, top, radius, '#94240149', '#fff8', 1);
    circle(left - 1, top - 2, radius * .38, '#fffa');
  }
  ctx.restore();
  box(-152, -298, 304, 17, 7, metal);
  oval(0, -298, 149, 11, '#c7c7ca');
  oval(0, -299, 125, 7, '#797988');
}

function burger(spread) {
  const bun = gradient(0, -214, 0, -62, '#ffe698', '#fcab32', '#d35610', '#ffac30');
  layer(0, 156 + spread, 1, 0, () => {
    box(-271, -45, 542, 90, [12, 12, 65, 65], gradient(0, -44, 0, 49, '#a94308', '#ffaf50', '#c6580c'));
    oval(0, -41, 270, 30, '#ffdfa0');
  });
  layer(0, 92 + spread * .59, 1, 0, () => {
    box(-286, -50, 572, 97, 47, gradient(0, -50, 0, 46, '#482214', '#a64e24', '#32120b'));
    for (let index = 0; index < 99; index++) {
      oval(260 * sin(index * 61), 34 * sin(index * 37), 3 + index % 8, 4, index % 2 ? '#350f0b75' : '#faa34c77');
    }
    path('M-300-38L-218-72H207L298-27L146 27L25-14L-116 16Z', '#ffbd10', '#ffe454', 4);
  });
  layer(0, 8 - spread * .04, 1, 0, () => {
    box(-268, -29, 536, 63, 32, gradient(0, -35, 0, 35, '#ff401c', '#fe3710', '#b31300'));
    oval(0, -26, 257, 24, '#ff9470');
    for (let index = -1; index <= 1; index++) {
      oval(index * 152, -27, 98, 16, '#ffeea7');
      oval(index * 152, -27, 63, 11, '#f34318');
    }
  });
  layer(0, -39 - spread * .47, 1, 0, () => {
    for (let index = 0; index < 14; index++) {
      oval(-268 + index * 41, 8 * sin(index * 5), 43, 31, index % 2 ? '#90c91a' : '#60aa13');
    }
    line('M-255-6Q-154 39-139 6T-21-1T104 4T253-13', '#ffead3', 18);
  });
  layer(0, -spread, 1, 0, () => {
    path('M-280-82C-275-273 272-273 280-82Q279-40 0-45Q-279-40-280-82', bun);
    for (let index = 1; index <= 49; index++) {
      const left = 209 * sin(index * 13.9);
      layer(left, -138 + 44 * cos(index * 35.3) + .0009 * left ** 2, 1, sin(index) * .7, () => oval(0, 0, 10, 4, '#fff2b4'));
    }
  });
}
