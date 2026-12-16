// scenes.js — the four postcards. Each scene paints itself onto a 560x420
// canvas; paint(ctx, on) draws the original when on() is always false and
// the twin when on(id) reports which differences are active. Every pool
// entry mirrors a spot the painter actually changes.

import { skyWash, disc, oval, box, roundBox, poly, stroke, ring, cloud, sparkle, pine, glow, seededDots } from './brush.js';

/* ------------------------------------------------------------------ */
/* 1. Alpine Lodge — a snowy morning in the mountains                  */
/* ------------------------------------------------------------------ */

function paintAlpine(ctx, on) {
  skyWash(ctx, [[0, '#a8d4f0'], [0.55, '#d8ecfa'], [1, '#fdf3e0']]);
  // sun with a warm halo
  glow(ctx, 478, 58, 74, 'rgba(255,214,120,0.55)');
  disc(ctx, 478, 58, 25, '#ffd76e');
  disc(ctx, 478, 58, 19, '#ffe9a3');
  cloud(ctx, 108, 52, 1, 'rgba(255,255,255,0.92)');
  cloud(ctx, on('cloud') ? 336 : 302, 36, 0.8, 'rgba(255,255,255,0.85)');

  // far peaks, then nearer ridge
  poly(ctx, [[-10, 250], [90, 128], [170, 216], [262, 108], [352, 222], [438, 138], [570, 252], [570, 330], [-10, 330]], '#8fb4d6');
  poly(ctx, [[262, 108], [292, 146], [272, 140], [258, 152], [238, 140]], '#ffffff');
  poly(ctx, [[90, 128], [114, 158], [96, 152], [84, 162], [68, 152]], '#ffffff');
  poly(ctx, [[438, 138], [460, 164], [444, 158], [434, 168], [420, 158]], '#ffffff');
  if (!on('peakflag')) {
    stroke(ctx, [[392, 176], [392, 156]], '#5b463a', 2.5);
    poly(ctx, [[392, 156], [406, 160], [392, 165]], '#e4572e');
  }
  poly(ctx, [[-10, 300], [120, 226], [250, 292], [392, 232], [570, 302], [570, 360], [-10, 360]], '#b9d6ee');

  // ski lift: cable, towers, chairs
  stroke(ctx, [[-6, 158], [566, 100]], '#5b6b7a', 2);
  stroke(ctx, [[-6, 166], [566, 108]], '#5b6b7a', 1.4);
  for (const tx of [70, 512]) {
    const topY = 158 - (tx + 6) * 0.101;
    stroke(ctx, [[tx, topY + 6], [tx, 322]], '#6d7f8f', 5);
    stroke(ctx, [[tx - 16, topY + 4], [tx + 16, topY + 4]], '#6d7f8f', 4);
  }
  const chair = (cx) => {
    const cy = 158 - (cx + 6) * 0.101;
    stroke(ctx, [[cx, cy], [cx, cy + 20]], '#44586a', 3);
    roundBox(ctx, cx - 13, cy + 20, 26, 6, 3, '#e4572e');
    stroke(ctx, [[cx - 13, cy + 20], [cx - 13, cy + 8]], '#44586a', 2.5);
    disc(ctx, cx - 3, cy + 13, 5, '#f2c094');
    roundBox(ctx, cx - 8, cy + 17, 11, 9, 3, '#2e6f8e');
  };
  chair(148);
  if (!on('chair')) chair(330);
  chair(468);

  // snowy ground with drifts
  box(ctx, 0, 316, 560, 104, '#f4f9fd');
  oval(ctx, 90, 330, 150, 26, '#ffffff');
  oval(ctx, 470, 338, 160, 30, '#ffffff');
  oval(ctx, 280, 402, 300, 34, '#e8f2fa');

  // pine clusters
  const greens = ['#2e6b4f', '#35805e', '#3f9470'];
  pine(ctx, 36, 336, 118, greens);
  pine(ctx, 78, 344, 92, greens);
  pine(ctx, 118, 338, 70, greens);
  if (!on('pine')) pine(ctx, 494, 348, 104, greens);
  pine(ctx, 536, 342, 82, greens);
  pine(ctx, 452, 340, 58, greens);
  // snow dusting on the big pines
  for (const [px, py] of [[36, 252], [78, 282], [536, 288]]) {
    oval(ctx, px, py, 13, 5, 'rgba(255,255,255,0.85)');
  }

  // the lodge
  box(ctx, 176, 250, 168, 84, '#a9714b');
  for (let i = 0; i < 5; i++) box(ctx, 176, 262 + i * 15, 168, 3, 'rgba(90,55,30,0.35)');
  poly(ctx, [[158, 256], [260, 192], [362, 256], [344, 256], [260, 208], [176, 256]], '#7a4a30');
  poly(ctx, [[158, 256], [260, 192], [362, 256], [350, 256], [260, 200], [170, 256]], '#ffffff');
  // chimney and smoke
  box(ctx, 312, 196, 20, 34, '#8d8d94');
  box(ctx, 308, 192, 28, 8, '#6f6f76');
  if (!on('smoke')) {
    oval(ctx, 324, 178, 11, 8, 'rgba(255,255,255,0.9)');
    oval(ctx, 334, 162, 15, 10, 'rgba(255,255,255,0.75)');
    oval(ctx, 348, 144, 20, 13, 'rgba(255,255,255,0.55)');
  }
  // flag on the roof peak
  stroke(ctx, [[260, 196], [260, 172]], '#5b463a', 3);
  poly(ctx, [[260, 172], [284, 178], [260, 186]], on('flag') ? '#2e6f8e' : '#e4572e');
  // bird on the roof slope
  if (!on('bird')) {
    oval(ctx, 222, 216, 9, 6.5, '#4a7fb5', -0.4);
    disc(ctx, 230, 211, 4.6, '#5b93c9');
    poly(ctx, [[234, 211], [240, 213], [234, 215]], '#f2a541');
    disc(ctx, 231, 210, 1.3, '#22303c');
  }
  // icicles under the eaves
  if (!on('icicles')) {
    for (const ix of [188, 202, 216, 306, 320, 334]) {
      poly(ctx, [[ix, 254], [ix + 6, 254], [ix + 3, 254 + 12 + (ix % 3) * 4]], 'rgba(190,225,250,0.95)');
    }
  }
  // windows, one of them goes dark in the twin
  const windowPane = (wx, lit) => {
    roundBox(ctx, wx - 15, 262, 30, 32, 4, '#6d452a');
    roundBox(ctx, wx - 11, 266, 22, 24, 3, lit ? '#ffd76e' : '#3d4a57');
    stroke(ctx, [[wx, 266], [wx, 290]], '#6d452a', 2.5);
    stroke(ctx, [[wx - 11, 278], [wx + 11, 278]], '#6d452a', 2.5);
    if (lit) glow(ctx, wx, 278, 30, 'rgba(255,205,100,0.35)');
  };
  windowPane(206, true);
  windowPane(314, !on('window'));
  // door, wreath, lantern
  roundBox(ctx, 244, 282, 34, 52, 5, '#6d452a');
  roundBox(ctx, 249, 287, 24, 42, 4, '#7f5433');
  disc(ctx, 270, 310, 2.6, '#f2c14e');
  if (!on('wreath')) {
    ring(ctx, 261, 298, 8, '#2e7d4f', 4.5);
    disc(ctx, 255, 292, 2.4, '#e4572e');
    disc(ctx, 267, 292, 2.4, '#e4572e');
    disc(ctx, 261, 305, 2.4, '#f2c14e');
  }
  stroke(ctx, [[234, 262], [234, 272]], '#44586a', 2.5);
  roundBox(ctx, 227, 272, 14, 18, 3, '#44586a');
  roundBox(ctx, 230, 275, 8, 12, 2, on('lantern') ? '#8a97a3' : '#ffd76e');
  if (!on('lantern')) glow(ctx, 234, 281, 26, 'rgba(255,205,100,0.5)');

  // wood pile beside the lodge
  const logs = on('woodpile') ? 5 : 6;
  const logAt = [[356, 326], [372, 326], [388, 326], [364, 314], [380, 314], [372, 302]];
  for (let i = 0; i < logs; i++) {
    disc(ctx, logAt[i][0], logAt[i][1], 8, '#c98d5a');
    ring(ctx, logAt[i][0], logAt[i][1], 4.5, '#a9714b', 1.6);
  }

  // sled leaning in the snow
  const sledColor = on('sled') ? '#2e8e6f' : '#d84a3a';
  stroke(ctx, [[92, 362], [152, 362]], '#8a5a38', 4);
  stroke(ctx, [[152, 362], [160, 352]], '#8a5a38', 4);
  for (let i = 0; i < 4; i++) roundBox(ctx, 96 + i * 14, 346, 11, 6, 2, sledColor);
  stroke(ctx, [[100, 352], [100, 362]], '#8a5a38', 3);
  stroke(ctx, [[146, 352], [146, 362]], '#8a5a38', 3);

  // snowman with scarf and carrot nose
  disc(ctx, 428, 340, 27, '#ffffff');
  disc(ctx, 428, 308, 20, '#ffffff');
  disc(ctx, 428, 282, 15, '#ffffff');
  oval(ctx, 428, 352, 30, 7, 'rgba(170,205,235,0.5)');
  disc(ctx, 423, 279, 2, '#22303c');
  disc(ctx, 433, 279, 2, '#22303c');
  poly(ctx, [[440, 282], [440 + (on('nose') ? 9 : 20), 285], [440, 288]], '#f07f2e');
  if (!on('scarf')) {
    roundBox(ctx, 412, 293, 32, 9, 4, '#d84a3a');
    roundBox(ctx, 436, 300, 9, 20, 3, '#d84a3a');
    box(ctx, 436, 314, 9, 3, '#f6e3c8');
  }
  disc(ctx, 428, 306, 2.4, '#22303c');
  disc(ctx, 428, 318, 2.4, '#22303c');
  stroke(ctx, [[410, 306], [388, 290]], '#6b4632', 3.5);
  stroke(ctx, [[446, 306], [468, 288]], '#6b4632', 3.5);

  // fence and footprints
  for (let fx = 16; fx < 560; fx += 34) {
    if (fx > 160 && fx < 370) continue;
    box(ctx, fx, 366, 5, 26, '#9a6b45');
    poly(ctx, [[fx - 1, 366], [fx + 6, 366], [fx + 2.5, 359]], '#9a6b45');
  }
  stroke(ctx, [[8, 376], [158, 376]], '#9a6b45', 3.5);
  stroke(ctx, [[372, 376], [552, 376]], '#9a6b45', 3.5);
  if (!on('footprints')) {
    for (let i = 0; i < 6; i++) {
      oval(ctx, 268 + i * 13, 356 + (i % 2) * 9, 5, 3, 'rgba(160,195,228,0.8)', 0.5);
    }
  }

  // falling snow speckle
  for (const d of seededDots(41, 70, { x: 4, y: 4, w: 552, h: 380 })) {
    disc(ctx, d.x, d.y, d.r, `rgba(255,255,255,${0.5 * d.a})`);
  }
}

