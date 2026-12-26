function laptop(draw) {
  oval(0, 315, 491, 36, '#15193c2e');
  card(-437, -300, 874, 595, 39, '#181b36');
  box(-431, -294, 862, 585, 35, null, '#616e91', 4);
  circle(0, -281, 6, '#545d76');
  ctx.save();
  ctx.clip(box(-411, -265, 822, 515, 16, white));
  draw();
  ctx.restore();
  box(-496, 277, 992, 44, [5, 5, 42, 42], gradient(-495, 0, 495, 0, '#657294', '#f8fbff', '#9faec9', '#e7efff', '#566182'));
  box(-87, 277, 174, 15, [0, 0, 16, 16], '#778599');
}

function app(time, start) {
  const reveal = rise(time, start, 1.06);
  box(-411, -265, 822, 515, 0, paper);
  box(-411, -265, 199, 515, 0, white);
  brand(-311, -200, 171);
  ['বিক্রি', 'স্টক', 'হিসাব', 'শাখা'].forEach((title, index) => {
    const top = -105 + 81 * index;
    if (index === 0) box(-395, top - 36, 167, 67, 16, '#e9e7ff');
    icon(['shop', 'stock', 'wallet', 'branch'][index], -358, top - 3, .74, index ? muted : blue);
    text(title, -322, top + 9, 32, index ? muted : blue, 600, 'left');
  });
  text('আজকের হিসাব', -174, -198, 41, ink, 690, 'left');
  circle(344, -210, 29, mint);
  check(344, -210, 27);
  box(-178, -157, 553, 235, 26, gradient(-178, -157, 375, 78, blue, '#6d53ff', '#3528ce'));
  text(`৳${digits(Math.round(reveal * 248500))}`, -148, -76, 65, white, 680, 'left');
  layer(-144, -45, .67, 0, () => chart(time, start));
  ['অর্ডার', 'ডেলিভারি', 'বাকি'].forEach((label, index) => {
    const left = -90 + 187 * index;
    box(left - 87, 100, 174, 129, 22, white);
    text(label, left, 151, 32, muted, 540);
    text(digits(Math.round(reveal * [168, 152, 16][index])), left, 207, 49, [blue, '#008367', '#d25025'][index], 710);
  });
}

function storefront(time, reveal, theme = blue) {
  box(-411, -265, 822, 515, 0, white);
  for (let index = 0; index < 3; index++) circle(-373 + index * 26, -230, 8, [coral, '#ffcd58', '#3ccaa0'][index]);
  box(-233, -246, 566, 31, 13, '#e8eafa');
  box(-386, -190, 772, 268, 23, '#e9eafa');
  for (let index = 0; index < 3; index++) box(-344, -141 + index * 46, 242 - index * 34, 23, 12, '#c0c6df');
  box(31, -159, 300, 205, 18, '#c6cee7');
  line('M53 26L138-71L194-25L224-51L307 26', white, 11);
  circle(259, -109, 21, white);
  for (let index = 0; index < 3; index++) box(-386 + 263 * index, 98, 245, 132, 18, '#eceffd');
  ctx.save();
  ctx.clip(box(-410, -196, 820 * reveal, 443, 0));
  box(-386, -190, 772, 268, 23, theme);
  for (let index = 0; index < 4; index++) circle(183, -51, 65 + 26 * index, null, '#ffffff44', 4);
  text('নতুন কালেকশন', -352, -77, 60, white, 760, 'left', 313);
  box(-350, -30, 211, 65, 32, lemon);
  text('কিনুন এখনই', -245, 13, 33, ink, 710);
  layer(180, -42 + sin(time * 5) * 8, .58, -.26 + .086 * sin(time * 4), sneaker);
  [headphones, camera, () => watch(time)].forEach((draw, index) => {
    const left = -264 + 263 * index;
    box(left - 122, 98, 245, 132, 18, ['#ccf6ec', '#ffe0eb', '#fff1bb'][index]);
    layer(left, 162, [.23, .33, .139][index], -.12 + sin(time * 2 + index) * .12, draw);
  });
  ctx.restore();
  if (reveal > 0 && reveal < 1) box(-410 + 820 * reveal, -197, 7, 441, 4, '#ff5331');
}

function globe(time) {
  circle(0, 0, 97, blue);
  circle(0, 0, 77, null, mint, 6);
  for (let index = 0; index < 3; index++) {
    const globeLine = new Path2D();
    globeLine.ellipse(0, 0, Math.abs(75 * sin(time * 1.8 + index * Math.PI / 3)), 77, 0, 0, tau);
    paint(globeLine, null, mint, 4);
  }
  line('M-74 0H74M-64-37H64M-64 37H64', mint, 5);
}

function parcel() {
  path('M0-97L108-49V56L0 105L-108 56V-49Z', '#9a4121');
  path('M0-97L108-49L0 4L-108-49Z', '#ffde94');
  path('M0 4V105L-108 56V-49Z', '#f69938');
  path('M0 4L108-49V56L0 105Z', '#d45b22');
  path('M-71-65L-40-79L71-31V15L40 30V-16Z', '#fff4cf');
  path('M-92-11L-27 20V57L-92 26Z', white);
  line('M-78 6L-40 24M-78 15L-55 26', ink, 4);
}

function storefrontIcon() {
  box(-94, -33, 188, 132, 16, '#fff3cd', ink, 5);
  box(-72, 5, 72, 65, 6, '#51cbdf', ink, 5);
  box(18, 5, 54, 94, 5, '#3747a6');
  circle(31, 51, 5, lemon);
  for (let index = 0; index < 5; index++) {
    const left = index * 38 - 95;
    const fill = index % 2 ? ivory : '#f64d38';
    path(`M${left}-92h38l${(index - 1.5) * 8} 63h-46Z`, fill);
    box(-115 + index * 46, -29, 46, 38, [0, 0, 22, 22], fill);
  }
}

function coins() {
  for (let index = 0; index < 5; index++) {
    const top = 71 - index * 23;
    box(-93, top - 15, 148, 32, 15, '#f9961b', '#b65500', 3);
    oval(-19, top - 14, 74, 20, '#ffe568');
  }
  circle(33, 18, 72, '#ff9c11', '#ffdd54', 8);
  circle(33, 18, 56, '#ffdf68');
  text('৳', 33, 43, 75, '#994219', 760);
}
