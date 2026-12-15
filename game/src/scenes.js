// Six hand-crafted postcard scenes, every shape drawn in code.
// Each level lists its differences; drawScene paints the left postcard (variant 0)
// or the altered twin (variant 1) into a 560x420 panel at the current origin.
export const PANEL_W = 560;
export const PANEL_H = 420;

export const LEVELS = [
  { name: 'Harbor Dawn', place: 'Postcard 1 · the little port', seconds: 180, diffs: [
    { id: 'sun', x: 468, y: 76, r: 40, label: 'the sun changed colour' },
    { id: 'bird', x: 332, y: 68, r: 30, label: 'an extra gull arrived' },
    { id: 'cloud', x: 150, y: 60, r: 38, label: 'a cloud grew a puff' },
    { id: 'stripe', x: 92, y: 196, r: 34, label: 'the lighthouse stripe changed' },
    { id: 'window', x: 252, y: 240, r: 30, label: 'a cottage window went dark' },
    { id: 'sail', x: 398, y: 272, r: 38, label: 'the sail lost its stripe' },
    { id: 'buoy', x: 502, y: 348, r: 32, label: 'the buoy drifted away' },
  ]},
  { name: 'Sun Market', place: 'Postcard 2 · market morning', seconds: 175, diffs: [
    { id: 'clock', x: 482, y: 84, r: 34, label: 'the clock tells a new time' },
    { id: 'sign', x: 282, y: 118, r: 42, label: 'the market sign is misspelt' },
    { id: 'bunting', x: 196, y: 150, r: 32, label: 'a bunting flag is missing' },
    { id: 'lantern', x: 356, y: 168, r: 30, label: 'a lantern changed colour' },
    { id: 'awning', x: 140, y: 208, r: 40, label: 'the awning stripes changed' },
    { id: 'jar', x: 262, y: 302, r: 32, label: 'an extra jam jar appeared' },
    { id: 'apples', x: 122, y: 338, r: 38, label: 'an apple was taken' },
    { id: 'cat', x: 438, y: 352, r: 36, label: 'the market cat wandered off' },
  ]},
  { name: 'Garden Tea', place: 'Postcard 3 · tea under the apple tree', seconds: 170, diffs: [
    { id: 'apple', x: 118, y: 112, r: 32, label: 'an apple fell from the tree' },
    { id: 'birdhouse', x: 452, y: 128, r: 34, label: 'the birdhouse door changed' },
    { id: 'butterfly', x: 330, y: 150, r: 32, label: 'the butterfly changed colour' },
    { id: 'fence', x: 224, y: 222, r: 32, label: 'a fence picket is missing' },
    { id: 'teapot', x: 292, y: 292, r: 36, label: 'the teapot lost its band' },
    { id: 'cup', x: 372, y: 308, r: 32, label: 'an extra cup was poured' },
    { id: 'can', x: 96, y: 340, r: 36, label: 'the watering can changed colour' },
    { id: 'flower', x: 478, y: 342, r: 34, label: 'a flower changed colour' },
    { id: 'stone', x: 196, y: 382, r: 34, label: 'a stepping stone moved' },
  ]},
  { name: 'Night Observatory', place: 'Postcard 4 · stars over the hill', seconds: 165, diffs: [
    { id: 'moon', x: 478, y: 74, r: 40, label: 'the moon changed phase' },
    { id: 'comet', x: 150, y: 72, r: 42, label: 'the comet vanished' },
    { id: 'planet', x: 320, y: 96, r: 36, label: 'the planet lost its ring' },
    { id: 'stars', x: 232, y: 150, r: 34, label: 'a star went out' },
    { id: 'dome', x: 150, y: 216, r: 38, label: 'the dome stripe changed' },
    { id: 'scope', x: 330, y: 238, r: 40, label: 'the telescope changed colour' },
    { id: 'window', x: 452, y: 272, r: 32, label: 'a window lit up' },
    { id: 'owl', x: 82, y: 318, r: 34, label: 'the owl flew away' },
    { id: 'lamp', x: 500, y: 356, r: 32, label: 'the path lamp changed colour' },
  ]},
  { name: 'Bakery Window', place: 'Postcard 5 · warm bread at dusk', seconds: 160, diffs: [
    { id: 'sign', x: 280, y: 92, r: 46, label: 'the bakery sign is misspelt' },
    { id: 'awning', x: 150, y: 158, r: 42, label: 'the awning stripes changed' },
    { id: 'curtain', x: 438, y: 196, r: 36, label: 'the curtain changed colour' },
    { id: 'cherries', x: 170, y: 258, r: 36, label: 'a cherry is missing' },
    { id: 'bread', x: 292, y: 268, r: 38, label: 'a loaf was sold' },
    { id: 'wreath', x: 452, y: 292, r: 36, label: 'the wreath bow changed' },
    { id: 'lamp', x: 66, y: 300, r: 34, label: 'the street lamp went out' },
    { id: 'cat', x: 352, y: 362, r: 36, label: 'the bakery cat wandered off' },
    { id: 'pot', x: 120, y: 368, r: 34, label: 'the flower pot changed colour' },
  ]},
  { name: 'Seaside Train', place: 'Postcard 6 · the last train home', seconds: 155, diffs: [
    { id: 'snow', x: 108, y: 104, r: 40, label: 'the snow cap melted' },
    { id: 'cloud', x: 330, y: 64, r: 40, label: 'a cloud grew a puff' },
    { id: 'gull', x: 470, y: 112, r: 32, label: 'an extra gull arrived' },
    { id: 'clock', x: 486, y: 196, r: 32, label: 'the station clock changed' },
    { id: 'smoke', x: 150, y: 196, r: 38, label: 'a smoke puff is missing' },
    { id: 'passenger', x: 318, y: 262, r: 34, label: 'a passenger appeared' },
    { id: 'signal', x: 516, y: 286, r: 30, label: 'the signal changed colour' },
    { id: 'wheel', x: 210, y: 348, r: 34, label: 'a wheel lost its stripe' },
    { id: 'case', x: 420, y: 366, r: 36, label: 'the suitcase changed colour' },
    { id: 'flowers', x: 66, y: 386, r: 34, label: 'the track flowers changed' },
  ]},
];