const alpinePool = [
  { id: 'smoke', tier: 1, x: 334, y: 162, r: 32, label: 'The chimney smoke is gone' },
  { id: 'flag', tier: 1, x: 272, y: 179, r: 20, label: 'The lodge flag changed colour' },
  { id: 'scarf', tier: 1, x: 428, y: 300, r: 22, label: "The snowman's scarf vanished" },
  { id: 'window', tier: 2, x: 314, y: 278, r: 22, label: 'A lodge window went dark' },
  { id: 'chair', tier: 2, x: 330, y: 140, r: 26, label: 'A ski-lift chair is missing' },
  { id: 'pine', tier: 2, x: 494, y: 302, r: 32, label: 'A pine tree disappeared' },
  { id: 'sled', tier: 2, x: 124, y: 354, r: 30, label: 'The sled changed colour' },
  { id: 'wreath', tier: 2, x: 261, y: 298, r: 18, label: 'The door wreath is gone' },
  { id: 'nose', tier: 2, x: 450, y: 285, r: 16, label: "The snowman's carrot nose shrank" },
  { id: 'cloud', tier: 3, x: 318, y: 36, r: 36, label: 'A cloud drifted sideways' },
  { id: 'icicles', tier: 3, x: 206, y: 262, r: 24, label: 'The icicles melted away' },
  { id: 'footprints', tier: 3, x: 300, y: 362, r: 32, label: 'The footprints in the snow vanished' },
  { id: 'bird', tier: 3, x: 228, y: 213, r: 17, label: 'The roof bird flew off' },
  { id: 'woodpile', tier: 3, x: 372, y: 314, r: 24, label: 'A log is missing from the pile' },
  { id: 'peakflag', tier: 3, x: 398, y: 162, r: 17, label: 'The tiny summit flag is gone' },
  { id: 'lantern', tier: 3, x: 234, y: 281, r: 19, label: 'The door lantern lost its glow' },
];

/* ------------------------------------------------------------------ */
/* 2. Coral Reef — a sunlit lagoon floor                               */
/* ------------------------------------------------------------------ */

