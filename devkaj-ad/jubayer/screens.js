function browser(draw) {
  clip(0, 0, 1000, 760, 23, () => {
    rect(0, 0, 1000, 760, '#fafaf8');
    rect(0, 0, 1000, 52, '#e4e6e2');
    ['#758780', '#96a49b', '#b1beb6'].forEach((color, index) => rect(20 + index * 22, 20, 12, 12, color, 6));
    rect(230, 9, 540, 34, white, 9);
    label('Forma   /   Interior Studio', 500, 33, 18, dark, 'Space', 500, 'center');
    draw();
  });
}

function portfolio(time, reveal = 1, theme = 0) {
  browser(() => {
    rect(42, 93, 160, 38, '#d3d7d3');
    for (let index = 0; index < 3; index++) {
      rect(521 + 147 * index, 100, 112, 21, '#d3d7d3');
      rect(42 + index * 315, 619, 285, 110, '#e0e5df');
    }
    rect(42, 166, 916, 411, '#e3e9e5');
    line(42, 166, 958, 577, '#a0b2aa');
    line(42, 577, 958, 166, '#a0b2aa');
    clip(0, 52, 1000 * reveal, 708, 0, () => {
      const base = theme ? '#102f25' : '#faf7ef', text = theme ? paper : dark;
      rect(0, 52, 1000, 708, base);
      label('Forma®', 41, 127, 54, text, 'Space', 700);
      label('Projects          Studio          Contact', 948, 117, 24, text, 'Space', 500, 'right');
      photo('lounge', 40, 165, 920, 410, 1.04 + .04 * Math.sin(time * 2));
      rect(40, 165, 920, 410, gradient(40, 165, 866, 165, '#150f09cf', '#150f0900'));
      label('Spaces to', 82, 324, 84, paper, 'Georgia', 400);
      label('live in.', 82, 404, 84, paper, 'Georgia', 400);
      rect(85, 455, 244, 62, theme ? mint : paper, 2);
      label('Book a visit    ↗', 111, 496, 26, dark);
      label('Selected work', 40, 650, 40, text, 'Georgia', 400);
      label('01  /  03', 955, 644, 20, text, 'Space', 500, 'right');
      ['stairs', 'studio', 'loft'].forEach((name, index) => photo(name, 40 + 312 * index, 680, 296, 140));
    });
    if (reveal > 0 && reveal < 1) line(reveal * 1000, 52, reveal * 1000, 760, '#20bc84', 6);
  });
}

function handset(draw) {
  const metal = gradient(0, 0, 420, 920, '#373836', '#f5f6f3', '#727572', '#0d0d0d', '#e4e5e2', '#353c39');
  rect(-20, 176, 8, 76, '#979b96', 4);
  rect(-20, 273, 8, 76, '#979b96', 4);
  rect(430, 218, 8, 95, '#979b96', 4);
  rect(-16, -16, 452, 932, metal, 73);
  rect(-12, -12, 444, 924, '#090b0a', 70);
  clip(0, 0, 420, 900, 59, () => {
    rect(0, 0, 420, 900, '#fbfaf6');
    draw();
    rect(150, 12, 120, 33, '#040504', 20);
    rect(247, 21, 14, 14, '#142125', 7);
    rect(133, 876, 154, 6, dark, 4);
  });
}

