const scenes = [
  [0, hook], [8.82, reading], [12.58, motion], [17.22, time => grill(time)], [19, citrus],
  [20.1, explain], [21.33, carousel], [24.77, shops], [32.1, brief], [36.28, timeline],
  [41.65, response], [45.94, identity], [47.21, time => grill(time, true)], [48.19, citrus],
  [49.78, explain], [51.27, portfolio], [53.22, contact],
];

const phrases = [
  [0, 'আপনার ব্যবসার'], [.97, 'পণ্য ভালো,'], [2.05, 'কিন্তু Facebook-এ'], [3.09, 'পোস্ট দিলে'], [3.73, 'মানুষ দেখছে না?'],
  [5.47, 'সমস্যা পণ্যে না,'], [7.07, 'সমস্যা উপস্থাপনায়।'], [9.16, 'মানুষ এখন লেখা পড়ে না,'], [10.9, 'ভিডিও দেখে সিদ্ধান্ত নেয়।'],
  [12.91, 'আমরা আপনার ব্যবসার জন্য'], [14.25, 'তৈরি করে দেব'], [15.06, 'professional motion graphics video,'],
  [17.54, 'animated বিজ্ঞাপন video,'], [19.31, 'product promo,'], [20.35, 'explainer video'], [21.61, 'আর Facebook ও TikTok-এর'],
  [23.33, 'জন্য ছোট Reels video।'], [25.18, 'আপনার দোকান, showroom,'], [26.89, 'online shop,'], [27.83, 'restaurant, pharmacy,'],
  [29.47, 'hospital, coaching'], [30.85, 'কিংবা যেকোনো ব্যবসার জন্য,'], [32.6, 'আমরা প্রথমে আপনার ব্যবসা বুঝব,'],
  [34.98, 'তারপর script লিখব,'], [36.67, 'সুন্দর animation,'], [37.88, 'voiceover, music'], [39.48, 'আর subtitle দিয়ে'],
  [40.59, 'এমন video বানাব,'], [41.95, 'যেটা দেখে customer থামবে,'], [43.92, 'বুঝবে,'], [44.78, 'আর message করবে।'],
  [46.28, 'Logo animation,'], [47.46, 'offer video,'], [48.47, 'নতুন পণ্যের পরিচিতি,'], [50.01, 'service বোঝানোর video,'],
  [51.55, 'সবই পাবেন এক জায়গায়।'], [53.54, 'আপনার ব্যবসাকে'], [55, 'মানুষের চোখে পড়ার মতো করে তুলতে'],
  [56.76, 'আজই message করুন'], [57.79, 'আমাদের WhatsApp-এ:'], [58.92, ''], [63.2, 'DevKaj, আপনার ব্যবসার জন্য'],
  [65.17, 'professional video,'], [66.58, 'software আর automation।'], [68.29, ''],
];

function subtitle(time) {
  const [start, value] = phrases.findLast(([at]) => at <= time);
  if (!value) return;
  const enter = rise(time, start, .19);
  ctx.font = '610 57px Anek';
  const width = Math.min(868, ctx.measureText(value).width);
  layer(540, 1486 + 18 * (1 - enter), 1, 0, () => {
    box(-width / 2 - 43, -63, width + 86, 117, 37, night, '#ffffff39');
    text(value, 0, 17, 57, mint, 610, 'center', 868);
  });
}

window.seek = time => {
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const index = scenes.findLastIndex(([at]) => time >= at);
  const [start, draw] = scenes[index];
  const amount = ease(time, start, .48);
  if (index && amount < 1) {
    const [previous, outgoing] = scenes[index - 1];
    outgoing(time, previous);
    ctx.save();
    if (index % 3 === 0) {
      const radius = amount * 1270;
      circle(540, 880, radius + 35 * sin(amount * Math.PI), lemon);
      ctx.clip(circle(540, 880, radius));
    } else {
      const position = -594 + 2280 * amount;
      const wave = index % 3 === 1 ? `M-1200 0H${position + 300}q-526 1180-321 1920H-1200Z` :
        `M0 2300V${2210 - 2750 * amount}q570 -339 1080 193V2300Z`;
      line(wave, index % 2 ? mint : lemon, 49);
      ctx.clip(new Path2D(wave));
    }
    draw(time, start);
    ctx.restore();
  } else draw(time, start);
  if (time < 53.39 && !(time > 13.21 && time < 14.53) && !(time > 46.1 && time < 47.48)) {
    box(405, 96, 270, 91, 42, white);
    brand(540, 142, 216);
  }
  subtitle(time);
};

window.ready = Promise.all([document.fonts.load('610 57px Anek', 'ভিডিও'), logo.decode(), mark.decode(), whatsapp.decode()])
  .then(() => window.seek(Number(new URLSearchParams(location.search).get('t') || 0)));