function paintReef(ctx, on) {
  skyWash(ctx, [[0, '#3fb6c9'], [0.45, '#1d8aa8'], [1, '#0f5f83']]);
  // sun shafts slanting through the water
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#fff6cf';
  const rays = on('rays') ? [[60, 150], [330, 430], [470, 560]] : [[60, 150], [190, 300], [330, 430], [470, 560]];
  for (const [rx, rw] of rays) {
    poly(ctx, [[rx, 0], [rx + 44, 0], [rx + rw - 60, 420], [rx + rw - 150, 420]], '#fff6cf');
  }
  ctx.restore();
  glow(ctx, 280, -30, 320, 'rgba(255,246,207,0.35)');

  // distant reef silhouettes
  poly(ctx, [[-10, 420], [-10, 300], [60, 262], [130, 306], [210, 420]], 'rgba(13,84,110,0.55)');
  poly(ctx, [[570, 420], [570, 288], [496, 250], [430, 308], [380, 420]], 'rgba(13,84,110,0.5)');

  // sandy floor
  poly(ctx, [[0, 368], [140, 354], [320, 364], [470, 352], [560, 364], [560, 420], [0, 420]], '#ecd9a8');
  oval(ctx, 150, 396, 170, 22, '#f4e5ba');
  oval(ctx, 440, 402, 170, 24, '#e2cb92');
  for (const d of seededDots(97, 46, { x: 6, y: 366, w: 548, h: 48 })) {
    disc(ctx, d.x, d.y, d.r * 0.8, `rgba(190,160,105,${0.5 * d.a})`);
  }

  // rocks
  const rock = (x, y, w, h, c) => {
    oval(ctx, x, y, w, h, c);
    oval(ctx, x - w * 0.3, y - h * 0.4, w * 0.55, h * 0.6, c);
  };
  rock(66, 356, 46, 24, '#7d8b96');
  rock(512, 350, 52, 28, '#71828e');
  rock(330, 366, 34, 16, '#8795a0');

  // seaweed fronds swaying from the floor
  const weed = (x, h, c) => {
    for (let i = -1; i <= 1; i++) {
      const sway = i * 9;
      stroke(ctx, [[x + i * 8, 384], [x + i * 8 + sway, 384 - h * 0.55], [x + i * 8 - sway * 0.4, 384 - h]], c, 6);
    }
  };
  weed(36, 96, '#2e9e6b');
  weed(520, on('seaweed') ? 128 : 92, '#27915f');
  weed(168, 64, '#35b57a');

  // pink staghorn coral, left
  const staghorn = (x, y, c) => {
    const branch = (bx, by, ang, len, w) => {
      const ex = bx + Math.cos(ang) * len;
      const ey = by + Math.sin(ang) * len;
      stroke(ctx, [[bx, by], [ex, ey]], c, w);
      disc(ctx, ex, ey, w * 0.62, c);
      if (len > 16) {
        branch(ex, ey, ang - 0.5, len * 0.68, w * 0.72);
        branch(ex, ey, ang + 0.42, len * 0.62, w * 0.72);
      }
    };
    branch(x, y, -Math.PI / 2, 34, 9);
    branch(x - 14, y, -Math.PI / 2 - 0.35, 26, 7);
    branch(x + 14, y, -Math.PI / 2 + 0.35, 26, 7);
  };
  staghorn(78, 372, '#f28bb4');
  // orange sea fan (changes colour in the twin)
  const fanColor = on('fan') ? '#9b7ede' : '#f59a4e';
  for (let i = 0; i < 7; i++) {
    const ang = -Math.PI / 2 + (i - 3) * 0.24;
    stroke(ctx, [[150, 376], [150 + Math.cos(ang) * 52, 376 + Math.sin(ang) * 52]], fanColor, 4);
  }
  for (const rr of [20, 34, 48]) {
    ctx.strokeStyle = fanColor;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(150, 376, rr, Math.PI * 1.18, Math.PI * 1.82);
    ctx.stroke();
  }
  // purple brain coral
  if (!on('brain')) {
    oval(ctx, 470, 352, 34, 24, '#9b7ede');
    for (const [bx, by, br] of [[452, 344, 12], [474, 338, 14], [490, 350, 11], [462, 358, 10]]) {
      ring(ctx, bx, by, br * 0.55, '#7c5cc4', 2.6);
    }
  }
  // anemone with its clownfish
  for (let i = 0; i < 9; i++) {
    const ax = 226 + i * 6;
    stroke(ctx, [[ax, 376], [ax + (i - 4) * 2.4, 352]], '#f6a5c0', 5);
    disc(ctx, ax + (i - 4) * 2.4, 350, 3.6, '#ffd1e0');
  }
  oval(ctx, 250, 380, 30, 10, '#e58bb0');
  const fish = (x, y, s, body, fin, flip = 1) => {
    oval(ctx, x, y, 15 * s, 8.5 * s, body);
    poly(ctx, [[x - 13 * s * flip, y], [x - 24 * s * flip, y - 8 * s], [x - 24 * s * flip, y + 8 * s]], fin);
    poly(ctx, [[x - 2 * s, y - 7 * s], [x + 5 * s, y - 13 * s], [x + 7 * s, y - 6 * s]], fin);
    disc(ctx, x + 9 * s * flip, y - 2 * s, 1.9 * s, '#17323e');
  };
  if (!on('clownfish')) {
    fish(250, 340, 0.85, '#f5822e', '#f5822e');
    box(ctx, 246, 333, 5, 14, '#ffffff');
    box(ctx, 256, 334, 4, 12, '#ffffff');
  }

  // treasure chest, lid open on gold (snapped shut in the twin)
  roundBox(ctx, 362, 348, 62, 34, 5, '#8a5a33');
  box(ctx, 362, 362, 62, 5, '#6d452a');
  roundBox(ctx, 386, 356, 14, 16, 3, '#f2c14e');
  disc(ctx, 393, 363, 3, '#8a5a33');
  if (!on('chest')) {
    poly(ctx, [[362, 350], [356, 322], [414, 314], [424, 348]], '#a9714b');
    poly(ctx, [[362, 350], [424, 348], [420, 338], [366, 340]], '#f2c14e');
    for (const [gx, gy] of [[378, 340], [394, 336], [408, 341], [386, 344], [402, 345]]) {
      disc(ctx, gx, gy, 4.5, '#ffd76e');
    }
    glow(ctx, 393, 338, 40, 'rgba(255,215,110,0.45)');
    sparkle(ctx, 372, 326, 7, '#fff3c4');
    sparkle(ctx, 414, 322, 6, '#fff3c4');
  } else {
    poly(ctx, [[362, 350], [368, 332], [418, 332], [424, 350]], '#a9714b');
    box(ctx, 362, 346, 62, 5, '#6d452a');
  }

  // old anchor half-buried on the right
  if (!on('anchor')) {
    stroke(ctx, [[500, 330], [500, 384]], '#5d6b76', 7);
    ring(ctx, 500, 324, 8, '#5d6b76', 4);
    stroke(ctx, [[478, 342], [522, 342]], '#5d6b76', 6);
    ctx.strokeStyle = '#5d6b76';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(500, 366, 26, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
    poly(ctx, [[472, 378], [462, 362], [484, 364]], '#5d6b76');
    poly(ctx, [[528, 378], [538, 362], [516, 364]], '#5d6b76');
  }

  // turtle cruising across the top
  const shell = on('turtle') ? '#8e6fc9' : '#3e9e6b';
  oval(ctx, 330, 122, 40, 24, shell);
  oval(ctx, 330, 116, 30, 17, on('turtle') ? '#a98bd8' : '#57b57f');
  for (const [tx, ty] of [[312, 112], [332, 106], [350, 114], [322, 124], [342, 124]]) {
    ring(ctx, tx, ty, 6.5, 'rgba(20,70,45,0.45)', 2.2);
  }
  disc(ctx, 376, 116, 10, '#7cc79a');
  disc(ctx, 379, 113, 1.8, '#17323e');
  oval(ctx, 306, 142, 15, 7, '#7cc79a', 0.7);
  oval(ctx, 356, 144, 15, 7, '#7cc79a', -0.6);
  oval(ctx, 296, 104, 12, 6, '#8fd0a8', -0.7);

  // jellyfish drifting left
  const jelly = on('jelly') ? '#7ec8f2' : '#f28bb4';
  ctx.fillStyle = jelly;
  ctx.beginPath();
  ctx.arc(120, 108, 26, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  oval(ctx, 120, 108, 26, 7, jelly);
  disc(ctx, 108, 94, 4, 'rgba(255,255,255,0.65)');
  disc(ctx, 128, 88, 3, 'rgba(255,255,255,0.55)');
  for (let i = 0; i < 5; i++) {
    const jx = 102 + i * 9;
    stroke(ctx, [[jx, 112], [jx + (i % 2 ? 5 : -5), 132], [jx, 150]], jelly, 3.4);
  }

  // a school of little silver fish
  const schoolAt = [[196, 176], [224, 162], [252, 174], [280, 160], [306, 176], [238, 192], [272, 190]];
  schoolAt.forEach(([fx, fy], i) => {
    if (on('school') && i === 3) return;
    fish(fx, fy, 0.62, '#cfe8f2', '#8fc3d9');
  });
  // one blue fish that turns around in the twin
  fish(420, 182, 0.9, '#3e7fd9', '#2e5fa3', on('bluefish') ? -1 : 1);
  fish(92, 216, 0.8, '#f2c14e', '#e09a2e');
  fish(486, 150, 0.7, '#f28b6b', '#d96b4a', -1);

  // bubbles rising from the rocks
  if (!on('bubbles')) {
    for (let i = 0; i < 7; i++) {
      const bx = 452 + Math.sin(i * 1.7) * 7;
      const by = 318 - i * 24;
      ring(ctx, bx, by, 3.5 + (i % 3) * 1.6, 'rgba(255,255,255,0.75)', 1.8);
      disc(ctx, bx - 1.6, by - 1.8, 1.3, 'rgba(255,255,255,0.9)');
    }
  }
  for (const d of seededDots(53, 34, { x: 8, y: 10, w: 544, h: 300 })) {
    ring(ctx, d.x, d.y, d.r + 1, `rgba(255,255,255,${0.35 * d.a})`, 1.2);
  }

  // starfish, shells, clam, crab on the sand
  if (!on('starfish')) {
    ctx.save();
    ctx.translate(190, 386);
    ctx.rotate(0.4);
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2 - Math.PI / 2;
      oval(ctx, Math.cos(ang) * 10, Math.sin(ang) * 10, 11, 5.5, '#f59a4e', ang);
    }
    disc(ctx, 0, 0, 7, '#f7b267');
    ctx.restore();
  }
  const shellAt = (x, y, c) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y, 11, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    for (let i = -2; i <= 2; i++) stroke(ctx, [[x, y], [x + i * 5, y - 10]], 'rgba(160,110,80,0.6)', 1.6);
  };
  if (!on('shell')) shellAt(140, 400, '#f6d8c3');
  shellAt(528, 398, '#eec9d8');
  // clam with a pearl, closed in the twin
  oval(ctx, 300, 394, 20, 9, '#b089c9');
  if (!on('clam')) {
    oval(ctx, 300, 380, 20, 9, '#c9a3dd', -0.35);
    disc(ctx, 300, 388, 6, '#ffffff');
    disc(ctx, 298, 386, 2, '#ffe9f4');
    glow(ctx, 300, 388, 20, 'rgba(255,240,250,0.6)');
  } else {
    oval(ctx, 300, 388, 20, 9, '#c9a3dd');
  }
  if (!on('crab')) {
    oval(ctx, 96, 394, 14, 9, '#e4572e');
    disc(ctx, 90, 384, 3.4, '#e4572e');
    disc(ctx, 102, 384, 3.4, '#e4572e');
    disc(ctx, 90, 383, 1.4, '#17323e');
    disc(ctx, 102, 383, 1.4, '#17323e');
    disc(ctx, 76, 388, 6.5, '#f07f4e');
    disc(ctx, 116, 388, 6.5, '#f07f4e');
    for (const lx of [84, 92, 100, 108]) stroke(ctx, [[lx, 400], [lx - 6, 408]], '#c94a26', 2.6);
  }
}

