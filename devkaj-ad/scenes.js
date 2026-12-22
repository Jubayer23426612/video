// The storyboard: stock clips and the scenes that show them, timed to the voiceover.
// Elements animate declaratively: data-at (seconds) pops an element in, with
// optional data-from (start scale), data-x/data-y (start offset), data-d (duration).

// name: [Mixkit video id, start second, horizontal focus 0..1, 'tall' | 'wide', vertical focus = .5]
// Only use clips under the Mixkit Stock Video *Free* License: the "Restricted" one bars ads.
const CLIPS = {
  shop: [991, 14, .5, 'tall'], office: [918, 1, .5, 'tall'], factory: [4147, 2, .45, 'tall'],
  freeze: [4147, 3.3, .45, 'tall'], calc: [241, 8, .55, 'wide'], papers: [25595, 0, .35, 'wide'],
  excel: [308, 2, .34, 'tall'], dealer: [99896, 0, .42, 'wide'], godown: [4705, 1, .62, 'tall'],
  coins: [18263, 2, .5, 'tall'], phone: [39790, 0, .24, 'tall'], market: [992, 1, .45, 'tall'],
  stressed: [25585, 0, .68, 'tall'], team: [4813, 2, .45, 'wide'], coder: [41637, 0, .6, 'wide'],
  pdealer: [99896, 1.5, .42, 'wide', 0], pstore: [4705, 7, .6, 'wide'], pbranch: [991, 12, .4, 'wide'],
  mobile: [4915, 1, .45, 'tall'], desk: [42648, 0, .3, 'tall'], handshake: [30010, 5.8, .5, 'wide'],
  chat: [41173, 4, .5, 'tall'], chaos: [25575, 4, .32, 'tall'], fit: [4809, 3, .5, 'tall'],
  svcode: [41637, 4, .6, 'wide'], svweb: [4915, 4, .45, 'wide'], svauto: [42648, 2, .5, 'wide'],
};

const icon = (d, size = 56, width = 3) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const CHECK = 'M4 12.5l5 5L20 6.5';
const CROSS = 'M6 6l12 12M18 6L6 18';
const PHONE = 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z';
const CODE = 'M8 6l-6 6 6 6M16 6l6 6-6 6';
const GLOBE = 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c3.500 3 3.500 17 0 20M12 2c-3.500 3-3.500 17 0 20';
const GEAR = 'M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM12 2v3M12 19v3M4.900 4.900L7 7M17 17l2.100 2.100M2 12h3M19 12h3M4.900 19.100L7 17M17 7l2.100-2.100';
const LOCK = 'M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zM8 11V7a4 4 0 0 1 8 0v4';
const whatsapp = size => `<svg viewBox="0 0 32 32" width="${size}" height="${size}">
  <path fill="currentColor" d="M16 2a14 14 0 0 0-12 21.2L2 30l7-1.9A14 14 0 1 0 16 2zm0 25.5c-2.2 0-4.3-.6-6.1-1.7l-.4-.3-4.1 1.1 1.1-4-.3-.4A11.5 11.5 0 1 1 16 27.5z"/>
  <path fill="currentColor" d="M22.3 18.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2l-1.1 1.3c-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6.4-.6c.1-.2 0-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.3 1.4 3.500c.2.200 2.4 3.700 5.900 5.200.8.400 1.5.600 2 .700.8.300 1.6.200 2.200.100.700-.1 2-.8 2.300-1.600.3-.8.300-1.500.200-1.600-.1-.2-.3-.3-.6-.4z"/></svg>`;

const clip = (name, cls = 'bg', zoom = '1.16,1.03') => `<img class="${cls}" data-clip="${name}" data-zoom="${zoom}">`;
const card = (name, style, attrs = '') => `<div class="card" style="${style}" ${attrs}>${clip(name, '')}</div>`;
const headline = (top, size, html, attrs = '') => `<div class="h" style="top:${top}px;font-size:${size}px" ${attrs}>${html}</div>`;
const word = (at, text, cls = '', from = 1.8) => `<span class="${cls}" data-at="${at}" data-from="${from}">${text}</span>`;
const chip = (at, style, html, attrs = '') => `<div class="chip" style="${style}" data-at="${at}" ${attrs}>${html}</div>`;
const badge = (color, html) => `<i class="badge" style="background:${color}">${html}</i>`;

