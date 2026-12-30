function city(time) {
  box(0, 0, 1080, 1920, 0, gradient(0, 200, 0, 1160, '#c1e7ff', '#f9fcff', '#ffd4b8'));
  circle(805 + time * 2, 640, 173, '#fff3c9');
  for (let row = 0; row < 2; row++) {
    for (let index = -1; index < 11; index++) {
      const height = 290 + 330 * Math.sin(index * 47 + row) ** 2;
      const left = index * 135 + row * 87 - 34 * Math.sin(.42 * time) * (row + 1);
      const top = 1260 - height + 110 * row;
      box(left, top, 128, height, 0, row ? '#80abda' : '#b8d9f4');
      box(left + 86, top, 42, height, 0, row ? '#6489c0' : '#9fc4e9');
      box(left + 18, top - 22, 84, 22, 0, '#a0c7ea');
      for (let floor = 20; floor < height; floor += 33) {
        box(left + 5, top + floor, 77, 13, 0, '#ffffff7a');
        box(left + 91, top + floor, 30, 13, 0, '#234a8733');
      }
    }
  }
  path('M0 80H420L0 910ZM1080 0V480L560 1290H410Z', '#ffffff42');
  for (const left of [113, 895]) box(left, 0, 22, 1330, 0, '#fffc');
  box(0, 1150, 1080, 42, 0, '#d0e9ff');
}

function portrait(time, happy) {
  const skin = '#ca7548', light = '#eea06e', shade = '#934535', hair = '#141932';
  path('M-96 65L98 43L109 228L11 308L-104 203Z', skin);
  path('M-33 147L99 39L105 174L34 249Z', shade);
  const nod = .028 * Math.sin(time * 2.5) + (happy ? -.06 : .065);
  layer(0, 0, 1, nod, () => {
    path('M-144 17Q-194-138-129-175Q-50-242 72-195Q165-178 141-34L103 102L-99 105Z', hair);
    path('M-125-55Q-116-185 32-170Q137-158 132-40L145 47Q139 166 64 179Q-31 188-98 89Z', light);
    path('M-118-49Q-79-114 3-116L-14 5L-45 48L47 161L-108 94Z', skin);
    path('M-122 26Q-162-10-182-116L-163-111Q-179-174-113-199Q-70-256 52-230Q148-203 162-243Q198-169 128-139Q77-107-19-119Q-96-130-88-55L-100 21Z', hair);
    path('M-156-117Q-151-177-72-188Q6-201 76-177Q-81-201-156-117M-56-145Q73-139 154-193Q104-118-56-145', '#303862');
    path('M-102 27C-150-33-177 5-149 55Q-129 87-97 73', skin);
    line('M-141 26Q-126 17-119 49', shade, 7);
    path('M-105 5L-89-13Q-70 73 24 89Q83 66 125 88L143 30Q156 161 74 190Q-11 209-98 98Z', hair);
    path('M-82 57Q-48 118 25 142L-17 141L36 178Q-46 144-82 57', '#2a3151');
    path('M68-34L95 32Q88 46 59 36Z', skin);
    line('M56 37Q76 49 95 33', shade, 5);
    line(happy ? 'M-37-56Q-5-77 27-58M87-58Q106-70 128-61' : 'M-35-49L21-61M89-64L128-54', hair, 11);
    const blink = Math.abs(Math.sin(time * 1.37 + 1.6));
    for (const left of [2, 110]) {
      layer(left, -13, 1, 0, () => {
        ctx.scale(1, Math.min(1, blink * 7 + .06));
        path('M-24 1Q-5-18 21-1Q3 14-24 1', '#fff4dd');
        circle(6, -2, 10, hair);
        circle(9, -5, 3, white);
      });
    }
    for (const [left, width] of [[-56, 103], [78, 78]]) {
      box(left, -40, width, 68, 23, '#dcf7ff22', hair, 8);
      line(`M${left + 11} -15l12 -14`, '#fff9', 5);
    }
    line('M47-18Q63-25 78-18M-56-22L-116 9', hair, 9);
    path('M-7 91Q44 48 71 66Q97 52 132 94L80 87L70 79L57 87Z', hair);
    if (happy) path('M26 99Q68 115 111 97Q73 146 26 99', white);
    else line('M44 110Q70 96 99 105', '#ffbd8d', 6);
  });
}

function executive(time, happy) {
  const suit = gradient(-400, 80, 120, 620, '#405bd3', '#263b91', '#101c52');
  box(-367, 108, 553, 544, 106, ink);
  path('M-106 155L-321 223Q-388 240-418 406L-467 655H391L342 323Q330 254 263 225L113 155Z', suit);
  path('M-107 157L65 238L110 159L195 231L114 576L-157 260Z', '#e6f6ff');
  path('M15 228L83 228L95 264L71 296L128 470L103 568L29 431L40 290Z', '#157f99');
  path('M-110 130L59 228L-12 306L-153 193ZM98 145L61 229L122 278L141 187Z', white);
  path('M-119 147L-233 249L-153 265L-211 310L103 584ZM123 155L210 243L166 264L220 294L106 588Z', '#3d56be');
  line('M-202 310L88 562M196 311L125 518M-315 321L-307 503', '#8497eb', 3);
  path('M231 396L271 373L298 398Z', mint);
  line('M215 399H308', '#091f5f', 9);
  portrait(time, happy);
  const hand = 7 * Math.cos(time * 6);
  layer(hand, 0, 1, 0, () => {
    path('M-329 461L-95 508L-121 638L-415 638Q-469 627-451 531Q-435 461-329 461Z', '#253989');
    path('M-118 521L-72 529L-89 634H-142Z', '#eaf2ff');
    path('M-87 546L10 520Q58 521 101 593L84 624H-103Z', '#e29361');
    line('M-13 563L52 584M-15 586L45 603', '#a0513b', 5);
    layer(-126, 574, 1, .21, () => {
      box(-21, -61, 42, 119, 9, ink);
      circle(0, 0, 36, ink, '#efb262', 8);
      line('M-2-21V0L16 5', white, 4);
    });
  });
}

function office(time, happy = false) {
  city(time);
  const zoom = .98 + .035 * Math.sin(time * .95);
  layer(540, 960, zoom, 0, () => {
    layer(-92, -231 + Math.sin(time * 3) * 3, 1.04, 0, () => executive(time, happy));
    box(-620, 424, 1240, 560, 0, gradient(0, 424, 0, 633, '#637dba', ink));
    path('M-39 407L28 99Q33 75 60 75H537Q564 75 558 100L488 408Z', gradient(85, 71, 383, 427, '#f1f8ff', '#abbfe2'), '#e3efff', 5);
    box(-171, 402, 662, 24, 11, '#d3def6');
    layer(269, 247, 1, .05, () => ctx.drawImage(mark, -50, -50, 100, 100));
    line('M-486 134V422', '#b3c3df', 7);
    circle(-486, 127, 10, '#ffcb85');
    path('M-483 144Q-439 126-404 145T-326 146V240Q-368 256-404 240T-483 238Z', '#00735c');
    circle(-416, 188, 30, '#f13a49');
    box(-536, 407, 100, 21, 9, ink);
  });
}