// ---------- small drawing helpers ----------
function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = fill; c.fill(); }
function ell(c, x, y, rx, ry, fill) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fillStyle = fill; c.fill(); }
function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  c.fillStyle = fill; c.fill();
}
function line(c, x1, y1, x2, y2, stroke, w = 3) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
function sky(c, top, mid, bottom) {
  const g = c.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bottom);
  rect(c, 0, 0, PANEL_W, PANEL_H, g);
}
function cloud(c, x, y, s, fill = 'rgba(255,252,246,0.95)') {
  ell(c, x, y, 42 * s, 17 * s, fill);
  ell(c, x - 28 * s, y + 5 * s, 28 * s, 13 * s, fill);
  ell(c, x + 30 * s, y + 5 * s, 30 * s, 14 * s, fill);
  ell(c, x + 2 * s, y - 12 * s, 26 * s, 16 * s, fill);
}
function bird(c, x, y, s, stroke = '#33566b') {
  c.beginPath();
  c.moveTo(x - 14 * s, y);
  c.quadraticCurveTo(x - 6 * s, y - 9 * s, x, y);
  c.quadraticCurveTo(x + 6 * s, y - 9 * s, x + 14 * s, y);
  c.strokeStyle = stroke; c.lineWidth = 2.6 * s; c.lineCap = 'round'; c.stroke();
}
function flower(c, x, y, petal, s = 1) {
  line(c, x, y + 16 * s, x, y, '#3d7a44', 3 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circ(c, x + Math.cos(a) * 8 * s, y + Math.sin(a) * 8 * s, 6.5 * s, petal);
  }
  circ(c, x, y, 4.5 * s, '#ffd166');
}
function tree(c, x, y, s, leaf = '#4e9a51', trunk = '#7a4a2b') {
  rect(c, x - 6 * s, y - 58 * s, 12 * s, 62 * s, trunk);
  circ(c, x, y - 92 * s, 40 * s, leaf);
  circ(c, x - 34 * s, y - 68 * s, 28 * s, leaf);
  circ(c, x + 34 * s, y - 68 * s, 28 * s, leaf);
  circ(c, x - 14 * s, y - 104 * s, 12 * s, 'rgba(255,255,255,0.16)');
}
function pine(c, x, y, s, fill = '#1e4d3a') {
  rect(c, x - 4 * s, y - 22 * s, 8 * s, 24 * s, '#5b3a24');
  tri(c, x, y - 118 * s, x - 30 * s, y - 58 * s, x + 30 * s, y - 58 * s, fill);
  tri(c, x, y - 92 * s, x - 36 * s, y - 28 * s, x + 36 * s, y - 28 * s, fill);
  tri(c, x, y - 62 * s, x - 40 * s, y - 4 * s, x + 40 * s, y - 4 * s, fill);
}
function cat(c, x, y, fill = '#e8913a') {
  ell(c, x, y, 24, 15, fill);
  circ(c, x + 22, y - 12, 12, fill);
  tri(c, x + 13, y - 20, x + 17, y - 32, x + 22, y - 21, fill);
  tri(c, x + 24, y - 21, x + 30, y - 32, x + 33, y - 19, fill);
  c.beginPath(); c.moveTo(x - 22, y - 2);
  c.quadraticCurveTo(x - 42, y - 18, x - 34, y - 34);
  c.strokeStyle = fill; c.lineWidth = 7; c.lineCap = 'round'; c.stroke();
  circ(c, x + 26, y - 13, 2, '#263238');
  line(c, x - 8, y + 12, x - 8, y + 20, fill, 6);
  line(c, x + 12, y + 12, x + 12, y + 20, fill, 6);
}
function lampPost(c, x, y, glow) {
  line(c, x, y, x, y - 78, '#33414e', 6);
  circ(c, x, y - 90, 13, glow);
  circ(c, x, y - 90, 24, 'rgba(255,214,120,0.20)');
  tri(c, x - 16, y - 100, x + 16, y - 100, x, y - 116, '#33414e');
}
function clockFace(c, x, y, r, hourAngle, minuteAngle) {
  circ(c, x, y, r, '#fff8e7');
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = '#6b4a2f'; c.lineWidth = 5; c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(c, x + Math.sin(a) * (r - 7), y - Math.cos(a) * (r - 7), 2, '#6b4a2f');
  }
  line(c, x, y, x + Math.sin(hourAngle) * r * 0.5, y - Math.cos(hourAngle) * r * 0.5, '#263238', 4);
  line(c, x, y, x + Math.sin(minuteAngle) * r * 0.72, y - Math.cos(minuteAngle) * r * 0.72, '#263238', 3);
  circ(c, x, y, 3.5, '#c0392b');
}
function windowPane(c, x, y, w, h, lit) {
  rr(c, x, y, w, h, 3); c.fillStyle = lit ? '#ffd166' : '#33566b'; c.fill();
  c.strokeStyle = 'rgba(70,45,25,0.8)'; c.lineWidth = 3; c.stroke();
  line(c, x + w / 2, y, x + w / 2, y + h, 'rgba(70,45,25,0.65)', 2);
  line(c, x, y + h / 2, x + w, y + h / 2, 'rgba(70,45,25,0.65)', 2);
}