function mobileSite(time, booking = 0) {
  handset(() => {
    label('Forma®', 25, 103, 42, dark, 'Space', 700);
    line(352, 79, 395, 79, dark, 3);
    line(352, 91, 395, 91, dark, 3);
    const offset = 250 * smooth(time, 22.55, 1.36);
    clip(0, 137, 420, 721, 0, () => {
      photo('lounge', 0, 137 - offset, 420, 528, 1.1);
      rect(0, 137 - offset, 420, 528, gradient(0, 355 - offset, 0, 666 - offset, '#090a0900', '#090a09cc'));
      label('Spaces to', 23, 500 - offset, 62, paper, 'Georgia', 400);
      label('live in.', 23, 560 - offset, 62, paper, 'Georgia', 400);
      label('Book a visit   ↗', 26, 621 - offset, 22);
      label('Selected work', 24, 737 - offset, 39, dark, 'Georgia', 400);
      photo('stairs', 24, 778 - offset, 372, 265);
      label('Banani Residence', 24, 1080 - offset, 22, dark);
    });
    if (booking > 0) pose(0, (1 - booking) * 680, 1, 0, () => {
      rect(0, 224, 420, 676, white, 32);
      label('Book a visit', 28, 306, 49, dark, 'Georgia', 400);
      label('Select a date', 28, 372, 22, dark);
      const selected = time > 26.68;
      ['12','13','14','15'].forEach((day, index) => {
        const left = 28 + index * 94;
        rect(left, 399, 81, 84, index === 2 && selected ? mint : '#e4e9e3', 11);
        label(day, left + 40, 452, 27, dark, 'Space', 600, 'center');
      });
      label('Available times', 28, 557, 22, dark);
      ['10:00 AM', '11:30 AM', '03:00 PM'].forEach((hour, index) => {
        const left = 28 + index * 125;
        rect(left, 585, 114, 58, index === 1 && time > 27 ? mint : '#e4e9e3', 10);
        label(hour, left + 57, 622, 19, dark, 'Space', 600, 'center');
      });
      const booked = time > 27.39;
      rect(27, 716, 366, 81, booked ? mint : dark, 12);
      label(booked ? 'Visit confirmed' : 'Confirm booking', 210, 766, 25, booked ? dark : white, 'Space', 600, 'center');
    });
  });
}

function schedule(time) {
  const amount = ease(time, 0, 1.12);
  rect(0, 0, 1000, 760, '#f4f6f5', 30);
  rect(0, 0, 1000, 103, dark, [30, 30, 0, 0]);
  label('Forma®', 39, 70, 45);
  label('Workspace      /      Projects      /      Timeline', 278, 63, 24, '#c9d8d1');
  rect(899, 23, 57, 57, mint, 30);
  label('FK', 928, 60, 23, dark, 'Space', 700, 'center');
  label('Project timeline', 38, 201, 57, dark);
  rect(763, 145, 200, 65, '#0d503e', 13);
  label('+  New task', 790, 187, 25);
  photo('loft', 39, 246, 102, 86);
  label('Gulshan Residence', 166, 284, 36, dark);
  label('INTERIOR DESIGN    /    DHAKA', 169, 322, 19, '#556f65');
  label(`${Math.round(72 * amount)}%`, 950, 305, 53, '#145440', 'Space', 500, 'right');
  line(39, 365, 961, 365, '#d4deda');
  for (let index = 0; index < 5; index++) {
    const left = 320 + index * 130;
    label(`W0${index + 1}`, left + 41, 415, 21, '#56736b');
    line(left, 434, left, 718, '#dae1df');
  }
  ['Site survey', 'Concept', 'Approval', 'Installation'].forEach((item, index) => {
    const top = 446 + index * 70;
    label(item, 40, top + 33, 26, dark);
    const length = [141, 260, 159, 183][index] * ease(time, index * .14, .66);
    rect(324 + index * 143, top, length, 48, ['#9ae3bf', '#204b40', '#83d5d3', '#d9caa6'][index], 10);
  });
  line(328 + 398 * amount, 430, 328 + 398 * amount, 725, '#429175', 3);
}

function approval(time) {
  handset(() => {
    photo('loft', 0, 0, 420, 360, 1.17 - .09 * ease(time, .2, 1.9));
    rect(0, 0, 420, 360, gradient(0, 0, 0, 360, '#0006', '#0000', '#000b'));
    label('Forma®', 24, 90, 29);
    label('Gulshan Residence', 21, 321, 37);
    label('Design review', 28, 433, 42, dark);
    label('PROJECT STAGES', 30, 484, 17, '#658477');
    ['Site survey', 'Concept design', 'Client approval'].forEach((task, index) => {
      const top = 530 + index * 70;
      const done = index < 2 || time > 1.73;
      rect(28, top - 19, 34, 34, done ? '#1c6049' : '#d3dfda', 17);
      if (done) {
        line(37, top - 1, 43, top + 5, white, 3);
        line(43, top + 5, 54, top - 9, white, 3);
      }
      label(task, 82, top + 7, 25, dark);
      line(30, top + 32, 389, top + 32, '#e0e6e1');
    });
    rect(27, 757, 366, 76, time > 1.73 ? mint : dark, 12);
    label(time > 1.73 ? 'Design approved' : 'Approve design', 210, 804, 25, time > 1.73 ? dark : white, 'Space', 600, 'center');
  });
}