const reefPool = [
  { id: 'turtle', tier: 1, x: 330, y: 120, r: 36, label: "The turtle's shell changed colour" },
  { id: 'chest', tier: 1, x: 393, y: 342, r: 32, label: 'The treasure chest snapped shut' },
  { id: 'jelly', tier: 1, x: 120, y: 112, r: 30, label: 'The jellyfish changed colour' },
  { id: 'starfish', tier: 2, x: 190, y: 386, r: 21, label: 'The starfish is gone' },
  { id: 'school', tier: 2, x: 280, y: 160, r: 24, label: 'A fish left the school' },
  { id: 'fan', tier: 2, x: 150, y: 342, r: 30, label: 'The sea fan changed colour' },
  { id: 'anchor', tier: 2, x: 500, y: 358, r: 30, label: 'The old anchor vanished' },
  { id: 'bubbles', tier: 2, x: 452, y: 240, r: 28, label: 'The bubble column stopped' },
  { id: 'brain', tier: 2, x: 470, y: 350, r: 30, label: 'The purple brain coral is missing' },
  { id: 'clam', tier: 3, x: 300, y: 388, r: 21, label: 'The clam closed over its pearl' },
  { id: 'seaweed', tier: 3, x: 520, y: 300, r: 30, label: 'The seaweed grew taller' },
  { id: 'bluefish', tier: 3, x: 420, y: 182, r: 20, label: 'The little blue fish turned around' },
  { id: 'clownfish', tier: 3, x: 250, y: 340, r: 20, label: 'The clownfish left its anemone' },
  { id: 'rays', tier: 3, x: 238, y: 70, r: 42, label: 'A shaft of sunlight vanished' },
  { id: 'crab', tier: 3, x: 96, y: 394, r: 20, label: 'The crab scuttled away' },
  { id: 'shell', tier: 3, x: 140, y: 396, r: 17, label: 'A shell on the sand vanished' },
];

/* ------------------------------------------------------------------ */
/* 3. Cherry Temple — spring morning by the pond                       */
/* ------------------------------------------------------------------ */