// ---------- scene painters (alt = the altered twin) ----------
function paintHarbor(c, alt, t) {
  sky(c, '#7ec8e3', '#f7d9a8', '#f4a261');
  circ(c, 468, 76, 52, 'rgba(255,205,110,0.35)');
  circ(c, 468, 76, 34, alt('sun') ? '#ef6f6c' : '#ffd166');
  cloud(c, 150, 62, 1);
  if (alt('cloud')) ell(c, 196, 48, 26, 17, 'rgba(255,252,246,0.95)');
  cloud(c, 330, 110, 0.7, 'rgba(255,240,220,0.9)');
  bird(c, 268, 66, 1); bird(c, 300, 88, 0.8);
  if (alt('bird')) bird(c, 332, 68, 1.05);
  tri(c, 0, 262, 150, 150, 310, 262, '#6a8eae');
  tri(c, 220, 262, 380, 168, 560, 262, '#587d9c');
  ell(c, 92, 292, 120, 42, '#4e7a4e');
  // lighthouse
  tri(c, 70, 292, 82, 168, 104, 168, '#f6f1e7');
  tri(c, 114, 292, 104, 168, 82, 168, '#e9e0cf');
  rect(c, 76, 186, 34, 20, alt('stripe') ? '#2a9d8f' : '#e4572e');
  rect(c, 73, 232, 40, 20, '#e4572e');
  rect(c, 80, 146, 26, 24, '#33414e');
  circ(c, 93, 158, 8, '#ffe9a8');
  tri(c, 74, 148, 112, 148, 93, 126, '#c0392b');
  // cottages
  for (const [hx, wall, roof] of [[196, '#fdf0d5', '#c0392b'], [286, '#fde8e0', '#7a4a2b'], [372, '#eaf4f4', '#2a6f77']]) {
    rect(c, hx, 226, 72, 58, wall);
    tri(c, hx - 8, 228, hx + 36, 192, hx + 80, 228, roof);
    rect(c, hx + 28, 252, 17, 32, '#6b4a2f');
  }
  windowPane(c, 240, 228, 24, 24, !alt('window'));
  windowPane(c, 298, 236, 20, 20, true);
  windowPane(c, 388, 236, 20, 20, false);
  tree(c, 478, 286, 0.85);
  // sea
  const sea = c.createLinearGradient(0, 284, 0, 420);
  sea.addColorStop(0, '#2a9d8f'); sea.addColorStop(1, '#17616b');
  rect(c, 0, 284, 560, 136, sea);
  c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 2.5; c.lineCap = 'round';
  for (let i = 0; i < 14; i++) {
    const y = 302 + i * 8.5;
    const x = ((i * 67 + Math.sin(t / 900 + i) * 8) % 520) + 12;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 16, y - 4, x + 34, y); c.stroke();
  }
  // sailboat
  const bob = Math.sin(t / 700) * 2;
  line(c, 398, 338 + bob, 398, 238 + bob, '#6b4a2f', 5);
  tri(c, 404, 244 + bob, 404, 330 + bob, 452, 330 + bob, '#fff8e7');
  tri(c, 392, 252 + bob, 392, 330 + bob, 352, 330 + bob, '#fde8e0');
  if (!alt('sail')) tri(c, 404, 272 + bob, 404, 296 + bob, 430, 296 + bob, '#e4572e');
  tri(c, 398, 238 + bob, 398, 252 + bob, 420, 245 + bob, '#e4572e');
  c.beginPath();
  c.moveTo(344, 336 + bob); c.lineTo(460, 336 + bob); c.lineTo(438, 362 + bob); c.lineTo(364, 362 + bob);
  c.closePath(); c.fillStyle = '#8a4b2a'; c.fill();
  rect(c, 344, 336 + bob, 116, 7, '#c0392b');
  // rowboat + buoy + dock flowers
  ell(c, 150, 366, 52, 14, '#7a4a2b');
  rect(c, 104, 352, 92, 10, '#a9713f');
  if (!alt('buoy')) {
    tri(c, 502, 322, 486, 356, 518, 356, '#e4572e');
    rect(c, 491, 338, 22, 8, '#fff8e7');
    ell(c, 502, 362, 26, 6, 'rgba(255,255,255,0.5)');
  }
  rect(c, 0, 398, 560, 22, '#6b4a2f');
  for (let x = 18; x < 560; x += 46) line(c, x, 398, x, 420, 'rgba(0,0,0,0.25)', 3);
  flower(c, 36, 388, '#ef6f6c'); flower(c, 70, 392, '#ffd166', 0.9); flower(c, 528, 390, '#c77dff', 0.9);
}