const metric = (cls, label, value, at, extra, money = true) => `
  <div class="metric ${cls}" data-hit="${at}">
    <small>${label}</small>
    <b>${money ? '৳ ' : ''}<span data-count="${value}" data-at="${at}">0</span></b>
    ${extra}
  </div>`;
const bars = heights => `<div class="bars">${heights.map(h => `<i style="height:${h}%"></i>`).join('')}</div>`;
const rows = list => `<div class="rows">${list.map(([name, sum]) => `<p><span>${name}</span><span>${sum}</span></p>`).join('')}</div>`;

// The dashboard shown in the product scenes. Times of 0 mean "already filled in".
const dashboard = (at = [0, 0, 0, 0, 0]) => `
  <div class="dash">
    <header><img src="logo.svg"><em>Live</em></header>
    <div class="grid">
      ${metric('', 'আজকের বিক্রি', 485200, at[0], bars([38, 55, 47, 70, 62, 86, 100]))}
      ${metric('', 'Collection', 312500, at[1], '<svg class="line" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 36L15 28L30 31L45 18L62 22L78 9L100 3"/></svg>')}
      ${metric('due', 'Dealer বাকি', 172700, at[2], rows([['রহিম ট্রেডার্স', '৳ 42,000'], ['মা এন্টারপ্রাইজ', '৳ 31,500']]))}
      ${metric('', 'গুদামে স্টক (পিস)', 12480, at[3], rows([['গুদাম ১', '8,210'], ['গুদাম ২', '4,270']]), false)}
      ${metric('profit', 'আজকের লাভ', 96400, at[4], '<strong>▲ 18%</strong>')}
    </div>
    <footer>নমুনা ডেটা</footer>
  </div>`;

const digits = (text, start, step) => [...text].map((d, i) => word((start + i * step).toFixed(2), d, '', 2.4)).join('');

