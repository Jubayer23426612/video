function tick(left, top, size, color) {
  line(left - size, top, left - size / 4, top + size * .67, color, size / 4);
  line(left - size / 4, top + size * .67, left + size, top - size * .71, color, size / 4);
}

function sheet(left, top, width, height, color = white, radius = 26) {
  layer(() => {
    ctx.shadowColor = '#01183135';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 17;
    rect(left, top, width, height, color, radius);
  });
}

function phone(draw) {
  const metal = gradient(-16, 0, 560, 1110, '#657185', '#f7fbff', '#70839b', '#fcfdff', '#343c50');
  sheet(-20, -20, 580, 1120, metal, 80);
  rect(-15, -15, 570, 1110, '#0b1019', 74);
  clip(0, 0, 540, 1080, 62, () => {
    rect(0, 0, 540, 1080, ice);
    rect(0, 0, 540, 267, blue);
    draw();
    rect(196, 16, 148, 36, '#050c16', 18);
    dot(316, 34, 10, '#1b2537');
    rect(193, 1054, 154, 7, navy, 5);
  });
}

function newOrder(time) {
  const sent = time >= 2.21;
  const count = time >= 1.04 ? 5 : 4;
  phone(() => {
    bn('নতুন অর্ডার', 34, 134, 48);
    latin('DK–047', 505, 129, 30, white, 'right');
    sheet(24, 182, 492, 137);
    bn('মেসার্স রূপালী স্টোর', 48, 241, 36, navy);
    bn('মিরপুর, ঢাকা', 48, 286, 28, steel);
    bn('পণ্যের তালিকা', 31, 394, 34, navy);
    const products = [['মিনিকেট চাল', '৫০ কেজি', 2, 'goods'], ['সয়াবিন তেল', '৫ লিটার', count, 'food']];
    products.forEach(([name, unit, quantity, image], index) => {
      const top = 424 + index * 143;
      rect(24, top, 492, 131, white, 20);
      clip(38, top + 18, 89, 94, 12, () => photo(image, 38, top + 18, 89, 94));
      bn(name, 143, top + 57, 30, navy, 189);
      bn(unit, 143, top + 98, 25, steel);
      rect(337, top + 35, 164, 61, ice, 12);
      bn('−', 348, top + 78, 33, blue);
      bn(number.format(quantity), 418, top + 78, 31, navy, 43, 'center');
      bn('+', 461, top + 78, 33, blue);
    });
    bn('মোট', 35, 817, 34, steel);
    bn(`৳${number.format(6500 + 800 * count)}`, 500, 821, 50, navy, 290, 'right');
    rect(27, 884, 486, 105, sent ? '#037455' : blue, 19);
    bn(sent ? 'অর্ডার পাঠানো হয়েছে' : 'অর্ডার পাঠান', 270, 951, 36, white, 445, 'center');
    for (const [start, left, top] of [[.91, 478, 628], [2.07, 363, 937]]) {
      const wave = progress(time, start, .48);
      layer(() => {
        dot(left, top, 73 * wave, gold);
        dot(left, top, 18, white);
      }, Math.sin(wave * Math.PI) * .88);
    }
  });
}

function mobileReport(time) {
  phone(() => {
    bn('আজকের হিসাব', 33, 142, 49);
    sheet(25, 191, 490, 195);
    bn('মোট বিক্রি', 53, 258, 32, steel);
    bn(`৳${number.format(Math.round(125000 * ease(time, 0, .91)))}`, 53, 340, 61, navy);
    sheet(25, 412, 490, 306);
    bn('গত ৭ দিনের বিক্রি', 54, 479, 33, navy);
    bars(time - .3, 53, 511, 434, 169);
    [['গুদামে পণ্য', '৳৮,৪০,০০০'], ['বাজারে পাওনা', '৳২,৩৫,০০০'], ['নিট লাভ', '৳১৮,৫০০']].forEach(([name, total], index) => {
      const top = 746 + index * 96;
      rect(25, top, 490, 85, index === 2 ? gold : white, 14);
      bn(name, 44, top + 56, 30, navy);
      bn(total, 495, top + 56, 34, navy, 240, 'right');
    });
  });
}

function overview(time) {
  sheet(0, 0, 960, 777, '#f1f6ff', 25);
  rect(0, 0, 960, 114, navy, [24, 24, 0, 0]);
  brand(29, 25, 220);
  bn('ব্যবসার সারসংক্ষেপ', 920, 74, 37, white, 530, 'right');
  const metrics = [['মজুত', '৳৮,৪০,০০০'], ['পাওনা', '৳২,৩৫,০০০'], ['নিট লাভ', '৳১৮,৫০০']];
  metrics.forEach(([name, total], index) => {
    const left = 25 + 307 * index;
    rect(left, 141, 293, 165, index === 2 ? gold : white, 16);
    bn(name, left + 26, 202, 32, navy);
    bn(total, left + 26, 270, 45, navy, 245);
  });
  rect(26, 334, 481, 410, white, 16);
  bn('সাপ্তাহিক বিক্রি', 51, 405, 40, navy);
  bars(time, 48, 462, 433, 237);
  rect(525, 334, 409, 410, white, 16);
  bn('আজকের অর্ডার', 550, 405, 39, navy);
  ['রূপালী স্টোর', 'জনতা ট্রেডার্স', 'মেঘনা স্টোর'].forEach((value, index) => {
    const top = 493 + index * 89;
    line(554, top - 54, 908, top - 54, '#dce6f1');
    bn(value, 550, top, 29, navy, 218);
    bn(['৳১০,৫০০', '৳৮,০০০', '৳৯,৬০০'][index], 906, top, 28, blue, 131, 'right');
  });
}

function website(time) {
  sheet(0, 0, 960, 803, white);
  clip(0, 0, 960, 803, 25, () => {
    rect(0, 0, 960, 61, '#d8e2ed');
    for (let index = 0; index < 3; index++) dot(32 + index * 27, 31, 8, steel);
    rect(197, 13, 578, 35, white, 10);
    bn('জনতা ট্রেডার্স', 38, 141, 47, navy);
    bn('পণ্যসমূহ      যোগাযোগ', 921, 137, 29, steel, 458, 'right');
    photo('market', 0, 183, 960, 412, 1.03 + .085 * time);
    rect(0, 183, 960, 412, gradient(0, 0, 920, 0, '#030f24f2', '#07163314'));
    bn('পাইকারি দরে', 45, 312, 70);
    bn('তাজা সবজি', 45, 403, 72, gold);
    rect(46, 455, 261, 78, gold, 11);
    bn('অর্ডার করুন', 74, 507, 36, navy);
    ['farm', 'market', 'food'].forEach((name, index) => photo(name, 29 + index * 306, 623, 285, 180));
  });
}