function paintMarket(c, alt) {
  sky(c, '#8fd3f4', '#cdeffd', '#fdf0d5');
  circ(c, 66, 58, 30, '#ffd166');
  cloud(c, 210, 52, 0.8); cloud(c, 420, 44, 0.65);
  rect(c, 0, 96, 560, 324, '#f2d5a7');
  for (const [bx, wall] of [[8, '#f4a261'], [128, '#e9c46a'], [300, '#a8dadc'], [420, '#f1fa8c']]) {
    rect(c, bx, 96, 118, 180, wall);
    tri(c, bx - 6, 98, bx + 59, 58, bx + 124, 98, '#b5533c');
    windowPane(c, bx + 16, 120, 26, 32, false);
    windowPane(c, bx + 74, 120, 26, 32, true);
  }
  // clock tower
  rect(c, 456, 60, 54, 120, '#e76f51');
  tri(c, 448, 62, 518, 62, 483, 22, '#6b4a2f');
  clockFace(c, 482, 84, 21, alt('clock') ? 2.4 : 0.9, alt('clock') ? 5.2 : 3.4);
  // sign
  rr(c, 196, 98, 172, 40, 8); c.fillStyle = '#6b4a2f'; c.fill();
  c.fillStyle = '#ffe9a8'; c.font = 'bold 24px Georgia, serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(alt('sign') ? 'SUN MARKFT' : 'SUN MARKET', 282, 119);
  // bunting
  c.beginPath(); c.moveTo(20, 128); c.quadraticCurveTo(280, 182, 540, 128);
  c.strokeStyle = '#6b4a2f'; c.lineWidth = 2.5; c.stroke();
  const flagCols = ['#e4572e', '#ffd166', '#2a9d8f', '#c77dff', '#ef6f6c'];
  for (let i = 0; i < 13; i++) {
    if (alt('bunting') && i === 4) continue;
    const x = 42 + i * 40;
    const y = 132 + Math.sin((i / 12) * Math.PI) * 26;
    tri(c, x - 11, y, x + 11, y, x, y + 24, flagCols[i % 5]);
  }
  // lanterns
  for (const [lx, col] of [[96, '#ef6f6c'], [356, alt('lantern') ? '#2a9d8f' : '#ffd166'], [472, '#c77dff']]) {
    line(c, lx, 150, lx, 166, '#6b4a2f', 2);
    ell(c, lx, 182, 15, 18, col);
    rect(c, lx - 8, 162, 16, 5, '#6b4a2f');
  }
  // stalls
  for (const [sx, awn] of [[36, alt('awning') ? '#2a9d8f' : '#e4572e'], [216, '#2a6f77'], [396, '#c77dff']]) {
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.moveTo(sx + i * 26, 196); c.lineTo(sx + i * 26 + 26, 196);
      c.lineTo(sx + i * 26 + 32, 230); c.lineTo(sx + i * 26 - 6, 230);
      c.closePath(); c.fillStyle = i % 2 ? '#fff8e7' : awn; c.fill();
    }
    rect(c, sx + 4, 230, 8, 104, '#6b4a2f');
    rect(c, sx + 140, 230, 8, 104, '#6b4a2f');
    rect(c, sx - 4, 292, 164, 14, '#8a4b2a');
  }
  // produce: apples, oranges, jars, bread, flowers
  rect(c, 62, 326, 118, 44, '#a9713f');
  for (let i = 0; i < 8; i++) {
    if (alt('apples') && i === 5) continue;
    const x = 82 + (i % 4) * 30, y = 322 - Math.floor(i / 4) * 24;
    circ(c, x, y, 13, '#d62828');
    ell(c, x + 5, y - 13, 7, 4, '#4e9a51');
  }
  rect(c, 226, 326, 118, 44, '#a9713f');
  const jars = alt('jar') ? 5 : 4;
  for (let i = 0; i < jars; i++) {
    const x = 244 + i * 24;
    rr(c, x, 292, 19, 34, 4); c.fillStyle = ['#ef6f6c', '#ffd166', '#c77dff', '#2a9d8f', '#e4572e'][i]; c.fill();
    rect(c, x + 2, 286, 15, 7, '#6b4a2f');
  }
  rect(c, 396, 326, 128, 44, '#a9713f');
  for (let i = 0; i < 5; i++) ell(c, 420 + i * 24, 316, 15, 11, '#f4a261');
  for (let i = 0; i < 6; i++) flower(c, 404 + i * 22, 282, ['#ef6f6c', '#ffd166', '#c77dff'][i % 3], 0.85);
  rect(c, 0, 372, 560, 48, '#c99b6a');
  for (let x = 0; x < 560; x += 56) line(c, x, 372, x + 28, 420, 'rgba(107,74,47,0.35)', 3);
  if (!alt('cat')) cat(c, 438, 356);
  ell(c, 150, 398, 60, 8, 'rgba(0,0,0,0.12)');
}