function paintTemple(ctx, on) {
  skyWash(ctx, [[0, '#bfe0f4'], [0.5, '#fdeeda'], [1, '#ffe4d6']]);
  glow(ctx, 84, 60, 90, 'rgba(255,220,160,0.5)');
  disc(ctx, 84, 60, 24, '#ffdf8e');
  cloud(ctx, 430, 46, 0.9, 'rgba(255,255,255,0.9)');
  cloud(ctx, 190, 34, 0.65, 'rgba(255,255,255,0.8)');

  // the great mountain behind, snow cap shrinks in the twin
  poly(ctx, [[120, 300], [280, 92], [440, 300]], '#7d9cc4');
  poly(ctx, [[120, 300], [280, 92], [330, 300]], '#8fb0d4');
  if (!on('snowcap')) {
    poly(ctx, [[280, 92], [316, 138], [296, 130], [282, 144], [264, 130], [244, 138]], '#ffffff');
  } else {
    poly(ctx, [[280, 92], [300, 118], [288, 112], [280, 122], [270, 112], [260, 118]], '#ffffff');
  }
  poly(ctx, [[-10, 320], [90, 252], [210, 320]], '#9db98a');
  poly(ctx, [[350, 320], [470, 246], [570, 320]], '#93ae7e');

  // crane crossing the sky
  if (!on('crane')) {
    oval(ctx, 350, 86, 17, 7, '#ffffff', -0.12);
    stroke(ctx, [[338, 82], [314, 66]], '#ffffff', 6);
    stroke(ctx, [[356, 80], [382, 62]], '#f2f2f2', 6);
    stroke(ctx, [[364, 84], [380, 78]], '#ffffff', 4.5);
    disc(ctx, 383, 77, 4.4, '#ffffff');
    disc(ctx, 383, 74, 2.2, '#d84a3a');
    poly(ctx, [[387, 77], [396, 79], [387, 81]], '#44586a');
    stroke(ctx, [[336, 90], [318, 100]], '#44586a', 2.4);
  }

  // ground, path and pond
  box(ctx, 0, 306, 560, 114, '#a8c68f');
  oval(ctx, 120, 330, 190, 30, '#b7d29c');
  oval(ctx, 470, 326, 170, 28, '#b7d29c');
  poly(ctx, [[238, 420], [292, 336], [330, 336], [360, 420]], '#e8dcc0');
  oval(ctx, 300, 392, 252, 42, '#8fd0dd');
  oval(ctx, 300, 386, 232, 34, '#a5dde8');
  for (const [rx, ry, rw] of [[150, 388, 34], [430, 398, 42], [250, 404, 28]]) {
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(rx, ry, rw, rw * 0.24, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // the gate's reflection shimmering in the pond
  if (!on('reflection')) {
    ctx.save();
    ctx.globalAlpha = 0.4;
    box(ctx, 352, 378, 10, 34, '#d84a3a');
    box(ctx, 438, 378, 10, 34, '#d84a3a');
    box(ctx, 340, 374, 120, 7, '#d84a3a');
    ctx.restore();
  }
  // koi drifting under the surface
  const koi = (x, y, c, flip = 1) => {
    oval(ctx, x, y, 17, 7, c);
    poly(ctx, [[x - 15 * flip, y], [x - 27 * flip, y - 7], [x - 27 * flip, y + 7]], c);
    disc(ctx, x + 6 * flip, y - 2, 3.4, 'rgba(255,255,255,0.75)');
  };
  koi(212, 392, '#f5822e');
  if (!on('koi')) koi(308, 402, '#ffffff', -1);
  koi(404, 384, '#f2b04e');
  // lily pads and a lotus that closes in the twin
  oval(ctx, 150, 404, 20, 7, '#5da86b');
  oval(ctx, 392, 402, 24, 8, '#5da86b');
  oval(ctx, 462, 388, 17, 6, '#6db87a');
  if (!on('lily')) {
    for (const a of [-0.7, -0.35, 0, 0.35, 0.7]) {
      oval(ctx, 392 + Math.sin(a) * 8, 392 - Math.cos(a) * 5, 5, 9, '#f6a5c0', a);
    }
    disc(ctx, 392, 392, 3.4, '#ffd76e');
  } else {
    oval(ctx, 392, 392, 5.5, 9, '#e58bb0');
  }

  // arched bridge over the pond's narrow end
  ctx.strokeStyle = '#c96f4a';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(300, 392, 86, Math.PI * 1.16, Math.PI * 1.84);
  ctx.stroke();
  ctx.strokeStyle = '#a44f2c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(300, 392, 98, Math.PI * 1.2, Math.PI * 1.8);
  ctx.stroke();
  for (let i = 0; i <= 6; i++) {
    const ang = Math.PI * (1.2 + i * 0.1);
    const bx = 300 + Math.cos(ang) * 92;
    const by = 392 + Math.sin(ang) * 92;
    stroke(ctx, [[bx, by + 8], [bx, by - 6]], '#a44f2c', 3.4);
  }

  // five-storey pagoda on the left (three tiers shown)
  const pagodaTier = (cx, topY, w, wallH) => {
    box(ctx, cx - w * 0.32, topY + 16, w * 0.64, wallH, '#f3e6d2');
    poly(ctx, [[cx - w / 2, topY + 18], [cx, topY], [cx + w / 2, topY + 18], [cx + w * 0.36, topY + 18], [cx, topY + 8], [cx - w * 0.36, topY + 18]], '#5b6b7a');
    box(ctx, cx - w * 0.32, topY + 16, w * 0.64, 4, '#c96f4a');
  };
  pagodaTier(110, 252, 118, 58);
  pagodaTier(110, 196, 96, 46);
  pagodaTier(110, 148, 74, 38);
  // pagoda windows, the middle one goes dark in the twin
  roundBox(ctx, 98, 268, 24, 30, 3, '#ffd76e');
  roundBox(ctx, 100, 216, 20, 24, 3, on('pagoda-window') ? '#4a4238' : '#ffd76e');
  roundBox(ctx, 102, 170, 16, 18, 3, '#ffd76e');
  stroke(ctx, [[110, 268], [110, 298]], '#8a5a38', 2.4);
  // golden spire
  if (!on('spire')) {
    stroke(ctx, [[110, 148], [110, 124]], '#c9962e', 3.4);
    disc(ctx, 110, 138, 4.6, '#f2c14e');
    disc(ctx, 110, 129, 3.6, '#f2c14e');
    sparkle(ctx, 110, 118, 7, '#ffd76e');
  }
  box(ctx, 66, 308, 88, 10, '#8a97a3');

  // vermilion torii gate on the right
  const gateRed = '#d84a3a';
  box(ctx, 350, 232, 13, 104, gateRed);
  box(ctx, 437, 232, 13, 104, gateRed);
  box(ctx, 350, 232, 13, 104, 'rgba(0,0,0,0.08)');
  poly(ctx, [[322, 214], [478, 214], [466, 232], [334, 232]], gateRed);
  box(ctx, 338, 246, 124, 10, gateRed);
  box(ctx, 394, 232, 12, 26, gateRed);
  // banner hanging under the top beam
  if (!on('banner')) {
    roundBox(ctx, 376, 258, 48, 34, 3, '#fdf6e9');
    box(ctx, 376, 258, 48, 6, '#2e6f8e');
    disc(ctx, 400, 278, 8, '#d84a3a');
    ring(ctx, 400, 278, 8, '#fdf6e9', 2);
  }
  // paper lanterns swinging from the beam
  const lantern = (lx) => {
    stroke(ctx, [[lx, 256], [lx, 266]], '#5b463a', 2);
    oval(ctx, lx, 278, 11, 13, '#ffb84e');
    oval(ctx, lx, 278, 6, 13, '#ffc978');
    glow(ctx, lx, 278, 24, 'rgba(255,190,90,0.4)');
  };
  if (!on('hanging')) lantern(356);
  lantern(444);

  // cherry trees in full bloom
  const cherry = (x, groundY, s, skipCluster) => {
    stroke(ctx, [[x, groundY], [x + 6 * s, groundY - 52 * s]], '#6b4632', 9 * s);
    stroke(ctx, [[x + 4 * s, groundY - 40 * s], [x - 30 * s, groundY - 72 * s]], '#6b4632', 5.5 * s);
    stroke(ctx, [[x + 5 * s, groundY - 46 * s], [x + 36 * s, groundY - 78 * s]], '#6b4632', 5.5 * s);
    const clusters = [[-34, -84, 30], [0, -104, 36], [38, -88, 30], [-14, -72, 26], [22, -66, 24]];
    clusters.forEach(([cx, cy, cr], i) => {
      if (skipCluster && i === 2) return;
      disc(ctx, x + cx * s, groundY + cy * s, cr * s, '#f9c6d8');
      disc(ctx, x + (cx - 8) * s, groundY + (cy - 8) * s, cr * 0.62 * s, '#fbd9e6');
      disc(ctx, x + (cx + 10) * s, groundY + (cy + 6) * s, cr * 0.5 * s, '#f4a9c4');
    });
  };
  cherry(52, 338, 0.92, false);
  cherry(508, 344, 1.0, on('blossom'));

  // stone lanterns flanking the path
  const stoneLantern = (x, y, lit) => {
    box(ctx, x - 4, y, 8, 26, '#9aa5ad');
    roundBox(ctx, x - 11, y - 20, 22, 20, 3, '#aab5bd');
    roundBox(ctx, x - 7, y - 16, 14, 12, 2, lit ? '#ffd76e' : '#5d6b76');
    poly(ctx, [[x - 16, y - 20], [x, y - 34], [x + 16, y - 20]], '#8a97a3');
    disc(ctx, x, y - 37, 3.6, '#8a97a3');
    if (lit) glow(ctx, x, y - 10, 28, 'rgba(255,205,100,0.45)');
  };
  stoneLantern(180, 344, !on('stone-lantern'));
  stoneLantern(462, 350, true);

  // paper parasol planted by the path
  const parasol = on('parasol') ? '#2e8e6f' : '#e4572e';
  stroke(ctx, [[320, 348], [328, 312]], '#6b4632', 3.4);
  ctx.fillStyle = parasol;
  ctx.beginPath();
  ctx.arc(328, 312, 34, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  for (let i = -2; i <= 2; i++) {
    stroke(ctx, [[328, 312], [328 + i * 15, 312 - Math.sqrt(34 * 34 - (i * 15) ** 2) + 2]], 'rgba(255,255,255,0.55)', 2);
  }
  disc(ctx, 328, 276, 3.4, '#f2c14e');

  // sign board, shrub, bamboo fence
  box(ctx, 448, 300, 6, 34, '#6b4632');
  roundBox(ctx, 434, 282, 40, 24, 3, '#fdf6e9');
  if (!on('sign')) {
    box(ctx, 441, 289, 26, 3.4, '#44586a');
    box(ctx, 441, 296, 18, 3.4, '#44586a');
  }
  oval(ctx, 150, 356, 30, 16, '#5da86b');
  oval(ctx, 136, 348, 20, 13, '#6db87a');
  const shrubFlower = on('shrub') ? '#f2c14e' : '#f28bb4';
  for (const [sx, sy] of [[134, 346], [150, 340], [164, 350], [144, 356], [158, 358]]) {
    disc(ctx, sx, sy, 4, shrubFlower);
  }
  for (let i = 0; i < 6; i++) {
    const fx = 498 + i * 11;
    if (on('fence') && i >= 4) continue;
    box(ctx, fx, 318, 7, 40, '#c9b458');
    box(ctx, fx, 330, 7, 3, '#a8943e');
    box(ctx, fx, 344, 7, 3, '#a8943e');
  }

  // drifting petals
  const petals = seededDots(71, 42, { x: 10, y: 120, w: 540, h: 240 });
  petals.forEach((d, i) => {
    if (on('petals') && i % 3 === 0 && d.x > 160 && d.x < 280) return;
    oval(ctx, d.x, d.y, 4.4, 2.8, `rgba(249,198,216,${0.85 * d.a})`, i);
  });
}

const templePool = [
  { id: 'banner', tier: 1, x: 400, y: 275, r: 26, label: 'The banner on the gate vanished' },
  { id: 'spire', tier: 1, x: 110, y: 132, r: 20, label: "The pagoda's golden spire is gone" },
  { id: 'koi', tier: 1, x: 308, y: 402, r: 26, label: 'A koi fish vanished from the pond' },
  { id: 'stone-lantern', tier: 2, x: 180, y: 330, r: 22, label: 'A stone lantern went dark' },
  { id: 'blossom', tier: 2, x: 546, y: 256, r: 32, label: 'A cloud of cherry blossom is missing' },
  { id: 'crane', tier: 2, x: 352, y: 82, r: 28, label: 'The crane flew away' },
  { id: 'lily', tier: 2, x: 392, y: 394, r: 20, label: 'The lotus flower closed' },
  { id: 'parasol', tier: 2, x: 328, y: 300, r: 30, label: 'The paper parasol changed colour' },
  { id: 'hanging', tier: 2, x: 356, y: 276, r: 20, label: 'A hanging lantern is missing' },
  { id: 'snowcap', tier: 3, x: 280, y: 118, r: 30, label: "The mountain's snow cap shrank" },
  { id: 'pagoda-window', tier: 3, x: 110, y: 228, r: 19, label: 'A pagoda window went dark' },
  { id: 'fence', tier: 3, x: 548, y: 338, r: 24, label: 'A bamboo fence panel is missing' },
  { id: 'reflection', tier: 3, x: 400, y: 392, r: 32, label: "The gate's reflection left the pond" },
  { id: 'shrub', tier: 3, x: 150, y: 350, r: 24, label: "The shrub's flowers changed colour" },
  { id: 'petals', tier: 3, x: 220, y: 200, r: 40, label: 'A swirl of petals vanished' },
  { id: 'sign', tier: 3, x: 454, y: 294, r: 20, label: 'The sign board went blank' },
];

/* ------------------------------------------------------------------ */
/* 4. Rocket Pad — dusk at the launch site                             */
/* ------------------------------------------------------------------ */

function paintRocket(ctx, on) {
  skyWash(ctx, [[0, '#232946'], [0.5, '#4a4470'], [0.78, '#b5655e'], [1, '#f2a65e']]);
  // stars, one cluster winks out in the twin
  for (const d of seededDots(31, 90, { x: 4, y: 4, w: 552, h: 210 })) {
    if (on('stars') && d.x > 170 && d.x < 260 && d.y < 96) continue;
    disc(ctx, d.x, d.y, d.r * 0.75, `rgba(255,255,255,${0.85 * d.a})`);
  }
  sparkle(ctx, 150, 120, 6, 'rgba(255,255,255,0.8)');
  sparkle(ctx, 330, 44, 5, 'rgba(255,255,255,0.7)');

  // ringed planet hanging over the hills
  glow(ctx, 96, 78, 70, 'rgba(180,160,255,0.35)');
  disc(ctx, 96, 78, 30, '#c9a3dd');
  oval(ctx, 96, 70, 30, 9, '#b089c9');
  oval(ctx, 96, 88, 28, 8, '#d8bce8');
  if (!on('ring')) {
    ctx.strokeStyle = '#f2d492';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(96, 82, 52, 14, -0.22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(242,212,146,0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(96, 82, 62, 17, -0.22, 0, Math.PI * 2);
    ctx.stroke();
  }
  // crescent moon with a crater that vanishes
  disc(ctx, 478, 64, 22, '#f6ead2');
  disc(ctx, 466, 56, 19, '#33355c');
  if (!on('moon')) disc(ctx, 486, 74, 4.4, '#e2d2ae');
  disc(ctx, 492, 58, 3, '#e2d2ae');

  // satellite drifting past
  if (!on('satellite')) {
    roundBox(ctx, 384, 86, 18, 12, 3, '#c8d2dc');
    box(ctx, 356, 84, 24, 16, '#3e6fb5');
    box(ctx, 406, 84, 24, 16, '#3e6fb5');
    for (const px of [362, 370, 412, 420]) box(ctx, px, 84, 2, 16, '#2e5a94');
    disc(ctx, 393, 92, 3, '#f2c14e');
    sparkle(ctx, 393, 78, 5, '#fff3c4');
  }

  // hills and launch apron
  poly(ctx, [[-10, 348], [80, 292], [190, 336], [330, 300], [470, 340], [570, 308], [570, 420], [-10, 420]], '#3d3a5c');
  poly(ctx, [[-10, 420], [-10, 366], [200, 350], [420, 358], [570, 372], [570, 420]], '#57506e');
  oval(ctx, 280, 392, 250, 30, '#655d7d');
  for (const d of seededDots(61, 36, { x: 8, y: 366, w: 544, h: 46 })) {
    disc(ctx, d.x, d.y, d.r * 0.8, `rgba(30,28,48,${0.4 * d.a})`);
  }
  // hilltop antenna
  if (!on('antenna')) {
    stroke(ctx, [[40, 322], [40, 282]], '#c8d2dc', 3);
    stroke(ctx, [[28, 292], [52, 292]], '#c8d2dc', 2.4);
    stroke(ctx, [[32, 302], [48, 302]], '#c8d2dc', 2.4);
    disc(ctx, 40, 279, 3.4, '#f26b5e');
    glow(ctx, 40, 279, 14, 'rgba(242,107,94,0.55)');
  }

  // control building with lit windows
  roundBox(ctx, 52, 306, 84, 48, 4, '#6d6785');
  box(ctx, 52, 306, 84, 8, '#57506e');
  roundBox(ctx, 62, 322, 16, 14, 2, on('building-window') ? '#3d3a5c' : '#ffd76e');
  roundBox(ctx, 86, 322, 16, 14, 2, '#ffd76e');
  roundBox(ctx, 110, 322, 16, 14, 2, '#ffd76e');
  roundBox(ctx, 86, 338, 14, 16, 2, '#4a4560');
  // crates stacked nearby
  const crate = (x, y, s) => {
    roundBox(ctx, x, y, s, s, 2, '#b08954');
    stroke(ctx, [[x, y], [x + s, y + s]], '#8a6a3e', 2.2);
    stroke(ctx, [[x + s, y], [x, y + s]], '#8a6a3e', 2.2);
  };
  crate(104, 356, 24);
  crate(130, 360, 20);
  if (!on('crates')) crate(112, 334, 22);

  // gantry tower with swing arm and beacon
  const gantryX = 196;
  stroke(ctx, [[gantryX - 14, 348], [gantryX - 14, 152]], '#8a93a3', 5);
  stroke(ctx, [[gantryX + 14, 348], [gantryX + 14, 152]], '#8a93a3', 5);
  for (let gy = 168; gy < 348; gy += 30) {
    stroke(ctx, [[gantryX - 14, gy], [gantryX + 14, gy + 16]], '#78828f', 2.6);
    stroke(ctx, [[gantryX + 14, gy], [gantryX - 14, gy + 16]], '#78828f', 2.6);
  }
  box(ctx, gantryX - 20, 140, 40, 14, '#78828f');
  stroke(ctx, [[gantryX + 14, 196], [248, 206]], '#8a93a3', 5);
  stroke(ctx, [[gantryX + 14, 262], [246, 268]], '#8a93a3', 5);
  disc(ctx, gantryX, 134, 5, on('gantry-light') ? '#6d6785' : '#f26b5e');
  if (!on('gantry-light')) glow(ctx, gantryX, 134, 18, 'rgba(242,107,94,0.6)');

  // the rocket
  const rx = 280;
  poly(ctx, [[rx - 26, 330], [rx - 58, 366], [rx - 24, 366]], on('fin') ? '#2e8e6f' : '#e4572e');
  poly(ctx, [[rx + 26, 330], [rx + 58, 366], [rx + 24, 366]], '#e4572e');
  roundBox(ctx, rx - 27, 168, 54, 198, 24, '#f4f1ea');
  poly(ctx, [[rx - 27, 196], [rx, 116], [rx + 27, 196]], '#f4f1ea');
  poly(ctx, [[rx - 14, 152], [rx, 116], [rx + 14, 152]], '#e4572e');
  box(ctx, rx - 27, 300, 54, 12, '#c8c2b4');
  if (!on('stripe')) box(ctx, rx - 27, 252, 54, 10, '#3e6fb5');
  box(ctx, rx - 27, 272, 54, 6, '#f2a541');
  // porthole
  disc(ctx, rx, 200, 14, '#8a93a3');
  disc(ctx, rx, 200, 11, on('window') ? '#2c3550' : '#ffe9a3');
  if (!on('window')) {
    disc(ctx, rx - 3, 196, 3.4, '#fff8e0');
    glow(ctx, rx, 200, 26, 'rgba(255,233,163,0.45)');
  }
  disc(ctx, rx, 232, 9, '#3e6fb5');
  sparkle(ctx, rx, 232, 6, '#ffffff');
  // engine bells and pad mount
  poly(ctx, [[rx - 18, 366], [rx - 8, 366], [rx - 5, 380], [rx - 21, 380]], '#6d7684');
  poly(ctx, [[rx + 8, 366], [rx + 18, 366], [rx + 21, 380], [rx + 5, 380]], '#6d7684');
  box(ctx, rx - 66, 380, 132, 10, '#4a4560');
  glow(ctx, rx, 384, 60, 'rgba(255,190,120,0.28)');

  // spherical fuel tanks
  const tank = (x, y, r, striped) => {
    disc(ctx, x, y, r, '#d8dde4');
    oval(ctx, x - r * 0.35, y - r * 0.4, r * 0.4, r * 0.26, '#f4f7fa');
    if (striped) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.clip();
      box(ctx, x - r, y - 4, r * 2, 8, '#e4572e');
      ctx.restore();
    }
    stroke(ctx, [[x - r * 0.6, y + r * 0.85], [x - r * 0.7, y + r + 12]], '#78828f', 4);
    stroke(ctx, [[x + r * 0.6, y + r * 0.85], [x + r * 0.7, y + r + 12]], '#78828f', 4);
  };
  tank(420, 312, 30, !on('tank-stripe'));
  tank(478, 326, 22, true);

  // floodlight poles washing the pad
  const flood = (x, lit) => {
    stroke(ctx, [[x, 362], [x, 292]], '#8a93a3', 4.5);
    roundBox(ctx, x - 11, 278, 22, 15, 3, '#5d6675');
    roundBox(ctx, x - 8, 281, 16, 9, 2, lit ? '#fff3c4' : '#3d4450');
    if (lit) {
      glow(ctx, x, 286, 44, 'rgba(255,240,190,0.5)');
      ctx.save();
      ctx.globalAlpha = 0.10;
      poly(ctx, [[x, 292], [x + (x < 280 ? 130 : -130), 392], [x + (x < 280 ? 40 : -40), 392]], '#fff3c4');
      ctx.restore();
    }
  };
  flood(152, true);
  flood(512, !on('floodlight'));

  // flag planted by the pad
  stroke(ctx, [[356, 372], [356, 306]], '#c8d2dc', 3.4);
  if (!on('flag')) {
    poly(ctx, [[356, 306], [388, 313], [356, 322]], '#3e6fb5');
    sparkle(ctx, 366, 314, 4.6, '#ffffff');
  }

  // astronaut waving at the rocket
  if (!on('astronaut')) {
    roundBox(ctx, 330, 338, 17, 24, 7, '#f4f1ea');
    disc(ctx, 338, 330, 10.5, '#f4f1ea');
    oval(ctx, 338, 330, 7.5, 6, '#f2a541');
    roundBox(ctx, 322, 340, 8, 18, 3, '#c8c2b4');
    stroke(ctx, [[346, 344], [360, 330]], '#f4f1ea', 6);
    stroke(ctx, [[331, 346], [322, 358]], '#f4f1ea', 6);
    stroke(ctx, [[334, 362], [332, 376]], '#f4f1ea', 6.5);
    stroke(ctx, [[343, 362], [346, 376]], '#f4f1ea', 6.5);
    box(ctx, 334, 346, 9, 6, '#e4572e');
  }

  // little rover with a dish
  roundBox(ctx, 428, 352, 52, 18, 5, '#c8c2b4');
  box(ctx, 436, 342, 24, 12, '#a8a294');
  disc(ctx, 438, 374, 9, '#4a4560');
  disc(ctx, 470, 374, 9, '#4a4560');
  disc(ctx, 438, 374, 4, '#8a93a3');
  disc(ctx, 470, 374, 4, '#8a93a3');
  if (!on('rover-dish')) {
    stroke(ctx, [[466, 352], [472, 334]], '#8a93a3', 3.4);
    ctx.fillStyle = '#e8ecf2';
    ctx.beginPath();
    ctx.ellipse(478, 330, 13, 7, -0.7, 0, Math.PI * 2);
    ctx.fill();
    stroke(ctx, [[472, 334], [484, 324]], '#8a93a3', 2.2);
    disc(ctx, 485, 323, 2.6, '#f26b5e');
  }
  disc(ctx, 444, 348, 3, '#3d4450');
}

const rocketPool = [
  { id: 'fin', tier: 1, x: 240, y: 348, r: 28, label: 'A rocket fin changed colour' },
  { id: 'ring', tier: 1, x: 96, y: 80, r: 38, label: 'The planet lost its ring' },
  { id: 'flag', tier: 1, x: 370, y: 314, r: 22, label: 'The launch flag vanished' },
  { id: 'astronaut', tier: 2, x: 340, y: 350, r: 24, label: 'The astronaut wandered off' },
  { id: 'floodlight', tier: 2, x: 512, y: 286, r: 26, label: 'A floodlight went out' },
  { id: 'window', tier: 2, x: 280, y: 200, r: 20, label: 'The rocket window went dark' },
  { id: 'satellite', tier: 2, x: 393, y: 92, r: 30, label: 'The satellite drifted away' },
  { id: 'tank-stripe', tier: 2, x: 420, y: 312, r: 30, label: 'A fuel tank lost its stripe' },
  { id: 'rover-dish', tier: 2, x: 474, y: 334, r: 22, label: "The rover's dish folded away" },
  { id: 'stripe', tier: 2, x: 280, y: 257, r: 24, label: 'A stripe on the rocket vanished' },
  { id: 'stars', tier: 3, x: 215, y: 52, r: 40, label: 'A cluster of stars vanished' },
  { id: 'moon', tier: 3, x: 484, y: 68, r: 24, label: 'A moon crater disappeared' },
  { id: 'gantry-light', tier: 3, x: 196, y: 134, r: 17, label: 'The gantry beacon went dark' },
  { id: 'crates', tier: 3, x: 123, y: 345, r: 24, label: 'A crate is missing' },
  { id: 'building-window', tier: 3, x: 70, y: 329, r: 19, label: 'A control-room window went dark' },
  { id: 'antenna', tier: 3, x: 40, y: 300, r: 24, label: 'The hilltop antenna is gone' },
];

/* ------------------------------------------------------------------ */

export const SCENES = [
  { key: 'alpine', name: 'Alpine Lodge', pool: alpinePool, paint: paintAlpine },
  { key: 'reef', name: 'Coral Reef', pool: reefPool, paint: paintReef },
  { key: 'temple', name: 'Cherry Temple', pool: templePool, paint: paintTemple },
  { key: 'rocket', name: 'Rocket Pad', pool: rocketPool, paint: paintRocket },
];

export function sceneByKey(key) {
  return SCENES.find((s) => s.key === key) ?? SCENES[0];
}