const SCENES = [
  { from: 0, html: `
    <div class="shot" data-until=".4">${clip('shop', 'bg', '1.3,1.08')}</div>
    <div class="shot" data-since=".4" data-until=".8">${clip('office', 'bg', '1.3,1.08')}</div>
    <div class="shot" data-since=".8">${clip('factory', 'bg', '1.3,1.08')}</div>
    <div class="shade"></div>
    <svg class="growth" viewBox="0 0 1080 700"><path data-draw="0.05,1.1" pathLength="1" d="M40 640 L260 520 L390 570 L600 330 L720 390 L1000 80"/><path data-draw="0.95,0.25" pathLength="1" d="M870 90 L1005 72 L1010 208"/></svg>
    ${headline(250, 190, word(-1, 'ব্যবসা', '', 1.25))}
    ${headline(470, 190, `${word(.4, 'বড়', 'mint', 2.2)} ${word(.72, 'হয়েছে!', 'mint')}`)}
    ${chip(.4, 'left:70px;top:1100px;rotate:-4deg', `${badge('#10C487', '+')} নতুন branch`, 'data-x="-300"')}
    ${chip(.8, 'right:70px;top:1210px;rotate:3deg', `${badge('#4A36F5', '+')} আরও অর্ডার`, 'data-x="300"')}` },

  { from: 1.3, tr: 'glitch', html: `
    <img class="bg mono" data-clip="freeze" data-zoom="1.08,1.2" data-freeze>
    <div class="red"></div>
    <div class="tape" style="top:560px;rotate:-5deg"></div>
    <div class="tape" style="top:1120px;rotate:4deg"></div>
    ${headline(720, 300, word(1.66, 'কিন্তু…', 'rgb', 3))}` },

  { from: 1.92, tr: 'whip', html: `
    ${clip('calc', 'bg blur')}
    ${headline(230, 170, word(1.95, 'হিসাবটা', 'yellow') + ' ' + word(2.7, 'কি'))}
    ${card('calc', 'left:40px;top:520px;width:1000px;height:640px;rotate:-2deg', 'data-at="1.95" data-from=".85"')}
    <div class="shot" data-since="2.7">${card('papers', 'left:40px;top:520px;width:1000px;height:640px;rotate:2deg', 'data-at="2.7" data-x="900"')}</div>
    ${chip(3.23, 'inset-inline:0;top:1100px;font-size:96px;background:#FFD23F', 'এখনো খাতায়?', 'data-from="2"')}
    <svg class="scribble" viewBox="0 0 900 260"><path data-draw="3.4,.45" pathLength="1" d="M450 20C200 15 30 60 30 135s190 110 430 110 410-45 410-115S680 18 400 30"/></svg>` },

  { from: 3.84, tr: 'zoom', html: `
    ${clip('excel')}
    <div class="shade"></div>
    ${headline(220, 150, `${word(3.88, 'আর')} ${word(4.04, 'Excel-এই', 'green')}`)}
    <div class="sheet" data-at="3.96" data-y="500">
      <div class="bar">হিসাব_final_v7(2).xlsx</div>
      <table>
        <tr><th></th><th>A</th><th>B</th><th>C</th></tr>
        <tr><td>1</td><td>Dealer</td><td>বাকি</td><td>স্টক</td></tr>
        <tr><td>2</td><td>রহিম</td><td class="err" data-err="4.3">#REF!</td><td>120</td></tr>
        <tr><td>3</td><td>করিম</td><td>8,500</td><td class="err" data-err="4.45">#VALUE!</td></tr>
        <tr><td>4</td><td class="err" data-err="4.6">গরমিল</td><td class="err" data-err="4.7">??</td><td>64</td></tr>
      </table>
    </div>
    <div class="stamp" data-at="4.55" data-from="3" data-shake="4.83">${icon(LOCK, 90)} আটকে আছে?</div>` },

  { from: 5.42, tr: 'whip', html: `
    ${clip('dealer', 'bg blur')}
    ${headline(210, 130, `${word(5.7, 'Dealer-এর', 'cyan')} ${word(6.16, 'বাকি')} ${word(6.48, 'কত?', 'yellow')}`)}
    ${card('dealer', 'left:40px;top:450px;width:1000px;height:580px', 'data-at="5.45" data-from=".8"')}
    <div class="panel" style="left:110px;top:950px" data-at="6.1" data-y="200">
      <small>Dealer বাকি</small><b class="red-text">৳ <span data-scramble="6"></span></b>
    </div>
    ${chip(6.48, 'right:50px;top:400px;font-size:110px;background:#FF3B5C;color:#fff;rotate:12deg', '?', 'data-from="3"')}` },

  { from: 6.82, tr: 'push', html: `
    ${clip('godown')}
    <div class="shade"></div>
    ${headline(230, 160, `${word(6.95, 'গুদামে', 'cyan')} ${word(7.63, 'স্টক')} ${word(7.97, 'কত?', 'yellow')}`)}
    <div class="boxes">${[0, 1, 2, 3, 4, 5].map(i => `<i data-at="${(7.05 + i * .12).toFixed(2)}" data-y="-700" data-from="1"></i>`).join('')}</div>
    <div class="panel" style="left:110px;top:960px" data-at="7.55" data-y="200">
      <small>বর্তমান স্টক</small><b class="yellow"><span data-scramble="4"></span> <u>পিস?</u></b>
    </div>` },

  { from: 8.68, tr: 'iris', html: `
    ${clip('coins', 'bg', '1.02,1.18')}
    <div class="shade"></div>
    ${headline(230, 145, `${word(8.91, 'আজ')} ${word(9.08, 'collection', 'green')}`)}
    ${headline(420, 145, `${word(9.47, 'কত')} ${word(9.8, 'উঠল?', 'yellow')}`)}
    ${[['110px', '650px', 9.08], ['800px', '600px', 9.3], ['660px', '840px', 9.55], ['220px', '870px', 9.8]].map(([x, y, at]) => `<div class="coin" style="left:${x};top:${y}" data-at="${at}" data-y="-300" data-float>৳</div>`).join('')}
    <div class="panel" style="left:110px;top:1080px" data-at="9.65" data-y="200">
      <small>আজকের collection</small><b class="yellow">৳ <span data-scramble="5"></span></b>
    </div>` },

  { from: 10.44, tr: 'whip', html: `
    ${clip('phone')}
    <div class="shade"></div>
    ${headline(210, 120, `${word(10.72, 'জানতে')} ${word(11.1, 'হলে…')}`)}
    ${headline(365, 150, `${word(11.37, 'একেকজনকে', 'yellow')} ${word(12.12, 'ফোন!', 'red-text', 2.6)}`)}
    ${[['রহিম ভাই (Dealer)', 10.75, 790], ['গুদাম ম্যানেজার', 11.35, 930], ['ক্যাশ কাউন্টার', 11.95, 1070], ['ব্রাঞ্চ ইনচার্জ', 12.5, 1210]]
      .map(([who, at, top], i) => `<div class="call" style="top:${top}px" data-at="${at}" data-x="${i % 2 ? -900 : 900}" data-shake="${at + .2}">${badge('#10C487', icon(PHONE, 48, 2.4))}<span><b>${who}</b><small>কল যাচ্ছে…</small></span></div>`).join('')}` },

  { from: 13.28, tr: 'push', html: `
    ${clip('market', 'bg', '1.05,1.2')}
    <div class="shade"></div>
    <div class="chevrons">${'<i></i>'.repeat(5)}</div>
    ${headline(300, 180, `${word(13.55, 'ব্যবসা')}`)}
    ${headline(520, 180, `${word(13.91, 'চলছে…', 'mint')}`)}` },

  { from: 14.6, tr: 'glitch', html: `
    ${clip('stressed', 'bg', '1,1.08')}
    <div class="puzzle">${Array.from({ length: 20 }, (_, i) => `<i data-tile="${(14.95 + ((i * 7) % 20) * .075).toFixed(2)}">?</i>`).join('')}</div>
    <div class="shade"></div>
    ${headline(230, 140, `${word(14.86, 'কিন্তু')} ${word(15.07, 'পুরো')} ${word(15.48, 'ছবিটা', 'cyan')}`)}
    ${headline(640, 150, `${word(16.19, 'আপনার')} ${word(16.64, 'সামনে')}`)}
    ${headline(850, 300, word(16.95, 'নেই!', 'red-text', 3), 'data-shake="17"')}` },

  { from: 17.5, tr: 'iris', brand: true, html: `
    <div class="aurora"></div>
    <div class="rings">${'<i></i>'.repeat(3)}</div>
    ${headline(430, 170, word(17.87, 'আমরা'))}
    <div class="logo-card" style="top:700px" data-at="18.21" data-from="2.6"><img src="logo.svg"></div>
    ${headline(1060, 62, word(18.45, 'Software &amp; Automation Company', 'soft', 1))}` },

  { from: 19.06, tr: 'wipe', html: `
    ${clip('team', 'bg blur')}
    ${headline(210, 130, `${word(19.31, 'আপনার')} ${word(19.62, 'ব্যবসার', 'cyan')}`)}
    ${headline(370, 130, `${word(19.94, 'নিয়ম', 'yellow')} ${word(20.2, 'অনুযায়ী')}`)}
    ${card('team', 'left:40px;top:580px;width:1000px;height:520px', 'data-at="19.1" data-from=".85"')}
    ${[['অর্ডার নেওয়ার ধরন', 19.5, 960], ['দাম আর ছাড়ের হিসাব', 19.85, 1085], ['অনুমোদনের ধাপ', 20.15, 1210]]
      .map(([text, at, top]) => chip(at, `left:120px;top:${top}px`, `${badge('#10C487', icon(CHECK, 40, 4))} ${text}`, 'data-x="-700"')).join('')}` },

  { from: 20.55, tr: 'zoom', html: `
    ${clip('coder', 'bg blur')}
    ${headline(200, 160, word(20.66, 'custom', 'cyan'))}
    ${headline(370, 160, word(21.1, 'software'))}
    ${card('coder', 'left:40px;top:580px;width:1000px;height:380px', 'data-at="20.58" data-from=".85"')}
    <pre class="code" data-type="20.7,.9">if (dealer.due &gt; limit) {
  order.hold();
  owner.notify("অনুমোদন দিন");
}
stock.update(order.items);</pre>` },

  { from: 21.55, tr: 'push', html: `
    <div class="aurora"></div>
    ${headline(200, 80, word(21.65, 'আর'))}
    ${headline(300, 170, word(21.93, 'Automation', 'mint'))}
    <div class="flow">
      <u></u>
      ${[['নতুন অর্ডার', '#4A36F5'], ['স্টক check', '#0DB5D8'], ['Invoice তৈরি', '#7F72FF'], ['SMS চলে গেল', '#10C487']]
        .map(([text, color], i) => `<div data-at="${(21.75 + i * .22).toFixed(2)}" data-x="${i % 2 ? 500 : -500}">${badge(color, icon(CHECK, 40, 4))}${text}</div>`).join('')}
    </div>
    ${headline(1255, 70, word(22.45, 'নিজে নিজেই', 'soft', 1.6))}` },

  { from: 23.05, tr: 'iris', light: true, html: `
    ${headline(190, 105, `${word(23.3, 'এক')} ${word(23.48, 'dashboard-এই', 'indigo')} ${word(24.1, 'দেখবেন')}`, 'data-ink')}
    <div class="stage" data-at="23.1" data-y="600" data-from=".9">${dashboard([24.5, 25.32, 26.11, 26.81, 27.8])}</div>` },

  { from: 28.3, tr: 'whip', html: `
    <div class="aurora"></div>
    ${[['pdealer', 'Dealer', 28.54, 200, '#4A36F5'], ['pstore', 'Warehouse', 29.07, 575, '#0DB5D8'], ['pbranch', 'Branch', 29.88, 950, '#10C487']]
      .map(([name, label, at, top, color], i) => `<div class="strip" style="top:${top}px" data-at="${at}" data-x="${i % 2 ? -1100 : 1100}" data-from="1">${clip(name, '')}<b style="background:${color}">${label}</b></div>`).join('')}` },

  { from: 30.5, tr: 'zoom', html: `
    <div class="aurora"></div>
    ${headline(210, 170, `${word(30.7, 'সব')} ${word(31, 'এক', 'yellow')} ${word(31.3, 'system-এ', 'cyan')}`)}
    <svg class="links" viewBox="0 0 1080 1920"><path d="M230 610L540 870"/><path d="M850 610L540 870"/><path d="M540 1120L540 870"/></svg>
    <div class="node" style="left:80px;top:460px" data-at="30.54" data-x="300" data-y="300">${clip('pdealer', '')}<b>Dealer</b></div>
    <div class="node" style="left:700px;top:460px" data-at="30.62" data-x="-300" data-y="300">${clip('pstore', '')}<b>Warehouse</b></div>
    <div class="node" style="left:390px;top:970px" data-at="30.7" data-y="-300">${clip('pbranch', '')}<b>Branch</b></div>
    <div class="hub" data-at="31" data-from="3"><img src="mark.svg"></div>` },

  { from: 31.95, tr: 'push', html: `
    ${clip('mobile')}
    <div class="shade deep"></div>
    ${headline(190, 130, `${word(32.19, 'মোবাইল', 'cyan')} ${word(32.49, 'থেকেও')}`)}
    <div class="handset" data-at="31.97" data-y="900" data-from=".9"><div>${dashboard()}</div></div>` },

  { from: 32.72, tr: 'whip', html: `
    ${clip('desk')}
    <div class="shade deep"></div>
    ${headline(250, 130, `${word(32.84, 'কম্পিউটার', 'mint')}`)}
    ${headline(410, 130, word(33.53, 'থেকেও'))}
    <div class="laptop" data-at="32.74" data-y="700" data-from=".8"><div>${dashboard()}</div></div>` },

  { from: 34.02, tr: 'wipe', html: `
    ${clip('handshake', 'bg blur')}
    ${headline(230, 160, `${word(34.27, 'এমন')} ${word(34.48, 'system', 'cyan')}`)}
    ${headline(430, 120, `${word(34.95, 'আপনার')} ${word(35.43, 'ব্যবসার')} ${word(35.73, 'জন্য')}`)}
    ${card('handshake', 'left:40px;top:650px;width:1000px;height:600px', 'data-at="34.06" data-from=".8"')}
    ${chip(36.03, 'inset-inline:0;top:1180px;font-size:110px;background:#FFD23F', 'চাইলে?', 'data-from="2.4"')}` },

  { from: 36.32, tr: 'zoom', brand: true, html: `
    ${clip('chat', 'bg', '1.05,1.15')}
    <div class="shade deep"></div>
    ${headline(200, 130, `${word(36.47, 'এখনই')} ${word(36.89, 'মেসেজ', 'wa-text')} ${word(37.27, 'করুন')}`)}
    <div class="window" data-at="36.34" data-y="700" data-from=".92">
      <header><img src="mark.svg"><span><b>DevKaj</b><small>WhatsApp · 01836-804419</small></span></header>
      <p class="me" data-at="36.9" data-x="300">আসসালামু আলাইকুম, আমার ব্যবসার জন্য software লাগবে।</p>
      <p class="them typing" data-at="37.3" data-until="37.85"><i></i><i></i><i></i></p>
      <p class="them" data-at="37.85" data-x="-300">ওয়ালাইকুম আসসালাম! আপনার ব্যবসাটা কী ধরনের?</p>
      <footer><span>মেসেজ লিখুন…</span>${badge('#075E54', icon('M4 12l16-8-6 16-3-7z', 46, 2.4))}</footer>
    </div>` },

  { from: 38.62, tr: 'iris', html: `
    <div class="wa-bg"></div>
    <div class="rings wa">${'<i></i>'.repeat(3)}</div>
    <div class="wa-icon" data-at="38.64" data-from="2.5">${whatsapp(230)}</div>
    ${headline(560, 90, word(38.66, 'WhatsApp করুন'))}
    ${headline(700, 270, digits('01836', 38.9, .27), 'data-number')}
    ${headline(990, 270, digits('804419', 40.3, .34), 'data-number')}` },

  { from: 42.45, tr: 'glitch', html: `
    ${clip('chaos', 'bg blur')}
    ${headline(200, 130, `${word(42.74, 'Ready-made', 'red-text')} ${word(43.18, 'software-এ')}`)}
    ${headline(370, 110, `${word(43.78, 'নিজেকে')} ${word(44.21, 'মানাতে')} ${word(44.64, 'হবে')} ${word(44.91, 'না!', 'yellow', 2.6)}`)}
    <div class="slot" data-at="42.7" data-y="500"><small>Ready-made software</small><i></i></div>
    <div class="peg" data-fall="43.15" data-no="44.91">আপনার<br>ব্যবসা</div>
    <div class="nope" data-at="44.91" data-from="3">${icon(CROSS, 300, 3)}</div>` },

  { from: 45.3, tr: 'flash', html: `
    ${clip('fit')}
    <div class="shade deep"></div>
    ${headline(200, 140, word(45.41, 'Software-টাই', 'cyan'))}
    ${headline(370, 140, word(46.08, 'মানবে'))}
    ${headline(1150, 120, `${word(46.49, 'আপনার')} ${word(47.04, 'ব্যবসাকে', 'mint')}`)}
    <div class="slot fits" data-at="45.35" data-from="1.5"><small>DevKaj custom software</small><i></i></div>
    <div class="peg fits" data-at="45.6" data-y="-500" data-d=".5">আপনার<br>ব্যবসা</div>
    <div class="done" data-at="46.2" data-from="3">${icon(CHECK, 90, 4)}</div>` },

  { from: 47.62, tr: 'push', brand: true, html: `
    <div class="aurora"></div>
    <div class="logo-card" style="top:170px" data-at="47.89" data-from="2"><img src="logo.svg"></div>
    ${[['svcode', 'Custom Software', 48.85, 520, '#4A36F5', CODE], ['svweb', 'Website', 49.75, 790, '#0DB5D8', GLOBE], ['svauto', 'Automation', 50.61, 1060, '#10C487', GEAR]]
      .map(([name, label, at, top, color, shape], i) => `<div class="service" style="top:${top}px" data-at="${at}" data-x="${i % 2 ? -1100 : 1100}" data-from="1">${clip(name, '')}<b>${badge(color, icon(shape, 82, 2.4))}${label}</b></div>`).join('')}` },

  { from: 51.45, tr: 'zoom', brand: true, captions: false, html: `
    <div class="aurora"></div>
    <div class="logo-card" style="top:230px" data-at="51.48" data-from="1.6"><img src="logo.svg"></div>
    ${headline(540, 150, `${word(51.7, 'এখনই')} ${word(52.02, 'মেসেজ', 'wa-text')} ${word(52.36, 'করুন')}`)}
    ${headline(730, 80, word(52.66, 'আমাদের WhatsApp-এ'))}
    <div class="cta" data-at="52" data-from=".3">${whatsapp(110)}<b>01836-804419</b></div>
    <div class="tap" data-at="52.75" data-x="300" data-y="300" data-from="1"></div>
    ${chip(53.15, 'inset-inline:0;top:1110px;font-size:70px', 'devkaj.com', 'data-y="100"')}
    ${headline(1280, 52, '<span data-at="53.45" data-from="1">Facebook · YouTube · TikTok</span><br><span class="cyan" data-at="53.65" data-from="1">@devkajbd</span>')}` },
];

// White flashes as [time, opacity], and the sound effects, each timed to the
// instant it hits. Transition whooshes follow from SCENES.
const FLASHES = [[1.3, .5], [18.21, .9], [27.8, .35], [45.3, 1]];
const SFX = {
  impact: [0, 18.21, 51.5],
  pop: [19.5, 19.85, 20.15, 24.5, 25.32, 26.11, 26.81, 27.8, 28.54, 29.07, 29.88, 46.2, 48.85, 49.75, 50.61],
  message: [36.9, 37.85],
};

const DURATION = 56;
if (typeof module !== 'undefined') module.exports = { CLIPS, SCENES, SFX, DURATION };