function paintGarden(c, alt, t) {
  sky(c, '#a8dadc', '#e8f6df', '#fdf0d5');
  circ(c, 512, 54, 28, '#ffd166');
  cloud(c, 300, 54, 0.85); cloud(c, 96, 44, 0.6);
  ell(c, 90, 268, 190, 90, '#7fb069');
  ell(c, 490, 262, 190, 96, '#6aa84f');
  rect(c, 0, 252, 560, 168, '#8fbf6f');
  // fence
  for (let x = 8; x < 560; x += 36) {
    if (alt('fence') && x === 224) continue;
    rect(c, x, 206, 16, 62, '#f6f1e7');
    tri(c, x, 208, x + 16, 208, x + 8, 192, '#f6f1e7');
  }
  rect(c, 0, 224, 560, 8, '#e9e0cf');
  rect(c, 0, 248, 560, 8, '#e9e0cf');
  // apple tree
  tree(c, 118, 268, 1.35);
  const appleSpots = [[82, 128], [118, 112], [152, 132], [96, 162], [140, 168], [118, 196]];
  appleSpots.forEach(([x, y], i) => {
    if (alt('apple') && i === 1) return;
    circ(c, x, y, 10, '#d62828');
    ell(c, x + 4, y - 10, 6, 3.5, '#2d6a4f');
  });
  // birdhouse
  line(c, 452, 268, 452, 158, '#6b4a2f', 7);
  rect(c, 428, 108, 48, 52, '#e76f51');
  tri(c, 420, 110, 484, 110, 452, 82, '#6b4a2f');
  circ(c, 452, 128, 11, alt('birdhouse') ? '#ffd166' : '#33414e');
  line(c, 438, 150, 466, 150, '#6b4a2f', 4);
  bird(c, 452, 140, 0.7, '#457b9d');
  // butterfly
  const bx = 330 + Math.sin(t / 600) * 6, by = 150 + Math.cos(t / 500) * 5;
  const wing = alt('butterfly') ? '#2a9d8f' : '#c77dff';
  ell(c, bx - 14, by - 6, 15, 10, wing);
  ell(c, bx + 14, by - 6, 15, 10, wing);
  ell(c, bx - 11, by + 8, 11, 8, wing);
  ell(c, bx + 11, by + 8, 11, 8, wing);
  ell(c, bx, by, 4, 14, '#33414e');
  // tea table
  ell(c, 318, 352, 118, 16, 'rgba(0,0,0,0.13)');
  rect(c, 232, 318, 172, 12, '#fff8e7');
  rect(c, 244, 330, 10, 44, '#cbb9a0');
  rect(c, 382, 330, 10, 44, '#cbb9a0');
  tri(c, 224, 320, 412, 320, 388, 352, '#f4a9b8');
  tri(c, 224, 320, 412, 320, 248, 352, '#f4a9b8');
  // teapot
  ell(c, 292, 296, 34, 25, '#e4572e');
  if (!alt('teapot')) rect(c, 260, 290, 64, 10, '#ffd166');
  circ(c, 292, 270, 8, '#c0392b');
  tri(c, 258, 292, 232, 276, 262, 308, '#e4572e');
  c.beginPath(); c.arc(330, 294, 15, -1.2, 1.2);
  c.strokeStyle = '#c0392b'; c.lineWidth = 7; c.stroke();
  // cups
  const cupAt = (x) => {
    rr(c, x - 15, 300, 30, 18, 5); c.fillStyle = '#fff8e7'; c.fill();
    c.strokeStyle = '#457b9d'; c.lineWidth = 2.5; c.stroke();
    ell(c, x, 302, 13, 4, '#b5651d');
  };
  cupAt(348);
  if (alt('cup')) cupAt(386);
  else { ell(c, 386, 312, 20, 6, '#fde8e0'); circ(c, 386, 304, 9, '#ef6f6c'); }
  // cake stand
  line(c, 262, 318, 262, 300, '#98a2ad', 4);
  ell(c, 262, 300, 24, 6, '#e9ecef');
  tri(c, 246, 300, 278, 300, 262, 278, '#f4a9b8');
  circ(c, 262, 276, 6, '#d62828');
  // watering can
  const canCol = alt('can') ? '#c77dff' : '#2a9d8f';
  rr(c, 72, 326, 52, 38, 8); c.fillStyle = canCol; c.fill();
  tri(c, 74, 340, 42, 318, 78, 356, canCol);
  c.beginPath(); c.arc(98, 324, 18, Math.PI, 0);
  c.strokeStyle = canCol; c.lineWidth = 7; c.stroke();
  circ(c, 40, 316, 8, canCol);
  // stepping stones + flowers
  const stones = [[150, 388], [196, 382], [246, 392], [300, 384], [356, 392]];
  stones.forEach(([x, y], i) => {
    const dx = alt('stone') && i === 1 ? 26 : 0;
    ell(c, x + dx, y, 27, 11, '#cfd8dc');
    ell(c, x + dx - 6, y - 3, 14, 5, '#eceff1');
  });
  const cols = ['#ef6f6c', '#ffd166', '#c77dff', '#ff8fab', '#ffffff'];
  for (let i = 0; i < 11; i++) {
    const x = 26 + i * 50, y = 356 + (i % 3) * 18;
    flower(c, x, y, i === 9 && alt('flower') ? '#2a9d8f' : cols[i % 5], 0.95);
  }
  flower(c, 478, 342, alt('flower') ? '#2a9d8f' : '#ef6f6c', 1.15);
}

function paintObservatory(c, alt, t) {
  sky(c, '#0d1b3e', '#1d3557', '#2a4a6b');
  const starSeed = [[40, 50], [90, 110], [180, 40], [250, 84], [300, 40], [380, 60], [420, 130], [70, 170], [500, 160], [360, 150], [200, 120], [140, 90]];
  starSeed.forEach(([x, y], i) => {
    const tw = 1.6 + Math.sin(t / 400 + i * 1.7) * 0.7;
    circ(c, x, y, tw, '#fff3b0');
  });
  if (!alt('stars')) { circ(c, 232, 150, 4, '#ffffff'); circ(c, 232, 150, 9, 'rgba(255,243,176,0.3)'); }
  // comet
  if (!alt('comet')) {
    const g = c.createLinearGradient(96, 44, 168, 84);
    g.addColorStop(0, 'rgba(168,218,220,0)');
    g.addColorStop(1, 'rgba(168,218,220,0.9)');
    c.beginPath(); c.moveTo(96, 40); c.lineTo(166, 78); c.lineTo(160, 92); c.lineTo(104, 58);
    c.closePath(); c.fillStyle = g; c.fill();
    circ(c, 162, 84, 9, '#e0fbfc');
  }
  // planet
  circ(c, 320, 96, 19, '#e9a2b8');
  ell(c, 314, 90, 8, 5, 'rgba(255,255,255,0.35)');
  if (!alt('planet')) {
    c.beginPath(); c.ellipse(320, 98, 34, 10, -0.35, 0, Math.PI * 2);
    c.strokeStyle = '#ffd166'; c.lineWidth = 5; c.stroke();
  }
  // moon
  circ(c, 478, 74, 46, 'rgba(255,240,190,0.18)');
  circ(c, 478, 74, 31, '#f6e7b8');
  if (alt('moon')) circ(c, 462, 66, 27, '#16294d');
  else { circ(c, 466, 64, 6, '#e3cf96'); circ(c, 490, 86, 4.5, '#e3cf96'); circ(c, 486, 60, 3.5, '#e3cf96'); }
  // hills + pines
  ell(c, 110, 430, 300, 150, '#173d2c');
  ell(c, 500, 440, 300, 160, '#1e4d3a');
  rect(c, 0, 356, 560, 64, '#173d2c');
  pine(c, 40, 360, 1.1); pine(c, 520, 352, 1.2); pine(c, 478, 368, 0.85); pine(c, 96, 372, 0.8);
  // observatory building
  rect(c, 84, 252, 132, 104, '#e8dcc8');
  c.beginPath(); c.arc(150, 254, 70, Math.PI, 0); c.closePath();
  c.fillStyle = '#457b9d'; c.fill();
  c.beginPath(); c.arc(150, 254, 70, Math.PI * 1.08, Math.PI * 1.32);
  c.strokeStyle = alt('dome') ? '#ffd166' : '#e4572e'; c.lineWidth = 13; c.stroke();
  rect(c, 138, 182, 24, 40, '#33414e');
  windowPane(c, 104, 286, 26, 32, true);
  windowPane(c, 170, 286, 26, 32, false);
  rect(c, 140, 312, 22, 44, '#6b4a2f');
  // telescope on the lawn
  const scopeCol = alt('scope') ? '#c77dff' : '#e9c46a';
  c.save();
  c.translate(330, 238); c.rotate(-0.62);
  rr(c, -58, -13, 116, 26, 12); c.fillStyle = scopeCol; c.fill();
  rect(c, 34, -16, 18, 32, '#33414e');
  rect(c, -66, -8, 12, 16, '#33414e');
  rect(c, -8, -15, 10, 30, '#b08945');
  c.restore();
  line(c, 330, 252, 296, 330, '#98a2ad', 6);
  line(c, 330, 252, 330, 332, '#98a2ad', 6);
  line(c, 330, 252, 366, 330, '#98a2ad', 6);
  circ(c, 330, 250, 9, '#33414e');
  // cottage
  rect(c, 404, 256, 104, 86, '#f2e3c6');
  tri(c, 394, 258, 456, 212, 518, 258, '#8a4b2a');
  rect(c, 446, 298, 22, 44, '#6b4a2f');
  windowPane(c, 440, 260, 24, 24, alt('window'));
  windowPane(c, 478, 292, 20, 22, true);
  // owl on a branch
  line(c, 30, 338, 128, 326, '#5b3a24', 8);
  if (!alt('owl')) {
    ell(c, 82, 312, 19, 24, '#a9713f');
    circ(c, 82, 292, 16, '#c98d54');
    circ(c, 75, 291, 6, '#fff8e7'); circ(c, 89, 291, 6, '#fff8e7');
    circ(c, 75, 291, 2.8, '#263238'); circ(c, 89, 291, 2.8, '#263238');
    tri(c, 78, 298, 86, 298, 82, 304, '#e4572e');
    ell(c, 82, 318, 11, 14, '#e8dcc8');
  }
  lampPost(c, 500, 408, alt('lamp') ? '#c77dff' : '#ffd166');
  // fireflies
  for (let i = 0; i < 9; i++) {
    const x = 60 + i * 58 + Math.sin(t / 700 + i * 2.2) * 12;
    const y = 368 + (i % 3) * 16 + Math.cos(t / 600 + i) * 6;
    circ(c, x, y, 6, 'rgba(255,230,140,0.25)');
    circ(c, x, y, 2.4, '#ffe98a');
  }
}

function paintBakery(c, alt) {
  sky(c, '#3b3f6b', '#8e6ba8', '#f4a261');
  circ(c, 508, 52, 24, '#f6e7b8');
  cloud(c, 110, 52, 0.7, 'rgba(255,220,200,0.85)');
  rect(c, 28, 116, 504, 304, '#f7e3c3');
  rect(c, 28, 116, 504, 16, '#d9b98a');
  // sign
  rr(c, 168, 64, 224, 54, 10); c.fillStyle = '#6b4a2f'; c.fill();
  c.strokeStyle = '#ffd166'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#ffe9a8'; c.font = 'bold 34px Georgia, serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(alt('sign') ? 'BAKFRY' : 'BAKERY', 280, 92);
  circ(c, 188, 91, 7, '#ffd166'); circ(c, 372, 91, 7, '#ffd166');
  // awning
  for (let i = 0; i < 10; i++) {
    c.beginPath();
    c.moveTo(56 + i * 36, 140); c.lineTo(92 + i * 36, 140);
    c.lineTo(98 + i * 36, 178); c.lineTo(50 + i * 36, 178);
    c.closePath();
    c.fillStyle = i % 2 ? '#fff8e7' : (alt('awning') && i < 5 ? '#2a9d8f' : '#e4572e');
    c.fill();
  }
  // big window with shelves
  rr(c, 64, 192, 300, 150, 8); c.fillStyle = '#fff3d6'; c.fill();
  c.strokeStyle = '#6b4a2f'; c.lineWidth = 6; c.stroke();
  rect(c, 76, 286, 276, 8, '#a9713f');
  rect(c, 76, 330, 276, 8, '#a9713f');
  // cake with cherries
  ell(c, 170, 288, 52, 9, '#e9ecef');
  rr(c, 132, 244, 76, 42, 8); c.fillStyle = '#f4a9b8'; c.fill();
  rr(c, 132, 244, 76, 14, 7); c.fillStyle = '#fff8e7'; c.fill();
  const cherries = alt('cherries') ? 3 : 4;
  for (let i = 0; i < cherries; i++) {
    circ(c, 146 + i * 17, 240, 8, '#d62828');
    line(c, 146 + i * 17, 234, 152 + i * 17, 224, '#2d6a4f', 2);
  }
  // loaves
  const loaves = alt('bread') ? 3 : 4;
  for (let i = 0; i < loaves; i++) {
    ell(c, 258 + i * 30, 272, 17, 13, '#d99a4e');
    line(c, 250 + i * 30, 264, 258 + i * 30, 270, '#a9713f', 2.5);
    line(c, 260 + i * 30, 264, 268 + i * 30, 270, '#a9713f', 2.5);
  }
  // croissants + jars on lower shelf
  for (let i = 0; i < 4; i++) {
    c.beginPath(); c.arc(104 + i * 44, 318, 15, Math.PI * 0.15, Math.PI * 0.95);
    c.strokeStyle = '#c47b33'; c.lineWidth = 11; c.stroke();
  }
  for (let i = 0; i < 3; i++) {
    rr(c, 296 + i * 24, 302, 18, 28, 4);
    c.fillStyle = ['#ef6f6c', '#ffd166', '#c77dff'][i]; c.fill();
  }
  // door + wreath + curtain window
  rr(c, 404, 210, 96, 168, 8); c.fillStyle = '#2a6f77'; c.fill();
  c.strokeStyle = '#1d4e54'; c.lineWidth = 5; c.stroke();
  rr(c, 420, 228, 64, 62, 6); c.fillStyle = alt('curtain') ? '#c77dff' : '#ffd166'; c.fill();
  line(c, 452, 228, 452, 290, 'rgba(107,74,47,0.6)', 3);
  circ(c, 486, 306, 5, '#ffd166');
  c.beginPath(); c.arc(452, 322, 24, 0, Math.PI * 2);
  c.strokeStyle = '#2d6a4f'; c.lineWidth = 11; c.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    circ(c, 452 + Math.cos(a) * 24, 322 + Math.sin(a) * 24, 4, '#d62828');
  }
  tri(c, 452, 348, 434, 334, 436, 358, alt('wreath') ? '#2a9d8f' : '#e4572e');
  tri(c, 452, 348, 470, 334, 468, 358, alt('wreath') ? '#2a9d8f' : '#e4572e');
  // street
  rect(c, 0, 378, 560, 42, '#5b4a68');
  for (let x = 10; x < 560; x += 64) rect(c, x, 396, 34, 5, 'rgba(255,233,168,0.7)');
  lampPost(c, 66, 404, alt('lamp') ? '#5b6b7a' : '#ffd166');
  if (!alt('cat')) cat(c, 352, 366, '#8d99ae');
  // flower pot
  tri(c, 96, 362, 144, 362, 134, 396, alt('pot') ? '#2a9d8f' : '#c0392b');
  rect(c, 92, 354, 56, 12, alt('pot') ? '#21867a' : '#a93226');
  flower(c, 106, 342, '#ef6f6c', 0.9);
  flower(c, 126, 336, '#ffd166', 0.9);
  flower(c, 140, 346, '#c77dff', 0.8);
  // bunting under sign
  for (let i = 0; i < 7; i++) {
    tri(c, 392 + i * 22, 150, 412 + i * 22, 150, 402 + i * 22, 170,
      ['#ffd166', '#ef6f6c', '#2a9d8f'][i % 3]);
  }
}

function paintTrain(c, alt, t) {
  sky(c, '#7ec8e3', '#cdeffd', '#fdf0d5');
  circ(c, 64, 56, 28, '#ffd166');
  cloud(c, 330, 64, 0.95);
  if (alt('cloud')) ell(c, 382, 50, 27, 17, 'rgba(255,252,246,0.95)');
  cloud(c, 160, 110, 0.6);
  bird(c, 430, 96, 0.9); bird(c, 402, 122, 0.75);
  if (alt('gull')) bird(c, 470, 112, 1.05);
  // mountains + sea strip
  tri(c, -20, 250, 108, 84, 240, 250, '#6a8eae');
  if (!alt('snow')) {
    tri(c, 82, 122, 108, 84, 136, 124, '#ffffff');
    tri(c, 96, 108, 108, 122, 122, 106, '#eaf6fb');
  }
  tri(c, 180, 250, 330, 130, 480, 250, '#587d9c');
  tri(c, 420, 250, 520, 158, 600, 250, '#6a8eae');
  rect(c, 0, 238, 560, 34, '#2a9d8f');
  c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 2.5;
  for (let i = 0; i < 8; i++) {
    const x = 20 + i * 68 + Math.sin(t / 800 + i) * 5;
    c.beginPath(); c.moveTo(x, 254); c.quadraticCurveTo(x + 14, 250, x + 30, 254); c.stroke();
  }
  rect(c, 0, 272, 560, 148, '#8fbf6f');
  // station shelter + clock
  rect(c, 438, 214, 104, 10, '#6b4a2f');
  tri(c, 428, 216, 552, 216, 490, 182, '#c0392b');
  rect(c, 448, 224, 8, 78, '#6b4a2f');
  rect(c, 528, 224, 8, 78, '#6b4a2f');
  clockFace(c, 486, 196, 17, alt('clock') ? 4.2 : 1.1, alt('clock') ? 0.6 : 2.8);
  rr(c, 452, 232, 80, 24, 5); c.fillStyle = '#33414e'; c.fill();
  c.fillStyle = '#ffe9a8'; c.font = 'bold 15px Georgia, serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('COVE', 492, 245);
  // smoke
  const puffs = alt('smoke') ? 3 : 4;
  for (let i = 0; i < puffs; i++) {
    circ(c, 128 + i * 26, 206 - i * 16, 15 + i * 4, 'rgba(255,255,255,0.92)');
  }
  if (!alt('smoke')) circ(c, 150, 196, 20, 'rgba(255,255,255,0.92)');
  // locomotive
  rr(c, 66, 246, 118, 56, 10); c.fillStyle = '#2a6f77'; c.fill();
  rect(c, 150, 216, 40, 86, '#1d4e54');
  windowPane(c, 158, 226, 24, 24, true);
  rect(c, 104, 222, 22, 28, '#33414e');
  tri(c, 100, 224, 130, 224, 115, 208, '#33414e');
  circ(c, 78, 262, 11, '#ffd166');
  rect(c, 58, 292, 140, 14, '#c0392b');
  tri(c, 58, 306, 30, 336, 66, 336, '#8a4b2a');
  // carriages
  for (const [cx, col] of [[204, '#e76f51'], [344, '#e9c46a']]) {
    rr(c, cx, 232, 128, 72, 10); c.fillStyle = col; c.fill();
    rect(c, cx, 232, 128, 14, 'rgba(0,0,0,0.16)');
    for (let i = 0; i < 3; i++) windowPane(c, cx + 14 + i * 40, 252, 28, 28, i !== 1);
    rect(c, cx - 4, 296, 136, 10, '#6b4a2f');
  }
  if (alt('passenger')) {
    circ(c, 318, 262, 10, '#f2c29b');
    ell(c, 318, 280, 12, 8, '#457b9d');
    tri(c, 306, 254, 330, 254, 318, 242, '#e4572e');
  }
  // wheels
  const wheel = (x, striped) => {
    circ(c, x, 330, 19, '#33414e');
    circ(c, x, 330, 8, '#98a2ad');
    if (striped) { line(c, x - 15, 330, x + 15, 330, '#ffd166', 5); line(c, x, 315, x, 345, '#ffd166', 5); }
  };
  wheel(96, true); wheel(150, true);
  wheel(210, !alt('wheel')); wheel(300, true); wheel(376, true); wheel(446, true);
  // track
  rect(c, 0, 346, 560, 7, '#6b6f76');
  rect(c, 0, 360, 560, 5, '#6b6f76');
  for (let x = 6; x < 560; x += 34) rect(c, x, 342, 18, 26, '#7a4a2b');
  // signal
  line(c, 516, 346, 516, 268, '#33414e', 6);
  rr(c, 502, 252, 28, 52, 7); c.fillStyle = '#263238'; c.fill();
  circ(c, 516, 266, 8, alt('signal') ? '#2ecc71' : '#e74c3c');
  circ(c, 516, 290, 8, alt('signal') ? '#5b6b7a' : '#2ecc71');
  // suitcase on platform
  rect(c, 372, 380, 188, 14, '#cbb9a0');
  rr(c, 392, 340, 56, 42, 8); c.fillStyle = alt('case') ? '#2a9d8f' : '#c0392b'; c.fill();
  rect(c, 392, 356, 56, 7, 'rgba(0,0,0,0.22)');
  c.beginPath(); c.arc(420, 340, 13, Math.PI, 0);
  c.strokeStyle = '#6b4a2f'; c.lineWidth = 5; c.stroke();
  circ(c, 406, 350, 5, '#ffd166'); circ(c, 434, 372, 5, '#a8dadc');
  // track flowers
  const cols = alt('flowers') ? ['#2a9d8f', '#457b9d', '#c77dff'] : ['#ef6f6c', '#ffd166', '#ff8fab'];
  for (let i = 0; i < 5; i++) flower(c, 34 + i * 26, 386, cols[i % 3], 0.95);
  flower(c, 66, 386, cols[0], 1.1);
}

const PAINTERS = [paintHarbor, paintMarket, paintGarden, paintObservatory, paintBakery, paintTrain];

export function drawScene(c, levelIndex, variant, t) {
  // Painters ask alt(id) per difference; only the twin (variant 1) applies them,
  // and only for ids this level actually declares.
  const declared = new Set(LEVELS[levelIndex].diffs.map((d) => d.id));
  const alt = (id) => variant === 1 && declared.has(id);
  PAINTERS[levelIndex](c, alt, t);
}
