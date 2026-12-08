const CONFIG = {
  W: 384, H: 216, sceneH: 168, groundY: 144, footY: 143,
  seed: 20261207,
  start: { crystals: 60, rubies: 0, depth: 1, miners: 3, carriers: 3, pile: 120 },
  wall: { hpBase: 400, hpGrow: 1.35, x: 316, rockX: 336 },
  // vách vơi dần từng điểm ảnh (goi-viec-vach.md): chỉ là hình. window: số cột sau cMin được gỡ (c ≤ cMin + window);
  // colWeight, jitter: điểm chọn ô |y − Py| + colWeight·(c − cMin) + nhiễu[0, jitter); flashMs: mép vừa cắt; redrawMs: giãn cách vẽ lại canvas phiến;
  // dust*: bụi 1 điểm của ô bị gỡ (vx, vy theo điểm/giây, hướng trái và lên; g điểm/giây²; sống dustMs); lightMin: đèn vách khi phiến hết;
  // bigHit/bigCells/bigDust (P2): lần mất máu ≥ bigHit do đạn -> bigCells ô đầu tiên bật bigDust hạt tự phát sáng mã e
  erode: { window: 4, colWeight: 3, jitter: 1.5, flashMs: 120, redrawMs: 50, dustChance: 0.35, dustMax: 60, seed: 131, lightMin: 0.4,
    dustVx: [10, 30], dustVy: [10, 40], dustG: 200, dustMs: 500, bigHit: 5, bigCells: 6, bigDust: 2 },
  miner: { cycle: 640, dmg: 2, windup: 180, strike: 60, recover: 160, phaseK: 0.37, tiers: [143, 119, 95, 71], frontX: 306, backX: 298, hitX: 316, hitUp: 6, sparks: 2 },
  scaffold: { x: 288, y: 64 },
  lanterns: [[133, 124], [245, 124]],
  ore: { hpPerOre: 4, rubyChance: 0.02 },
  turret: { period: 1400, speed: 220, dmg: 6, nozzle: [44, 94], yMin: 40, yMax: 110, recoilMs: 100, sparks: 4, x: 31, y: 90 },
  catapult: { period: 2500, take: 10, flight: 900, x: 250, firedMs: 300, tensionMs: 300, arc: 34, splash: 3 },
  carrier: { speed: 26, loadMs: 300, cap: 5, stagger: 1200, dropX: 100 },
  belt: { speed: 20, x: 60, y: 128 },
  furnace: { x: 6, y: 96, gearA: [2, 30], gearB: [10, 32], fireAt: [25, 30], chimney: [12, 96], flashMs: 120, flashR: 10, floatRise: 12, floatMs: 600 },
  // hoạt cảnh nhân vật (gói việc nhân vật): mọi thời lượng khung và độ lệch vẽ; không ảnh hưởng mô phỏng
  anim: {
    carrier: { idleMs: 500, blinkEvery: 3200, blinkMs: 120, blinkStagger: 700, walkMs: 120, walkScale: true,
      liftMs: 100, lowerMs: 100, turnMs: 80, lanes: [143, 142], lightDx: 3, lightUp: 5, carryDx: 3, carryUp: 11,
      trayLagDy: 1 },   // khay trễ 1 khung: ở khung chạm đáy khay ngay trên đỉnh mũ, ở khung qua khay lún 1 hàng sau đầu (vẽ khay trước thân)
    miner: { readyMs: 320, smearMs: 40, reboundPart: 0.4, staggerMs: [240, 200], backStepMs: 40, boxDx: 3, boxRows: 14, bodyW: 7 },   // canvas 14x14: mép trái thân ở cột 3, chân ở hàng 13 (gói việc nhân vật 2)
    sheet: { z: 8, zStrip: 4, pad: 8 }
  },
  wallBreak: { freezeMs: 80, shake: 2, shakeMs: 300, debris: 30, bonusOre: 40, slideMs: 500, slideDist: 20, minerBack: 6, minerRestMs: 600 },
  pile: { x: 190, full: 300, slots: 150, slotSeed: 7, maxHalfW: 45, maxH: 40 },
  light: { ambient: '#464c7c', haze: 0.24, levels: [1.0, 0.6, 0.3, 0.12], bands: [0.25, 0.5, 0.75, 1.0], ditherPx: 2 },
  // đợt 3: ánh sáng mượt từng điểm ảnh (chế độ 'new'); số khởi đầu theo goi-viec-3.md, chỉnh ±30% khi soát ảnh
  light2: {
    ambTop: '#2e2850', ambBot: '#484a78', haze: 0.12, hazeKinds: ['fire', 'wall', 'lantern', 'pile'],
    comp: 0.35, compGain: 1.35, lift: [0.020, 0.016, 0.040],
    massK: 0.6, massMin: 0.45, massMax: 1.6, bloomA: 0.18, bloomW: 96, bloomH: 42,
    sources: {
      fire: { c: '#ffb060', r: 100, i: 1.3, n1: 0.05, f1: 1.1, n2: 0.02, f2: 3.1, flash: 0.10, flashMs: 300 },
      wall: { c: '#8fdcf0', r: 88, i: 0.9, amp: 0.06, T: 9 },
      pile: { c: '#3aa0d8', i: 0.56, r0: 28, rK: 20 },
      ruby: { c: '#ff6070', r: 14, i: 0.8, amp: 0.10, T: 2.4 },
      lantern: { c: '#ffd890', r: 30, i: 0.7, amp: 0.03, f: 1.3, swayT: 3.2 },
      headlamp: { c: '#ffd890', r: 7, i: 0.45 },
      actor: { c: '#9098c0', r: 12, i: 0.5 },
      bgcrystal: { c: '#3aa0d8', r: 8, i: 0.4, amp: 0.25, T: [6, 7.5, 8.5, 9.5, 11] },
      carry: { r: 12, i: 0.5 },
      bullet: { c: '#ffd890', r: 10, i: 0.5 },
      muzzle: { c: '#ffe0a0', r: 22, i: 0.4, ms: 160 },
      impact: { c: '#ffe0a0', r: 18, i: 0.4, ms: 160 },
      firefly: { c: '#ffd890', r: 5, i: 0.5 }
    },
    shadow: { ground: '1', plank: 'o', y: 144 }
  },
  // khe trời trên trần + vòng ngày đêm 240 s theo giờ mô phỏng
  sky: { period: 240, start: 40, crack: [196, 11], top: [196, 204, 14], bot: [176, 200, 143], edge: 4, lightK: 0.5, hazeK: 0.13,
    keys: [[0, '#ffb4a0', 0.6], [60, '#fff2d8', 1.0], [120, '#ff9860', 0.7], [180, '#8fa8ff', 0.45]],
    dust: { n: 10, fall: 3, seed: 77 } },
  // nhịp sống: đom đóm + sự kiện nhỏ ngẫu nhiên (dòng RNG hạt giống 99 của hạt môi trường)
  ambience: {
    fireflies: { n: 6, homes: [[133, 112], [245, 112]], ax: 10, ay: 6, tx: 3.1, ty: 2.3, i: 0.5, T: 4.8 },
    events: { minS: 25, maxS: 60, names: ['drip', 'bat', 'embers', 'glint'] },
    dripTips: [[22, 23], [96, 21], [180, 24]], dripG: 200, dripStarMs: 180, dripLight: { r: 6, i: 0.5 },
    bat: { yMin: 24, yMax: 50, speed: 40, bob: 3, bobT: 1.2, frameMs: 120 },
    embers: { n: 8, ms: 400 },
    glint: { frameMs: 120, wallMul: 0.10, ms: 300 },
    oreDraw: 14
  },
  lights: {
    fire: { x: 30, y: 126, r: 100, rs: [100], c: '#f07818', minMs: 80, maxMs: 140 },
    wall: { pts: [[326, 30], [326, 75], [326, 120]], rs: [88], c: '#6fcfe6', ms: 1200 },
    pile: { c: '#1670a0' },
    ruby: { rs: [14], c: '#e8384a', ms: 400 },
    actor: { r: 12, c: '#8088b0' },
    headlamp: { r: 9, c: '#f2c860' },   // tâm = điểm mã H của khung đang vẽ
    lantern: { rs: [30], c: '#f2c860', ms: 300 },
    bgcrystal: { r: 8, c: '#1670a0' },
    carry: { r: 12, c: '#25a9d0', cRuby: '#e8384a' },
    bullet: { r: 10, c: '#ffd040' },
    muzzle: { r: 22, c: '#fff4c0', ms: 60 },
    impact: { r: 18, rPick: 12, c: '#fff4c0', ms: 60 }
  },
  upgrades: {
    A: { req: null, cost: 20, cur: 'c', x: 20, y: 179 },
    B: { req: 'A', cost: 40, cur: 'c', x: 52, y: 179 },
    C: { req: 'A', cost: 60, cur: 'c', x: 52, y: 199 },
    D: { req: 'B', cost: 30, cur: 'c', x: 84, y: 179 },
    E: { req: 'D', cost: 50, cur: 'c', x: 116, y: 179 },
    F: { req: 'E', cost: 50, cur: 'c', x: 148, y: 179 },
    G: { req: 'C', cost: 80, cur: 'c', x: 84, y: 199 },
    H: { req: 'G', cost: 120, cur: 'c', x: 116, y: 199 },
    I: { req: 'F', cost: 2, cur: 'r', x: 180, y: 179 }
  },
  // rim light: nearest of these along x, within maxDist of the sprite centre, paints the facing edge
  rim: { sources: [[30, 'q'], [190, 'd'], [326, 'd']], maxDist: 70, topPart: 0.6 },
  fx: { seed: 99,
    smoke: { everyMs: 500, rise: 10, drift: 2, lifeMs: 3000, growMs: 1000 },
    ember: { everyMs: 200, rise: 14, lifeMs: 1200, wobbleMs: 150 },
    dust: { n: 24, minSp: 2, maxSp: 4, x0: 0, x1: 383, y0: 20, y1: 140 },
    sparkle: { pileMs: 700, slabMs: 900, frameMs: 90 },
    sheen: { everyMs: 5000, ms: 1200, h: 6 } },
  maxLevel: 5, costGrow: 1.6,
  eff: { pickDmg: 1, cycleMul: 0.85, capAdd: 2, speedMul: 1.2, fireMul: 0.8, bulletDmg: 4, value: 0.25 },
  ui: { line: '#434a78', bg: '#12142a', cellBg: '#1d2140', locked: '#2c3158', ready: ['#25a9d0', '#5fe0e8'], readyMs: 400, max: '#f2c860', buyFlash: '#dfe8ec', buyMs: 80, pipOn: '#f2c860', pipOff: '#2c3158', ruby: '#e8384a' }
};

const PAL = /*PALETTE*/;
const SPR_SRC = `/*SPRITES*/`;
const GLYPHS = '/*GLYPHS*/';

// ---------------------------------------------------------------- sprites
function hexRGB(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
function makeCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function rowsToCanvas(rows, keep, solid) {
  const h = rows.length, w = rows[0].length, c = makeCanvas(w, h), x = c.getContext('2d');
  const id = x.createImageData(w, h); let any = false;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const ch = rows[j][i]; if (ch === '.' || (keep && keep.indexOf(ch) < 0)) continue;
    const rgb = hexRGB(solid || PAL[ch]); const k = (j * w + i) * 4;
    id.data[k] = rgb[0]; id.data[k + 1] = rgb[1]; id.data[k + 2] = rgb[2]; id.data[k + 3] = 255; any = true;
  }
  x.putImageData(id, 0, 0); c.any = any; return c;
}
const SPR = {};
const VARIANT_B = { carrier: { u: 's', v: 't' }, miner: { x: 'p', y: 'q' } };
const CHAR_SPRITES = /^(carrier_(idle|walk|carry|lift|lower|turn)|miner_(ready|swing|stagger)|tray)$/;
(function parseSprites() {
  let cur = null;
  for (const line of SPR_SRC.split('\n')) {
    if (line.startsWith('@')) {
      const parts = line.slice(1).trim().split(/\s+/); const opts = {};
      for (const p of parts.slice(1)) { const [k, v] = p.split('='); opts[k] = v; }
      cur = { name: parts[0], emit: opts.e || '', rows: [[]] }; SPR[parts[0]] = cur; continue;
    }
    if (!cur || line.startsWith(';') || line.trim() === '') continue;
    if (line.startsWith('#frame')) { cur.rows.push([]); continue; }
    cur.rows[cur.rows.length - 1].push(line);
  }
  for (const n in SPR) {
    const s = SPR[n];
    s.w = s.rows[0][0].length; s.h = s.rows[0].length;
    s.f = s.rows.map(r => rowsToCanvas(r));
    s.fl = s.rows.map(r => rowsToCanvas(r.map(l => l.split('').reverse().join(''))));
    s.em = s.emit ? s.rows.map(r => rowsToCanvas(r, s.emit)) : null;
    s.eml = s.emit ? s.rows.map(r => rowsToCanvas(r.map(l => l.split('').reverse().join('')), s.emit)) : null;
    if (n.startsWith('ic_')) s.lock = rowsToCanvas(s.rows[0], null, CONFIG.ui.locked);
    // nhân vật: biến thể B chỉ đổi màu, sinh lúc tải từ sprite A (không vẽ riêng)
    const vb = n.startsWith('carrier_') ? VARIANT_B.carrier : n.startsWith('miner_') ? VARIANT_B.miner : null;
    if (vb) {
      const rB = s.rows.map(r => r.map(l => l.replace(/./g, ch => vb[ch] || ch)));
      s.fB = rB.map(r => rowsToCanvas(r)); s.flB = rB.map(r => rowsToCanvas(r.map(l => l.split('').reverse().join(''))));
    }
    // đèn mũ: toạ độ điểm mã H trong từng khung (nguồn headlamp đặt đúng điểm này)
    if (vb || n === 'tray') s.top = s.rows.map(r => r.findIndex(l => /[^.]/.test(l)));
    if (n.startsWith('miner_')) s.lamp = s.rows.map(r => { for (let j = 0; j < r.length; j++) { const i = r[j].indexOf('H'); if (i >= 0) return [i, j]; } return null; });
  }
})();
// đợt 3: tách đèn lồng thành cột (đứng yên) và chụp đèn (đung đưa ±1 điểm ở chế độ 'new')
function addSprite(name, frames, emit) {
  const s = { name, emit: emit || '', rows: frames }; SPR[name] = s;
  s.w = frames[0][0].length; s.h = frames[0].length;
  s.f = frames.map(r => rowsToCanvas(r)); s.fl = frames.map(r => rowsToCanvas(r.map(l => l.split('').reverse().join(''))));
  s.em = s.emit ? frames.map(r => rowsToCanvas(r, s.emit)) : null;
  s.eml = s.emit ? frames.map(r => rowsToCanvas(r.map(l => l.split('').reverse().join('')), s.emit)) : null;
  return s;
}
const LANTERN_CUT = { y0: 3, y1: 8, x0: 4 };   // chụp đèn: hàng 3–8, cột 4–8 của sprite lantern
(function splitLantern() {
  const rows = SPR.lantern.rows[0], C = LANTERN_CUT;
  const inLamp = (i, j) => j >= C.y0 && j <= C.y1 && i >= C.x0;
  addSprite('lantern_post', [rows.map((l, j) => l.split('').map((ch, i) => inLamp(i, j) ? '.' : ch).join(''))], 'HI');
  addSprite('lantern_lamp', [rows.map((l, j) => l.split('').map((ch, i) => inLamp(i, j) ? ch : '.').join(''))], 'HI');
})();
// ảnh pháp tuyến: hướng từ điểm tới tâm khối các điểm trong suốt trong ô 5x5 (ngoài biên = trong suốt), mã R=128+127nx, G=128+127ny
function normalCanvas(img) {
  const w = img.width, h = img.height, src = img.getContext('2d').getImageData(0, 0, w, h).data;
  const c = makeCanvas(w, h), x = c.getContext('2d'), id = x.createImageData(w, h), d = id.data;
  const opaque = (i, j) => i >= 0 && j >= 0 && i < w && j < h && src[(j * w + i) * 4 + 3] > 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    if (!opaque(i, j)) continue;
    let sx = 0, sy = 0, n = 0;
    for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) if (!opaque(i + u, j + v)) { sx += u; sy += v; n++; }
    let nx = 0, ny = 0;
    if (n > 0) { const mx = sx / n, my = sy / n, l = Math.hypot(mx, my); if (l > 1e-6) { nx = mx / l; ny = my / l; } }
    const k = (j * w + i) * 4; d[k] = Math.round(128 + 127 * nx); d[k + 1] = Math.round(128 + 127 * ny); d[k + 2] = 255; d[k + 3] = 255;
  }
  x.putImageData(id, 0, 0); return c;
}
function sprNormal(s, frame, flip) {
  const k = flip ? 1 : 0, c = s.nrm || (s.nrm = [[], []]);
  return c[k][frame] || (c[k][frame] = normalCanvas((flip ? s.fl : s.f)[frame]));
}
function spriteRows(name) { const s = SPR[name]; return s && CHAR_SPRITES.test(name) ? s.rows.map(r => r.slice()) : null; }

// rim-light masks: per frame and per facing, the first non-outline pixel from each side on the upper rows
const RIM_SPRITES = /^(carrier_|miner_|tray$|catapult$)/;
// thợ đào: bỏ qua cuốc (t, w, cán h) để viền sáng rơi lên thân người, không lên dụng cụ
function rimMasks(rows, skip) {
  const h = rows.length, w = rows[0].length, top = Math.round(h * CONFIG.rim.topPart), L = [], Rr = [];
  const body = ch => ch !== '.' && ch !== 'o' && !(skip && skip.indexOf(ch) >= 0);
  for (let j = 0; j < h; j++) {
    const l = new Array(w).fill('.'), r = new Array(w).fill('.');
    if (j < top) {
      for (let i = 0; i < w; i++) if (body(rows[j][i])) { l[i] = 'x'; break; }
      for (let i = w - 1; i >= 0; i--) if (body(rows[j][i])) { r[i] = 'x'; break; }
    }
    L.push(l.join('')); Rr.push(r.join(''));
  }
  return { L, R: Rr, c: {} };
}
for (const n in SPR) if (RIM_SPRITES.test(n)) {
  const s = SPR[n];
  const skip = n.startsWith('miner_') ? 'twh' : null;
  s.rim = [s.rows.map(r => rimMasks(r, skip)), s.rows.map(r => rimMasks(r.map(l => l.split('').reverse().join('')), skip))];
}
function rimCanvas(m, side, code) { const k = side + code; return m.c[k] || (m.c[k] = rowsToCanvas(m[side], null, PAL[code])); }

// ---------------------------------------------------------------- canvases
const W = CONFIG.W, H = CONFIG.H, SH = CONFIG.sceneH;
const logicCanvas = makeCanvas(W, H);
const L = logicCanvas.getContext('2d', { willReadFrequently: true });
const albedo = makeCanvas(W, SH), A = albedo.getContext('2d', { willReadFrequently: true });
const lightC = makeCanvas(W, SH), LC = lightC.getContext('2d');
const glowC = makeCanvas(W, SH), GC = glowC.getContext('2d');
const staticBg = makeCanvas(W, SH), SB = staticBg.getContext('2d');
// đợt 3: bộ đệm pháp tuyến, lớp tự phát sáng riêng, kết quả chiếu sáng, bloom
const normalC = makeCanvas(W, SH), NCX = normalC.getContext('2d', { willReadFrequently: true });
const staticNrm = makeCanvas(W, SH), SN = staticNrm.getContext('2d');
const emitC = makeCanvas(W, SH), EC = emitC.getContext('2d');
const litC = makeCanvas(W, SH), LIT = litC.getContext('2d');
const bloomC = makeCanvas(CONFIG.light2.bloomW, CONFIG.light2.bloomH), BC = bloomC.getContext('2d');
for (const c of [L, A, LC, SB, NCX, SN, EC, LIT]) c.imageSmoothingEnabled = false;
let lightMode = 'new';

let emitList = [];
function blit(ctx, img, x, y) { if (img) ctx.drawImage(img, Math.round(x), Math.round(y)); }
function px(ctx, color, x, y, w, h) { ctx.fillStyle = color; ctx.fillRect(Math.round(x), Math.round(y), w || 1, h || 1); }
// draw a sprite frame into the albedo pass; its emissive pixels are replayed after lighting
function spr(name, frame, x, y, flip, varB) {
  const s = SPR[name]; frame = frame % s.f.length;
  blit(A, (varB && s.fB ? (flip ? s.flB : s.fB) : (flip ? s.fl : s.f))[frame], x, y);
  if (lightMode === 'new') blit(NCX, sprNormal(s, frame, flip), x, y);
  if (s.em && s.em[frame].any) emitList.push([(flip ? s.eml : s.em)[frame], Math.round(x), Math.round(y)]);
  if (s.rim && lightMode === 'old') {   // rim light from the nearest big source, on the side facing it
    const cx = Math.round(x) + s.w / 2; let best = null;
    for (const [sx, code] of CONFIG.rim.sources) { const d = Math.abs(sx - cx); if (!best || d < best[0]) best = [d, sx, code]; }
    if (best[0] <= CONFIG.rim.maxDist) emitList.push([rimCanvas(s.rim[flip ? 1 : 0][frame], best[1] < cx ? 'L' : 'R', best[2]), Math.round(x), Math.round(y)]);
  }
}
function emitPx(color, x, y) { px(A, color, x, y); emitList.push([color, Math.round(x), Math.round(y)]); }

// ---------------------------------------------------------------- RNG
function rng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
let R = rng(CONFIG.seed);
let PR = rng(CONFIG.fx.seed);   // particles only: never touches the simulation stream
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));

// pile slots: 150 positions in the largest triangle, sorted by distance to base centre
const PILE_SLOTS = (function () {
  const r = rng(CONFIG.pile.slotSeed), out = [], P = CONFIG.pile;
  while (out.length < P.slots) {
    const x = (r() * 2 - 1) * P.maxHalfW, y = r() * P.maxH;
    if (y <= P.maxH * (1 - Math.abs(x) / P.maxHalfW)) out.push({ x, y, d: Math.hypot(x, y) });
  }
  out.sort((a, b) => a.d - b.d);
  out.forEach((s, i) => { s.k = i % 3; });
  return out;
})();
// belt surface: top row of the belt for each local column
const BELT_TOP = (function () {
  const s = SPR.belt, top = [];
  for (let i = 0; i < s.w; i++) { let y = 0; while (y < s.h && s.rows[0][y][i] !== '4' && s.rows[0][y][i] !== '5') y++; top.push(y); }
  // columns at the furnace end have no belt surface (hopper): keep the item at the height of the nearest belt column
  // instead of letting it drop to the ground just before it enters the furnace
  for (let i = s.w - 2; i >= 0; i--) if (top[i] >= s.h) top[i] = top[i + 1];
  return top;
})();

// ---------------------------------------------------------------- state
const U = CONFIG.upgrades, IDS = Object.keys(U);
let state, sim;
function wallMax(d) { return Math.round(CONFIG.wall.hpBase * Math.pow(CONFIG.wall.hpGrow, d - 1)); }
function reset() {
  R = rng(CONFIG.seed);
  const S = CONFIG.start;
  state = { crystals: S.crystals, rubies: S.rubies, depth: S.depth, wallHp: wallMax(S.depth), wallHpMax: wallMax(S.depth),
    minerCount: S.miners, carrierCount: S.carriers, pile: { amount: S.pile, rubies: 0 }, levels: {} };
  IDS.forEach(k => state.levels[k] = 0);
  sim = { t: 0, khoVach: 0, khoRuby: 0, dmgAcc: 0, freeze: 0, shake: 0, slide: 0, miners: [], carriers: [], bullets: [], ores: [],
    parts: [], flashes: [], beltItems: [], floats: [], proj: [], turretT: 0, recoil: 0, catT: 0, catFired: 9999,
    fireR: CONFIG.lights.fire.r, fireNext: 100, fireFlash: 0, fireGlow: 1e9, buyFlash: {} };
  PR = rng(CONFIG.fx.seed);
  const D = CONFIG.fx.dust;
  sim.fx = { smoke: [], embers: [], sparkles: [], smokeT: 0, emberT: 0, emberN: 0, pileT: 0, slabT: 0,
    dust: Array.from({ length: D.n }, () => { const a = PR() * Math.PI * 2, sp = D.minSp + PR() * (D.maxSp - D.minSp);
      return { x: D.x0 + PR() * (D.x1 - D.x0), y: D.y0 + PR() * (D.y1 - D.y0), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp }; }) };
  sim.ev = { next: 0, drips: [], bats: [], glints: [], emberLeft: 0, emberT: 0 }; scheduleEvent();
  ER = rng(CONFIG.erode.seed); sim.erode = erodeNew();
  SR = rng(CONFIG.sky.dust.seed);
  sim.shaft = Array.from({ length: CONFIG.sky.dust.n }, () => shaftSpawn(false));
  for (let i = 0; i < state.minerCount; i++) addMiner();
  for (let i = 0; i < state.carrierCount; i++) addCarrier(i * CONFIG.carrier.stagger);
}
// ---------------------------------------------------------------- đợt 3: khe trời, bụi trong luồng sáng, sự kiện nhỏ (chỉ là vẽ)
let SR = rng(CONFIG.sky.dust.seed);   // bụi trong luồng sáng: dòng riêng, không đụng mô phỏng
function shaftEdges(y) { const S = CONFIG.sky, k = (y - S.top[2]) / (S.bot[2] - S.top[2]); return [S.top[0] + (S.bot[0] - S.top[0]) * k, S.top[1] + (S.bot[1] - S.top[1]) * k]; }
function shaftSpawn(top) {
  const S = CONFIG.sky, y = top ? S.top[2] : S.top[2] + SR() * (S.bot[2] - S.top[2]), [l, r] = shaftEdges(y);
  return { x: l + 1 + SR() * (r - l - 2), y };
}
let skyOff = CONFIG.sky.start;
function skyPhase() { const P = CONFIG.sky.period; return (((skyOff + sim.t / 1000) % P) + P) % P; }
function skyNow() {
  const S = CONFIG.sky, ph = skyPhase(), K = S.keys; let a = K[K.length - 1], b = K[0], u = 0;
  for (let k = 0; k < K.length; k++) {
    const nx = K[(k + 1) % K.length], t1 = k + 1 < K.length ? nx[0] : S.period;
    if (ph >= K[k][0] && ph < t1) { a = K[k]; b = nx; u = (ph - K[k][0]) / (t1 - K[k][0]); break; }
  }
  const ca = hexRGB(a[1]), cb = hexRGB(b[1]), c = [0, 1, 2].map(j => (ca[j] + (cb[j] - ca[j]) * u) / 255);
  return { c, i: a[2] + (b[2] - a[2]) * u };
}
function scheduleEvent() { const E = CONFIG.ambience.events; sim.ev.next = (E.minS + PR() * (E.maxS - E.minS)) * 1000; }
function fireEvent(name) {
  const A = CONFIG.ambience, ev = sim.ev;
  if (name === 'drip') { const tp = A.dripTips[Math.floor(PR() * A.dripTips.length)]; ev.drips.push({ x: tp[0], y: tp[1] + 1, v: 0, hit: -1 }); }
  else if (name === 'bat') { const dir = PR() < 0.5 ? 1 : -1; ev.bats.push({ x: dir > 0 ? -5 : W, y0: A.bat.yMin + PR() * (A.bat.yMax - A.bat.yMin), dir, age: 0 }); }
  else if (name === 'embers') { ev.emberLeft += A.embers.n; ev.emberT = A.embers.ms / A.embers.n; }
  else if (name === 'glint') { const p = randomSlabCell(); if (p) ev.glints.push({ x: p.x, y: p.y, age: 0 }); }
  else return false;
  return true;
}
function updateEvents(dt) {
  const A = CONFIG.ambience, ev = sim.ev, s = dt / 1000, F = CONFIG.furnace;
  ev.next -= dt;
  if (ev.next <= 0) { const N = A.events.names; fireEvent(N[Math.floor(PR() * N.length)]); scheduleEvent(); }
  for (let i = ev.drips.length - 1; i >= 0; i--) {
    const d = ev.drips[i];
    if (d.hit < 0) { d.v += A.dripG * s; d.y += d.v * s; if (d.y >= CONFIG.footY) { d.y = CONFIG.footY; d.hit = 0; } }
    else { d.hit += dt; if (d.hit >= A.dripStarMs) ev.drips.splice(i, 1); }
  }
  for (let i = ev.bats.length - 1; i >= 0; i--) { const b = ev.bats[i]; b.age += dt; b.x += b.dir * A.bat.speed * s; if (b.x < -6 || b.x > W + 1) ev.bats.splice(i, 1); }
  if (ev.emberLeft > 0) {
    ev.emberT += dt; const every = A.embers.ms / A.embers.n;
    while (ev.emberT >= every && ev.emberLeft > 0) {
      ev.emberT -= every; ev.emberLeft--;
      sim.fx.embers.push({ x0: F.chimney[0] + Math.floor(PR() * 3) - 1, y: F.chimney[1] - 1, age: 0, ph: Math.floor(PR() * 4) });
    }
  }
  for (let i = ev.glints.length - 1; i >= 0; i--) { const g = ev.glints[i]; g.age += dt; if (g.age >= Math.max(A.glint.ms, 2 * A.glint.frameMs)) ev.glints.splice(i, 1); }
  const SD = CONFIG.sky.dust;
  for (const p of sim.shaft) {
    p.y += SD.fall * s;
    const [l, r] = shaftEdges(p.y);
    if (p.y > CONFIG.sky.bot[2] || p.x < l || p.x > r) Object.assign(p, shaftSpawn(true));
  }
}
function addMiner() {
  const M = CONFIG.miner, i = sim.miners.length, n = M.tiers.length;
  // slot order: front of tier 0..3, then back of tier 0..3
  sim.miners.push({ i, t: -((i * M.phaseK) % 1) * mineCycle(), back: 0, rest: 0, feet: M.tiers[i % n], x0: i < n ? M.frontX : M.backX });
}
function addCarrier(delay) { sim.carriers.push({ i: sim.carriers.length, x: CONFIG.carrier.dropX, st: 'start', t: delay || 0, load: null, anim: 0, ph: 0, prev: null, stT: 0 }); }
// đổi trạng thái thợ khuân; prev/stT/ph chỉ dùng để chọn khung vẽ, không đụng tới mô phỏng
function setSt(c, st) { c.prev = c.st; c.st = st; c.stT = 0; }

// derived stats
const lv = k => state.levels[k], E = CONFIG.eff;
const pickDmg = () => CONFIG.miner.dmg + E.pickDmg * lv('A');
const mineCycle = () => CONFIG.miner.cycle * Math.pow(E.cycleMul, lv('C'));
const carryCap = () => CONFIG.carrier.cap + E.capAdd * lv('E');
const carrySpeed = () => CONFIG.carrier.speed * Math.pow(E.speedMul, lv('F'));
const firePeriod = () => CONFIG.turret.period * Math.pow(E.fireMul, lv('G'));
const bulletDmg = () => CONFIG.turret.dmg + E.bulletDmg * lv('H');
const crystalValue = () => 1 + E.value * lv('I');
function pileShape() {
  const f = Math.min(state.pile.amount, CONFIG.pile.full) / CONFIG.pile.full;
  return { f, w: Math.round(10 + 35 * Math.sqrt(f)), h: Math.round(6 + 34 * Math.sqrt(f)) };
}
function cost(id) { return Math.round(U[id].cost * Math.pow(CONFIG.costGrow, lv(id))); }
function unlocked(id) { return !U[id].req || lv(U[id].req) >= 1; }
function canBuy(id) {
  if (!U[id] || !unlocked(id) || lv(id) >= CONFIG.maxLevel) return false;
  return (U[id].cur === 'r' ? state.rubies : state.crystals) >= cost(id);
}
function buy(id) {
  if (typeof id !== 'string' || !U.hasOwnProperty(id) || !canBuy(id)) return false;
  const c = cost(id);
  if (U[id].cur === 'r') state.rubies -= c; else state.crystals -= c;
  state.levels[id]++;
  if (id === 'B') { state.minerCount++; addMiner(); }
  if (id === 'D') { state.carrierCount++; addCarrier(0); }
  sim.buyFlash[id] = CONFIG.ui.buyMs;
  return true;
}

// ---------------------------------------------------------------- simulation
const DT = 1000 / 60;
function damageWall(n, hx, hy, bullet) {
  if (sim.slide > 0 && state.wallHp <= 0) return;
  state.wallHp -= n; sim.dmgAcc += n;
  erodeHit(hy, bullet && n >= CONFIG.erode.bigHit);   // chỉ là hình: gỡ điểm ảnh của phiến theo máu (dòng RNG riêng ER)
  // the ore piece starts at the point of the hit that crossed the threshold
  while (sim.dmgAcc >= CONFIG.ore.hpPerOre) { sim.dmgAcc -= CONFIG.ore.hpPerOre; spawnOre(hx, hy); }
  if (state.wallHp <= 0) breakWall();
}
function spawnOre(hx, hy) {
  const ruby = R() < CONFIG.ore.rubyChance;
  sim.ores.push({ x: hx - 1, y: hy, vx: -(18 + R() * 30), vy: -(20 + R() * 40), ruby, land: 0 });
}
function breakWall() {
  const B = CONFIG.wallBreak;
  sim.freeze = B.freezeMs; sim.shake = B.shakeMs;
  for (let i = 0; i < B.debris; i++)
    sim.parts.push({ x: CONFIG.wall.x + ri(0, 18), y: ri(10, 140), vx: -(20 + R() * 90), vy: -(10 + R() * 80), g: 260, life: 1400, spr: 'shard' + ri(3, 5) });
  for (let i = 0; i < B.bonusOre; i++) { if (R() < CONFIG.ore.rubyChance) state.pile.rubies++; else state.pile.amount++; }
  state.depth++; state.wallHpMax = wallMax(state.depth); state.wallHp = state.wallHpMax; sim.dmgAcc = 0;
  erodeFill(sim.erode);   // lớp mới: khối đầy lại, cMin = shift = 0 (đá về vị trí gốc, che bởi mảnh văng và rung)
  sim.slide = B.slideMs;
  for (const m of sim.miners) { m.back0 = m.back; m.back = B.minerBack; m.rest = B.minerRestMs; }   // back0: chỉ để vẽ cú lùi
}
// ---------------------------------------------------------------- vách vơi dần từng điểm ảnh (goi-viec-vach.md; chỉ là hình)
// khối = lưới 20x144 của sprite slab; mỗi lần tường mất máu gỡ ô ở mặt trái cho tới khi số ô đã gỡ = floor((1 − máu/máuTốiĐa)·N).
// Không gọi R (mô phỏng) hay PR (hạt môi trường): dòng ER riêng, hạt giống CONFIG.erode.seed.
const SLAB_W = SPR.slab.w, SLAB_H = SPR.slab.h, SLAB_ROWS = SPR.slab.rows[0];
const SLAB_CELLS = (function () { const a = []; for (let y = 0; y < SLAB_H; y++) for (let c = 0; c < SLAB_W; c++) if (SLAB_ROWS[y][c] !== '.') a.push(y * SLAB_W + c); return Int32Array.from(a); })();
const SLAB_N = SLAB_CELLS.length;
let ER = rng(CONFIG.erode.seed);
function erodeNew() {
  const n = SLAB_W * SLAB_H;
  const er = { alive: new Uint8Array(n), drawn: new Uint8Array(n), at: new Float64Array(n), col: new Int32Array(SLAB_W),
    remaining: 0, removed: 0, cMin: 0, shift: 0, drawnShift: 0, drawnT: -1e9, dirty: true, force: true, recent: [], dust: [] };
  erodeFill(er); return er;
}
function erodeFill(er) {
  er.alive.fill(0); er.col.fill(0); er.at.fill(-1e9);
  for (const k of SLAB_CELLS) { er.alive[k] = 1; er.col[k % SLAB_W]++; }
  er.remaining = SLAB_N; er.removed = 0; er.cMin = 0; er.shift = 0; er.recent = []; er.dirty = true; er.force = true;   // vẽ lại ngay, không chờ redrawMs
}
function erodeTarget() { return Math.max(0, Math.min(SLAB_N, Math.floor((1 - state.wallHp / state.wallHpMax) * SLAB_N))); }
// toạ độ x đang vẽ canvas phiến (chưa kể độ lệch lúc trượt): mặt phiến luôn chạm đầu cuốc tại CONFIG.wall.x
const slabDrawX = () => CONFIG.wall.x - sim.erode.drawnShift;
function erodeDust(k, glow, free) {
  const er = sim.erode, E = CONFIG.erode;
  if (!free && er.dust.length >= E.dustMax) return;
  const c = k % SLAB_W, y = (k - c) / SLAB_W, slideX = sim.slide > 0 ? Math.round(CONFIG.wallBreak.slideDist * sim.slide / CONFIG.wallBreak.slideMs) : 0;
  er.dust.push({ x: slabDrawX() + slideX + c, y, vx: -(E.dustVx[0] + ER() * (E.dustVx[1] - E.dustVx[0])), vy: -(E.dustVy[0] + ER() * (E.dustVy[1] - E.dustVy[0])),
    age: 0, c: glow ? PAL.e : PAL[SLAB_ROWS[y][c]], glow: !!glow });
}
function removeCell(k) {
  const er = sim.erode;
  er.alive[k] = 0; er.col[k % SLAB_W]--; er.remaining--; er.removed++; er.at[k] = sim.t; er.recent.push(k); er.dirty = true;
}
function erodeHit(py, big) {
  const er = sim.erode, E = CONFIG.erode;
  if (state.wallHp <= 0) {   // máu về 0: gỡ hết ô còn lại (bụi vẫn theo giới hạn), rồi chuỗi vỡ vách chạy như cũ
    for (const k of SLAB_CELLS) if (er.alive[k]) { removeCell(k); if (ER() < E.dustChance) erodeDust(k); }
    return;
  }
  const target = erodeTarget(); let glowLeft = big ? E.bigCells : 0;
  while (er.removed < target && er.remaining > 0) {
    while (er.col[er.cMin] === 0) er.cMin++;
    const c1 = Math.min(SLAB_W - 1, er.cMin + E.window); let best = -1, bs = Infinity;
    for (let c = er.cMin; c <= c1; c++) {
      if (!er.col[c]) continue;
      const pen = E.colWeight * (c - er.cMin);
      for (let y = 0, k = c; y < SLAB_H; y++, k += SLAB_W) {
        if (!er.alive[k]) continue;
        const sc = Math.abs(y - py) + pen + ER() * E.jitter;
        if (sc < bs) { bs = sc; best = k; }
      }
    }
    removeCell(best);
    if (glowLeft > 0) { glowLeft--; for (let q = 0; q < E.bigDust; q++) erodeDust(best, true); }   // P2: cú đánh lớn bật bụi tự phát sáng
    else if (ER() < E.dustChance) erodeDust(best);
  }
  erodeDetached();
  while (er.col[er.cMin] === 0 && er.cMin < SLAB_W - 1) er.cMin++;
  // the wall slides toward the miners by the depth of the deepest notch in front of a miner, so picks keep touching crystal;
  // less-mined rows then stand proud of that face by at most `window` pixels (the notches are what the player sees)
  let face = er.cMin;
  for (const m of sim.miners) {
    const row = m.feet - CONFIG.miner.hitUp; if (row < 0 || row >= SLAB_H) continue;
    let c = er.cMin; while (c < SLAB_W - 1 && !er.alive[row * SLAB_W + c]) c++;
    if (c > face) face = c;
  }
  er.shift = Math.max(er.shift, Math.min(face, er.cMin + E.window));
}
// P2 mảng rời: nhóm ô còn lại (liền 4 hướng) không nối tới cột cuối thì rơi cả nhóm, mỗi ô một hạt bụi (không tính giới hạn).
// Với colWeight > jitter mỗi hàng chỉ bị gỡ từ trái sang nên nhóm rời không xảy ra; vẫn kiểm để chắc.
const DET_SEEN = new Uint8Array(SLAB_W * SLAB_H), DET_Q = new Int32Array(SLAB_W * SLAB_H);
function erodeDetached() {
  const er = sim.erode, a = er.alive; if (!er.dirty) return;
  DET_SEEN.fill(0); let h = 0, t = 0;
  for (let y = 0; y < SLAB_H; y++) { const k = y * SLAB_W + SLAB_W - 1; if (a[k]) { DET_SEEN[k] = 1; DET_Q[t++] = k; } }
  while (h < t) {
    const k = DET_Q[h++], c = k % SLAB_W;
    if (c > 0 && a[k - 1] && !DET_SEEN[k - 1]) { DET_SEEN[k - 1] = 1; DET_Q[t++] = k - 1; }
    if (c < SLAB_W - 1 && a[k + 1] && !DET_SEEN[k + 1]) { DET_SEEN[k + 1] = 1; DET_Q[t++] = k + 1; }
    if (k >= SLAB_W && a[k - SLAB_W] && !DET_SEEN[k - SLAB_W]) { DET_SEEN[k - SLAB_W] = 1; DET_Q[t++] = k - SLAB_W; }
    if (k + SLAB_W < a.length && a[k + SLAB_W] && !DET_SEEN[k + SLAB_W]) { DET_SEEN[k + SLAB_W] = 1; DET_Q[t++] = k + SLAB_W; }
  }
  if (t === er.remaining) return;
  for (const k of SLAB_CELLS) if (a[k] && !DET_SEEN[k]) { removeCell(k); er.detached = (er.detached || 0) + 1; erodeDust(k, false, true); }
}
function updateErodeDust(dt) {
  const E = CONFIG.erode, d = sim.erode.dust, s = dt / 1000;
  for (let i = d.length - 1; i >= 0; i--) {
    const p = d[i]; p.age += dt;
    if (p.age >= E.dustMs) { d.splice(i, 1); continue; }
    p.vy += E.dustG * s; p.x += p.vx * s; p.y += p.vy * s;
    if (p.y > CONFIG.footY) { p.y = CONFIG.footY; p.vx = 0; p.vy = 0; }   // nằm lại trên mặt đất cho hết đời
  }
  const cut = sim.t - E.flashMs, r = sim.erode.recent;
  let i = 0; while (i < r.length && sim.erode.at[r[i]] <= cut) i++;
  if (i) r.splice(0, i);
}
// canvas phiến 20x144 + bản sáng hơn một bậc (dải bóng) + lớp tự phát sáng (mã d, e) + pháp tuyến (cùng thuật toán 5x5), vẽ lại từ khối
const slabC = makeCanvas(SLAB_W, SLAB_H), SLAB_BRIGHT = makeCanvas(SLAB_W, SLAB_H), slabEm = makeCanvas(SLAB_W, SLAB_H), slabNrm = makeCanvas(SLAB_W, SLAB_H);
const SLAB_IMG = [slabC, SLAB_BRIGHT, slabEm, slabNrm].map(c => { const g = c.getContext('2d'); return [g, g.createImageData(SLAB_W, SLAB_H)]; });
const SLAB_RGB = (function () {   // theo ô: màu gốc, màu sáng hơn một bậc (b->c, c->d, d->e), có tự phát sáng không
  const up = { b: 'c', c: 'd', d: 'e' }, base = [], bright = [], em = new Uint8Array(SLAB_W * SLAB_H);
  for (let y = 0; y < SLAB_H; y++) for (let c = 0; c < SLAB_W; c++) {
    const ch = SLAB_ROWS[y][c], k = y * SLAB_W + c; if (ch === '.') continue;
    base[k] = hexRGB(PAL[ch]); bright[k] = hexRGB(PAL[up[ch] || ch]); em[k] = SPR.slab.emit.indexOf(ch) >= 0 ? 1 : 0;
  }
  return { base, bright, em };
})();
const SLAB_CUT = [parseInt(PAL.e.slice(1, 3), 16), parseInt(PAL.e.slice(3, 5), 16), parseInt(PAL.e.slice(5, 7), 16)];
function redrawSlab() {
  const er = sim.erode, m = er.drawn; m.set(er.alive);
  er.drawnShift = er.shift; er.drawnT = sim.t; er.dirty = false; er.force = false;
  const [dA, dB, dE, dN] = SLAB_IMG.map(x => x[1].data);
  dA.fill(0); dB.fill(0); dE.fill(0); dN.fill(0);
  const op = (i, j) => i >= 0 && j >= 0 && i < SLAB_W && j < SLAB_H && m[j * SLAB_W + i] === 1;
  for (let j = 0; j < SLAB_H; j++) for (let i = 0; i < SLAB_W; i++) {
    const k = j * SLAB_W + i; if (!m[k]) continue;
    const cut = i > 0 && !m[k - 1];   // freshly exposed face: always the brightest crystal tone, so the slab keeps a lit edge as it thins
    const q = k * 4, a = cut ? SLAB_CUT : SLAB_RGB.base[k], b = cut ? SLAB_CUT : SLAB_RGB.bright[k];
    dA[q] = a[0]; dA[q + 1] = a[1]; dA[q + 2] = a[2]; dA[q + 3] = 255;
    dB[q] = b[0]; dB[q + 1] = b[1]; dB[q + 2] = b[2]; dB[q + 3] = 255;
    if (SLAB_RGB.em[k] || cut) { dE[q] = a[0]; dE[q + 1] = a[1]; dE[q + 2] = a[2]; dE[q + 3] = 255; }
    let sx = 0, sy = 0, n = 0;
    for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) if (!op(i + u, j + v)) { sx += u; sy += v; n++; }
    let nx = 0, ny = 0;
    if (n > 0) { const mx = sx / n, my = sy / n, l = Math.hypot(mx, my); if (l > 1e-6) { nx = mx / l; ny = my / l; } }
    dN[q] = Math.round(128 + 127 * nx); dN[q + 1] = Math.round(128 + 127 * ny); dN[q + 2] = 255; dN[q + 3] = 255;
  }
  for (const [g, id] of SLAB_IMG) g.putImageData(id, 0, 0);
}
// một ô còn lại ngẫu nhiên (dùng PR như cũ, giữ đúng 2 lần gọi PR để nhịp sự kiện môi trường không đổi); null nếu hết ô
function randomSlabCell() {
  const er = sim.erode, u = PR(); PR();
  if (er.remaining <= 0) return null;
  let n = Math.floor(u * er.remaining);
  for (const k of SLAB_CELLS) if (er.alive[k] && n-- === 0) { const c = k % SLAB_W; return { x: CONFIG.wall.x - er.shift + c, y: (k - c) / SLAB_W }; }
  return null;
}
function minerTimes() {
  const M = CONFIG.miner, cyc = mineCycle(), k = Math.min(1, cyc / (M.windup + M.strike + M.recover));
  return { cyc, w: M.windup * k, s: M.strike * k, r: M.recover * k };
}
function updateMiners(dt) {
  const T = minerTimes();
  const M = CONFIG.miner;
  sim.miners.forEach(m => {
    if (m.rest > 0) { m.rest -= dt; return; }
    if (m.back > 0) { m.backT = (m.backT || 0) + dt; if (m.backT >= 40) { m.backT = 0; m.back--; } }
    const before = m.t; m.t += dt;
    if (before < T.w && m.t >= T.w) {
      const hx = M.hitX, hy = m.feet - M.hitUp;      // this miner's own strike point
      sim.flashes.push({ x: hx, y: hy, r: CONFIG.lights.impact.rPick, life: CONFIG.lights.impact.ms, age: 0, small: true });
      for (let k = 0; k < M.sparks; k++) spark(hx - 1, hy);
      damageWall(pickDmg(), hx, hy);
    }
    if (m.t >= T.cyc) m.t -= T.cyc;
  });
}
function spark(x, y) { sim.parts.push({ x, y, vx: -(30 + R() * 70), vy: -(20 + R() * 60), g: 300, life: 220 + R() * 160, spark: true }); }
function updateTurret(dt) {
  sim.turretT += dt; if (sim.recoil > 0) sim.recoil -= dt;
  const P = firePeriod();
  while (sim.turretT >= P) {
    sim.turretT -= P;
    const [nx, ny] = CONFIG.turret.nozzle, tx = CONFIG.wall.x, ty = ri(CONFIG.turret.yMin, CONFIG.turret.yMax);
    const d = Math.hypot(tx - nx, ty - ny), sp = CONFIG.turret.speed / 1000;
    sim.bullets.push({ x: nx, y: ny, ux: (tx - nx) / d, uy: (ty - ny) / d, vx: (tx - nx) / d * sp, vy: (ty - ny) / d * sp, tx, ty });
    sim.recoil = CONFIG.turret.recoilMs;
    sim.flashes.push({ x: nx, y: ny, r: CONFIG.lights.muzzle.r, life: CONFIG.lights.muzzle.ms, age: 0, muzzle: true });
  }
  for (let i = sim.bullets.length - 1; i >= 0; i--) {
    const b = sim.bullets[i]; b.x += b.vx * dt; b.y += b.vy * dt;
    if (b.x >= b.tx) {
      sim.bullets.splice(i, 1);
      sim.flashes.push({ x: b.tx, y: b.ty, r: CONFIG.lights.impact.r, life: CONFIG.lights.impact.ms, age: 0 });
      for (let k = 0; k < CONFIG.turret.sparks; k++) spark(b.tx - 1, b.ty);
      damageWall(bulletDmg(), b.tx, b.ty, true);
    }
  }
}
function updateOres(dt) {
  for (let i = sim.ores.length - 1; i >= 0; i--) {
    const o = sim.ores[i];
    if (o.land > 0) { o.land -= dt; if (o.land <= 0) { sim.ores.splice(i, 1); } continue; }
    o.vy += 300 * dt / 1000; o.x += o.vx * dt / 1000; o.y += o.vy * dt / 1000;
    if (o.y >= CONFIG.footY) { o.y = CONFIG.footY; o.land = 350; if (o.ruby) sim.khoRuby++; else sim.khoVach++; }
  }
}
function updateCatapult(dt) {
  const C = CONFIG.catapult; sim.catT += dt; sim.catFired += dt;
  if (sim.catT >= C.period) {
    sim.catT -= C.period;
    const total = sim.khoVach + sim.khoRuby;
    if (total > 0) {
      const n = Math.min(C.take, total), r = Math.min(sim.khoRuby, n);
      sim.khoRuby -= r; sim.khoVach -= (n - r);
      sim.proj.push({ t: 0, n: n - r, r, ruby: r > 0 });
      sim.catFired = 0;
    }
  }
  for (let i = sim.proj.length - 1; i >= 0; i--) {
    const p = sim.proj[i]; p.t += dt;
    if (p.t >= C.flight) {
      sim.proj.splice(i, 1);
      state.pile.amount += p.n; state.pile.rubies += p.r;
      const ps = pileShape();
      for (let k = 0; k < C.splash; k++)
        sim.parts.push({ x: CONFIG.pile.x, y: CONFIG.footY - ps.h + 2, vx: (R() * 2 - 1) * 50, vy: -(30 + R() * 40), g: 260, life: 900, spr: 'shard3' });
    }
  }
}
function projPos(p) {
  const C = CONFIG.catapult, k = Math.min(1, p.t / C.flight), ps = pileShape();
  const x0 = 258, y0 = 129, x1 = CONFIG.pile.x, y1 = CONFIG.footY - ps.h + 3;
  return { x: x0 + (x1 - x0) * k, y: y0 + (y1 - y0) * k - 4 * C.arc * k * (1 - k) };
}
function updateCarriers(dt) {
  const C = CONFIG.carrier, sp = carrySpeed() / 1000, ps = pileShape();
  const target = CONFIG.pile.x - ps.w - 7;
  const walkK = CONFIG.anim.carrier.walkScale ? carrySpeed() / C.speed : 1;   // bước chân theo tốc độ đi: không trượt chân
  for (const c of sim.carriers) {
    c.stT += dt;
    if (c.st === 'start') { c.t -= dt; if (c.t <= 0) setSt(c, 'toPile'); continue; }
    if (c.st === 'toPile') {
      c.anim += dt; c.ph += dt * walkK; c.x += sp * dt;
      if (c.x >= target) { c.x = target; setSt(c, 'load'); c.t = C.loadMs; }
    } else if (c.st === 'load' || c.st === 'wait') {
      if (c.x < target - 1) { setSt(c, 'toPile'); continue; }
      c.x = Math.min(c.x, target);
      c.t -= dt;
      if (c.t <= 0) {
        if (state.pile.rubies > 0) { state.pile.rubies--; c.load = { n: 1, ruby: true }; }
        else if (state.pile.amount > 0) { const n = Math.min(carryCap(), state.pile.amount); state.pile.amount -= n; c.load = { n, ruby: false }; }
        if (c.load) setSt(c, 'toBelt'); else if (c.st !== 'wait') setSt(c, 'wait');
      }
    } else if (c.st === 'toBelt') {
      c.anim += dt; c.ph += dt * walkK; c.x -= sp * dt;
      if (c.x <= C.dropX) { c.x = C.dropX; sim.beltItems.push({ u: 0, n: c.load.n, ruby: c.load.ruby }); c.load = null; setSt(c, 'toPile'); }
    }
  }
}
function updateBelt(dt) {
  const hs = CONFIG.belt.speed * 40 / Math.hypot(40, 15) / 1000;
  for (let i = sim.beltItems.length - 1; i >= 0; i--) {
    const b = sim.beltItems[i]; b.u += hs * dt;
    if (b.u >= 38) {
      sim.beltItems.splice(i, 1);
      let txt;
      if (b.ruby) { state.rubies += 1; txt = '+1'; }
      else { const add = Math.max(1, Math.floor(b.n * crystalValue())); state.crystals += add; txt = '+' + add; }
      sim.fireFlash = CONFIG.furnace.flashMs; sim.fireGlow = 0;
      sim.floats.push({ x: 56, y: 118, t: 0, txt });
    }
  }
}
function updateFx(dt) {
  for (let i = sim.parts.length - 1; i >= 0; i--) {
    const p = sim.parts[i]; p.life -= dt;
    p.vy += p.g * dt / 1000; p.x += p.vx * dt / 1000; p.y += p.vy * dt / 1000;
    if (p.y > CONFIG.footY - 1) { p.y = CONFIG.footY - 1; p.vx *= 0.4; p.vy = -p.vy * 0.25; }
    if (p.life <= 0) sim.parts.splice(i, 1);
  }
  // chớp: sprite và nguồn sáng kiểu cũ sống `life` ms; nguồn sáng mới tắt dần trong light2 ms (chỉ là vẽ, không đụng mô phỏng)
  const FL = CONFIG.light2.sources.impact.ms;
  for (let i = sim.flashes.length - 1; i >= 0; i--) { const f = sim.flashes[i]; f.age += dt; if (f.age >= Math.max(f.life, f.small ? 0 : FL)) sim.flashes.splice(i, 1); }
  for (let i = sim.floats.length - 1; i >= 0; i--) { sim.floats[i].t += dt; if (sim.floats[i].t >= CONFIG.furnace.floatMs) sim.floats.splice(i, 1); }
  const F = CONFIG.lights.fire;
  sim.fireNext -= dt;
  if (sim.fireNext <= 0) { sim.fireR = F.rs[Math.floor(R() * F.rs.length)]; sim.fireNext = F.minMs + R() * (F.maxMs - F.minMs); }
  if (sim.fireFlash > 0) sim.fireFlash -= dt;
  if (sim.fireGlow < 1e9) sim.fireGlow += dt;
  if (sim.shake > 0) sim.shake -= dt;
  if (sim.slide > 0) sim.slide -= dt;
  for (const k in sim.buyFlash) { sim.buyFlash[k] -= dt; if (sim.buyFlash[k] <= 0) delete sim.buyFlash[k]; }
  updateErodeDust(dt);
  updateAmbient(dt);
}
function updateAmbient(dt) {
  const X = CONFIG.fx, f = sim.fx, F = CONFIG.furnace, s = dt / 1000;
  f.smokeT += dt;
  while (f.smokeT >= X.smoke.everyMs) { f.smokeT -= X.smoke.everyMs; f.smoke.push({ x: F.chimney[0], y: F.chimney[1] - 1, age: 0 }); }
  for (let i = f.smoke.length - 1; i >= 0; i--) { const p = f.smoke[i]; p.age += dt; p.y -= X.smoke.rise * s; p.x += X.smoke.drift * s; if (p.age >= X.smoke.lifeMs) f.smoke.splice(i, 1); }
  f.emberT += dt;
  while (f.emberT >= X.ember.everyMs) {
    f.emberT -= X.ember.everyMs;
    const door = f.emberN++ % 2 === 0, x0 = door ? F.x + F.fireAt[0] + 2 + Math.floor(PR() * 4) : F.chimney[0] + Math.floor(PR() * 3) - 1;
    f.embers.push({ x0, y: door ? F.y + F.fireAt[1] : F.chimney[1] - 1, age: 0, ph: Math.floor(PR() * 4) });
  }
  for (let i = f.embers.length - 1; i >= 0; i--) { const p = f.embers[i]; p.age += dt; p.y -= X.ember.rise * s; if (p.age >= X.ember.lifeMs) f.embers.splice(i, 1); }
  const D = X.dust;
  for (const p of f.dust) {
    p.x += p.vx * s; p.y += p.vy * s;
    if (p.x < D.x0) p.x += D.x1 - D.x0; if (p.x > D.x1) p.x -= D.x1 - D.x0;
    if (p.y < D.y0) p.y += D.y1 - D.y0; if (p.y > D.y1) p.y -= D.y1 - D.y0;
  }
  f.pileT += dt; f.slabT += dt;
  while (f.pileT >= X.sparkle.pileMs) {
    f.pileT -= X.sparkle.pileMs;
    const n = Math.ceil(PILE_SLOTS.length * pileShape().f);
    if (n > 0) { const sl = PILE_SLOTS[Math.floor(PR() * n)]; f.sparkles.push({ x: Math.round(CONFIG.pile.x + sl.x), y: Math.round(CONFIG.footY - sl.y - 2), age: 0 }); }
  }
  while (f.slabT >= X.sparkle.slabMs) { f.slabT -= X.sparkle.slabMs; const p = randomSlabCell(); if (p) f.sparkles.push({ x: p.x, y: p.y, age: 0, slab: true }); }
  for (let i = f.sparkles.length - 1; i >= 0; i--) { const p = f.sparkles[i]; p.age += dt; if (p.age >= 2 * X.sparkle.frameMs) f.sparkles.splice(i, 1); }
  updateEvents(dt);
}
function tick() {
  sim.t += DT;
  if (sim.freeze > 0) { sim.freeze -= DT; return; }
  updateMiners(DT); updateTurret(DT); updateOres(DT); updateCatapult(DT); updateCarriers(DT); updateBelt(DT); updateFx(DT);
}

// ---------------------------------------------------------------- lighting
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const lightCache = {};
function lightSprite(r, color) {
  const key = r + color; if (lightCache[key]) return lightCache[key];
  const P = CONFIG.light, pad = P.ditherPx, size = 2 * (r + pad) + 1, c = makeCanvas(size, size), x = c.getContext('2d');
  const id = x.createImageData(size, size), rgb = hexRGB(color), bounds = P.bands.map(b => b * r);
  const level = band => band < P.levels.length ? P.levels[band] : 0;
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const d = Math.hypot(i - r - pad, j - r - pad);
    let band = 0; while (band < bounds.length && d > bounds[band]) band++;
    if (band > 0 && d - bounds[band - 1] <= pad && BAYER[j % 4][i % 4] < 8) band--;
    const a = level(band); if (!a) continue;
    const k = (j * size + i) * 4; id.data[k] = rgb[0]; id.data[k + 1] = rgb[1]; id.data[k + 2] = rgb[2]; id.data[k + 3] = Math.round(a * 255);
  }
  x.putImageData(id, 0, 0); c.off = r + pad; lightCache[key] = c; return c;
}
function collectLights() {
  if (lightMode === 'new') return collectLights2();
  const out = [], Lt = CONFIG.lights, t = sim.t, ps = pileShape();
  const add = (x, y, r, c, kind) => out.push([x, y, r, c, kind, 1]);
  add(Lt.fire.x, Lt.fire.y, sim.fireR + (sim.fireFlash > 0 ? CONFIG.furnace.flashR : 0), Lt.fire.c, 'fire');
  const wr = Lt.wall.rs[Math.floor(t / Lt.wall.ms) % Lt.wall.rs.length];
  for (const [x, y] of Lt.wall.pts) add(x, y, wr, Lt.wall.c, 'wall');
  add(CONFIG.pile.x, CONFIG.footY - Math.round(ps.h / 3), Math.round(28 + 20 * ps.f), Lt.pile.c, 'pile');
  const rr = Lt.ruby.rs[Math.floor(t / Lt.ruby.ms) % Lt.ruby.rs.length];
  for (let k = 0; k < Math.min(6, state.pile.rubies); k++) add(rubyX(k), rubyY(k), rr, Lt.ruby.c, 'ruby');
  for (const [x, y] of BG_CRYSTALS) add(x, y, Lt.bgcrystal.r, Lt.bgcrystal.c, 'bgcrystal');
  const lr = Lt.lantern.rs[Math.floor(t / Lt.lantern.ms) % Lt.lantern.rs.length];
  for (const [x, y] of CONFIG.lanterns) add(x, y, lr, Lt.lantern.c, 'lantern');
  const AC = CONFIG.anim.carrier;
  for (const c of sim.carriers) add(Math.round(c.x) + AC.lightDx, AC.lanes[c.i % 2] - AC.lightUp, Lt.actor.r, Lt.actor.c, 'actor');
  const H = Lt.headlamp;
  for (const m of sim.miners) { const p = minerPose(m), q = SPR[p.name].lamp[p.fr]; add(p.cx + q[0], p.cy + q[1], H.r, H.c, 'headlamp'); }
  for (const c of sim.carriers) if (c.load) add(Math.round(c.x) + AC.carryDx, AC.lanes[c.i % 2] - AC.carryUp, Lt.carry.r, c.load.ruby ? Lt.carry.cRuby : Lt.carry.c, 'carry');
  for (const b of sim.beltItems) { const p = beltPos(b); add(p.x + 2, p.y + 2, Lt.carry.r, b.ruby ? Lt.carry.cRuby : Lt.carry.c, 'carry'); }
  for (const b of sim.bullets) add(b.x, b.y, Lt.bullet.r, Lt.bullet.c, 'bullet');
  for (const f of sim.flashes) if (!f.small && f.age < f.life) add(f.x, f.y, f.r, f.muzzle ? Lt.muzzle.c : Lt.impact.c, f.muzzle ? 'muzzle' : 'impact');
  return out;
}
const BG_CRYSTALS = [[70, 40], [160, 24], [120, 72], [236, 50], [270, 30]];
// ---------------------------------------------------------------- đợt 3: ánh sáng mượt (chế độ 'new')
const NOISE = (function () { const r = rng(31), a = new Float32Array(256); for (let i = 0; i < 256; i++) a[i] = r() * 2 - 1; return a; })();
function nz(x) {   // nhiễu giá trị mượt 1 chiều, [-1, 1]
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f), a = NOISE[((i % 256) + 256) % 256], b = NOISE[(((i + 1) % 256) + 256) % 256];
  return a + (b - a) * u;
}
const TAU = Math.PI * 2;
function fireBase(t) { const F = CONFIG.light2.sources.fire; return F.i * (1 + F.n1 * nz(F.f1 * t) + F.n2 * nz(F.f2 * t)); }
function lanternSway(j) { return Math.round(Math.sin(TAU * sim.t / 1000 / CONFIG.light2.sources.lantern.swayT + 2 * j)); }
function fireflies() {
  const A = CONFIG.ambience.fireflies, t = sim.t / 1000, out = [];
  for (let q = 0; q < A.n; q++) {
    const h = A.homes[q < A.n / 2 ? 0 : 1];
    out.push({ x: Math.round(h[0] + A.ax * Math.sin(t / A.tx + q)), y: Math.round(h[1] + A.ay * Math.sin(t / A.ty + 2 * q)), i: A.i * Math.max(0, Math.sin(TAU * t / A.T + q)) });
  }
  return out;
}
function wallGlintMul() {
  const G = CONFIG.ambience.glint; let m = 0;
  for (const g of sim.ev.glints) if (g.age < G.ms) m = Math.max(m, G.wallMul * Math.sin(Math.PI * g.age / G.ms));
  return 1 + m;
}
function collectLights2() {
  const out = [], S = CONFIG.light2.sources, Lt = CONFIG.lights, t = sim.t / 1000, ps = pileShape();
  const add = (x, y, r, c, kind, i, base) => { const o = [x, y, r, c, kind, i]; if (base !== undefined) o.push(base); out.push(o); };
  const base = fireBase(t), ga = sim.fireGlow;
  add(Lt.fire.x, Lt.fire.y, S.fire.r, S.fire.c, 'fire', base * (ga < S.fire.flashMs ? 1 + S.fire.flash * Math.sin(Math.PI * ga / S.fire.flashMs) : 1), base);
  const gm = wallGlintMul(), EL = CONFIG.erode.lightMin, left = EL + (1 - EL) * sim.erode.remaining / SLAB_N;   // đèn vách theo lượng pha lê còn lại
  Lt.wall.pts.forEach(([x, y], k) => add(x, y, S.wall.r, S.wall.c, 'wall', S.wall.i * (1 + S.wall.amp * Math.sin(TAU * t / S.wall.T + 2 * k)) * gm * left));
  add(CONFIG.pile.x, CONFIG.footY - Math.round(ps.h / 3), Math.round(S.pile.r0 + S.pile.rK * ps.f), S.pile.c, 'pile', S.pile.i);
  const ri_ = S.ruby.i * (1 + S.ruby.amp * Math.sin(TAU * t / S.ruby.T));
  for (let k = 0; k < Math.min(6, state.pile.rubies); k++) add(rubyX(k), rubyY(k), S.ruby.r, S.ruby.c, 'ruby', ri_);
  BG_CRYSTALS.forEach(([x, y], m) => add(x, y, S.bgcrystal.r, S.bgcrystal.c, 'bgcrystal', S.bgcrystal.i * (1 + S.bgcrystal.amp * Math.sin(TAU * t / S.bgcrystal.T[m]))));
  CONFIG.lanterns.forEach(([x, y], j) => add(x + lanternSway(j), y, S.lantern.r, S.lantern.c, 'lantern', S.lantern.i * (1 + S.lantern.amp * nz(S.lantern.f * t + 10 * j))));
  const AC = CONFIG.anim.carrier;
  for (const c of sim.carriers) add(Math.round(c.x) + AC.lightDx, AC.lanes[c.i % 2] - AC.lightUp, S.actor.r, S.actor.c, 'actor', S.actor.i);
  for (const m of sim.miners) { const p = minerPose(m), q = SPR[p.name].lamp[p.fr]; add(p.cx + q[0], p.cy + q[1], S.headlamp.r, S.headlamp.c, 'headlamp', S.headlamp.i); }
  for (const c of sim.carriers) if (c.load) add(Math.round(c.x) + AC.carryDx, AC.lanes[c.i % 2] - AC.carryUp, S.carry.r, c.load.ruby ? Lt.carry.cRuby : Lt.carry.c, 'carry', S.carry.i);
  for (const b of sim.beltItems) { const p = beltPos(b); add(p.x + 2, p.y + 2, S.carry.r, b.ruby ? Lt.carry.cRuby : Lt.carry.c, 'carry', S.carry.i); }
  for (const b of sim.bullets) add(b.x, b.y, S.bullet.r, S.bullet.c, 'bullet', S.bullet.i);
  for (const f of sim.flashes) if (!f.small) {
    const D = f.muzzle ? S.muzzle : S.impact; if (f.age >= D.ms) continue;
    add(f.x, f.y, D.r, D.c, f.muzzle ? 'muzzle' : 'impact', D.i * Math.pow(1 - f.age / D.ms, 2));
  }
  const DL = CONFIG.ambience.dripLight, DS = CONFIG.ambience.dripStarMs;
  for (const d of sim.ev.drips) if (d.hit >= 0) add(d.x, d.y, DL.r, S.impact.c, 'impact', DL.i * Math.pow(1 - d.hit / DS, 2));
  for (const f of fireflies()) if (f.i > 0) add(f.x, f.y, S.firefly.r, S.firefly.c, 'firefly', f.i);
  return out;
}
const NPX = W * SH;
const Lr = new Float32Array(NPX), Lg = new Float32Array(NPX), Lb = new Float32Array(NPX);
const Hr = new Float32Array(NPX), Hg = new Float32Array(NPX), Hb = new Float32Array(NPX);
const NX = new Float32Array(NPX), NY = new Float32Array(NPX), NF = new Uint8Array(NPX);
const AMB = (function () {   // môi trường theo hàng y
  const L2 = CONFIG.light2, a = hexRGB(L2.ambTop), b = hexRGB(L2.ambBot), out = [new Float32Array(SH), new Float32Array(SH), new Float32Array(SH)];
  for (let y = 0; y < SH; y++) for (let j = 0; j < 3; j++) out[j][y] = (a[j] + (b[j] - a[j]) * y / (SH - 1)) / 255;
  return out;
})();
const attCache = {};
function attMap(r) {   // suyGiảm(d/r) = (1 - u²)², tính sẵn một lần cho mỗi bán kính
  if (attCache[r]) return attCache[r];
  const n = 2 * r + 1, m = new Float32Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const u2 = ((i - r) * (i - r) + (j - r) * (j - r)) / (r * r); m[j * n + i] = u2 < 1 ? (1 - u2) * (1 - u2) : 0; }
  return (attCache[r] = m);
}
const SHAFT = (function () {   // trọng số w(p) của luồng sáng khe trời
  const S = CONFIG.sky, idx = [], w = [];
  for (let y = S.top[2]; y <= S.bot[2]; y++) {
    const [l, r] = shaftEdges(y);
    for (let x = Math.floor(l); x <= Math.ceil(r); x++) {
      const v = Math.min(1, Math.min(x - l, r - x) / S.edge);
      if (v > 0) { idx.push(y * W + x); w.push(v); }
    }
  }
  return { idx: Int32Array.from(idx), w: Float32Array.from(w) };
})();
const rgbCache = {};
function rgb01(c) { return rgbCache[c] || (rgbCache[c] = hexRGB(c).map(v => v / 255)); }
const litID = LIT.createImageData(W, SH);
let lastLights = null;
function lightNew(lights) {
  const L2 = CONFIG.light2, ad = A.getImageData(0, 0, W, SH).data, nd = NCX.getImageData(0, 0, W, SH).data;
  for (let k = 0, q = 0; k < NPX; k++, q += 4) {
    const r = nd[q], g = nd[q + 1];
    if (r === 128 && g === 128) NF[k] = 0; else { NF[k] = 1; NX[k] = (r - 128) / 127; NY[k] = (g - 128) / 127; }
  }
  for (let y = 0, k = 0; y < SH; y++) {
    const ar = AMB[0][y], ag = AMB[1][y], ab = AMB[2][y];
    for (let x = 0; x < W; x++, k++) { Lr[k] = ar; Lg[k] = ag; Lb[k] = ab; }
  }
  Hr.fill(0); Hg.fill(0); Hb.fill(0);
  const HZ = L2.hazeKinds, KM = L2.massK, M0 = L2.massMin, M1 = L2.massMax;
  for (const Lt of lights) {
    const x = Math.round(Lt[0]), y = Math.round(Lt[1]), r = Lt[2], i = Lt[5];
    if (!(i > 0) || r < 1) continue;
    const col = rgb01(Lt[3]), cr = col[0] * i, cg = col[1] * i, cb = col[2] * i, hz = HZ.indexOf(Lt[4]) >= 0;
    const m = attMap(r), n = 2 * r + 1;
    const y0 = Math.max(0, y - r), y1 = Math.min(SH - 1, y + r), x0 = Math.max(0, x - r), x1 = Math.min(W - 1, x + r);
    for (let yy = y0; yy <= y1; yy++) {
      let mi = (yy - y + r) * n + (x0 - x + r), k = yy * W + x0;
      for (let xx = x0; xx <= x1; xx++, mi++, k++) {
        const a = m[mi]; if (a === 0) continue;
        let f = a;
        if (NF[k]) {
          const dx = x - xx, dy = y - yy, d = Math.sqrt(dx * dx + dy * dy);
          if (d > 0) { let q = 1 + KM * (NX[k] * dx + NY[k] * dy) / d; q = q < M0 ? M0 : (q > M1 ? M1 : q); f *= q; }
        }
        Lr[k] += cr * f; Lg[k] += cg * f; Lb[k] += cb * f;
        if (hz) { const a2 = a * a; Hr[k] += cr * a2; Hg[k] += cg * a2; Hb[k] += cb * a2; }
      }
    }
  }
  const sky = skyNow(), S = CONFIG.sky, sl = sky.i * S.lightK, sh = sky.i * S.hazeK / L2.haze;
  for (let j = 0; j < SHAFT.idx.length; j++) {
    const k = SHAFT.idx[j], w = SHAFT.w[j];
    Lr[k] += sky.c[0] * sl * w; Lg[k] += sky.c[1] * sl * w; Lb[k] += sky.c[2] * sl * w;
    Hr[k] += sky.c[0] * sh * w; Hg[k] += sky.c[1] * sh * w; Hb[k] += sky.c[2] * sh * w;
  }
  const od = litID.data, cp = L2.comp, gn = L2.compGain, lr = L2.lift[0], lg = L2.lift[1], lb = L2.lift[2], hzK = L2.haze;
  for (let k = 0, q = 0; k < NPX; k++, q += 4) {
    let r = ad[q] / 255 * Lr[k], g = ad[q + 1] / 255 * Lg[k], b = ad[q + 2] / 255 * Lb[k];
    r = r / (1 + cp * r) * gn; g = g / (1 + cp * g) * gn; b = b / (1 + cp * b) * gn;
    r += (1 - r) * lr; g += (1 - g) * lg; b += (1 - b) * lb;
    r += Hr[k] * hzK; g += Hg[k] * hzK; b += Hb[k] * hzK;
    od[q] = r * 255; od[q + 1] = g * 255; od[q + 2] = b * 255; od[q + 3] = 255;
  }
  LIT.putImageData(litID, 0, 0);
  LIT.drawImage(emitC, 0, 0);
  // bloom: lớp tự phát sáng thu nhỏ rồi phóng lại có làm mượt, cộng màu nhẹ (chỗ duy nhất bật smoothing)
  BC.clearRect(0, 0, bloomC.width, bloomC.height);
  BC.imageSmoothingEnabled = true; BC.drawImage(emitC, 0, 0, bloomC.width, bloomC.height);
  LIT.imageSmoothingEnabled = true; LIT.globalCompositeOperation = 'lighter'; LIT.globalAlpha = L2.bloomA;
  LIT.drawImage(bloomC, 0, 0, W, SH);
  LIT.globalAlpha = 1; LIT.globalCompositeOperation = 'source-over'; LIT.imageSmoothingEnabled = false;
}
function drawEmits(ctx, sx, sy) {
  for (const e of emitList) {
    const [img, x, y] = e;
    if (typeof img === 'string') { ctx.fillStyle = img; ctx.fillRect(x + sx, y + sy, 1, 1); }
    else if (e.length > 3) ctx.drawImage(img, e[3], e[4], e[5], e[6], x + sx, y + sy, e[5], e[6]);
    else ctx.drawImage(img, x + sx, y + sy);
  }
}
const rubyX = k => CONFIG.pile.x + (k % 3 - 1) * 5;
const rubyY = k => 135 - Math.floor(k / 3) * 4;
function beltPos(b) {
  const x = CONFIG.belt.x + 39 - b.u, col = Math.max(0, Math.min(39, Math.round(x - CONFIG.belt.x)));
  return { x: Math.round(x) - 2, y: CONFIG.belt.y + BELT_TOP[col] - 5 };
}

// ---------------------------------------------------------------- scene drawing
function buildStatic() {
  SB.fillStyle = PAL.o; SB.fillRect(0, 0, W, SH);
  blit(SB, SPR.bg.f[0], 0, 0);   // cave back wall, ceiling, tunnel, niche, crystal clusters, ridges (y 0-143)
  blit(SB, SPR.scaffold.f[0], CONFIG.scaffold.x, CONFIG.scaffold.y);
  const g = SPR.ground;
  for (let x = 0; x < W; x += 16) blit(SB, g.f[((x * 7) >> 4) % 3 === 0 ? 1 : 0], x, CONFIG.groundY);
  SB.fillStyle = PAL['2']; SB.fillRect(0, CONFIG.groundY + 8, W, SH - CONFIG.groundY - 8);
  // pháp tuyến lớp tĩnh: phẳng (128,128) ở vách sau, trần, cửa hầm, đất; giàn giáo có khối
  SN.fillStyle = 'rgb(128,128,255)'; SN.fillRect(0, 0, W, SH);
  blit(SN, normalCanvas(SPR.scaffold.f[0]), CONFIG.scaffold.x, CONFIG.scaffold.y);
}
const SKY_HOLES = (function () { const out = [], r = SPR.skycrack.rows[0]; for (let j = 0; j < r.length; j++) for (let i = 0; i < r[j].length; i++) if (r[j][i] !== '.') out.push([i, j]); return out; })();
function skyCSS() { const c = skyNow().c; return 'rgb(' + c.map(v => Math.round(v * 255)).join(',') + ')'; }
// bóng chân (chế độ 'new'): dải 1 điểm dưới chân, vẽ vào albedo sau lớp tĩnh, trước nhân vật
function drawFootShadows() {
  const SHd = CONFIG.light2.shadow, g = PAL[SHd.ground], AC = CONFIG.anim.carrier;
  for (const c of sim.carriers) px(A, g, Math.round(c.x) + 1, SHd.y, SPR.carrier_idle.w - 2, 1);
  for (const m of sim.miners) {
    const p = minerPose(m), bw = CONFIG.anim.miner.bodyW;   // bóng theo bề ngang thân (7) trừ 2, bắt đầu từ mép trái thân + 1
    px(A, m.feet === CONFIG.footY ? g : PAL[SHd.plank], p.x + 1, m.feet + 1, bw - 2, 1);
  }
  px(A, g, CONFIG.catapult.x + 1, SHd.y, SPR.catapult.w - 2, 1);
  for (const [lx, ly] of CONFIG.lanterns) px(A, g, lx - LANTERN_LAMP[0] + 1, SHd.y, SPR.lantern.w - 2, 1);
}
const moundCache = {};
const MOUND_TEX = ['bbbabbbbcbbb', 'bbaabbbcdcbb', 'bcbbbbbbcbab', 'cdcbbabbbbaa', 'bcbbaabbbbbb', 'bbbbbabbbcbb'];
function mound(w, h) {
  const key = w + 'x' + h; if (moundCache[key]) return moundCache[key];
  const c = makeCanvas(2 * w + 1, h + 1), rows = [];
  for (let y = 0; y <= h; y++) rows.push(new Array(2 * w + 1).fill('.'));
  for (let dx = -w; dx <= w; dx++) {
    const ch = Math.max(1, Math.round(h * (1 - Math.abs(dx) / (w + 1))));
    for (let k = 0; k < ch; k++) {
      const y = h - k; let col = MOUND_TEX[y % 6][(dx + w) % 12];
      if (dx > 0) col = col === 'c' ? 'b' : (col === 'd' ? 'c' : 'a');
      if (k === ch - 1) col = dx < 0 ? 'c' : (dx === 0 ? 'd' : 'b');
      rows[y][dx + w] = col;
    }
  }
  const cv = rowsToCanvas(rows.map(r => r.join('')));
  moundCache[key] = cv; return cv;
}
function drawScene() {
  emitList = [];
  const NEW = lightMode === 'new';
  A.drawImage(staticBg, 0, 0);
  if (NEW) NCX.drawImage(staticNrm, 0, 0);
  emitList.push([SPR.bg.em[0], 0, 0]);   // glowing tips of the 5 background crystal clusters
  const t = sim.t;
  // khe nứt trên trần: 'new' tô màu trời hiện tại (tự phát sáng), chế độ khác mã 5
  const [kx, ky] = CONFIG.sky.crack;
  blit(A, SPR.skycrack.f[0], kx, ky);
  if (NEW) { const sc = skyCSS(); for (const [i, j] of SKY_HOLES) emitList.push([sc, kx + i, ky + j]); drawFootShadows(); }
  // wall: khối điểm ảnh vơi dần; phiến và đá dịch trái theo shift để mặt phiến luôn ở x = CONFIG.wall.x
  const er = sim.erode, E = CONFIG.erode;
  if (er.force || (er.dirty && t - er.drawnT >= E.redrawMs)) redrawSlab();
  spr('rock', 0, CONFIG.wall.rockX - er.drawnShift, 0);
  const slideX = sim.slide > 0 ? Math.round(CONFIG.wallBreak.slideDist * sim.slide / CONFIG.wallBreak.slideMs) : 0;
  const sx0 = slabDrawX() + slideX;
  blit(A, slabC, sx0, 0);
  if (NEW) blit(NCX, slabNrm, sx0, 0);
  emitList.push([slabEm, sx0, 0]);
  const sh = CONFIG.fx.sheen, sk = t % sh.everyMs;
  if (sk < sh.ms) {   // sheen: a 6px diagonal band slides down the slab, one step brighter (chỉ trên ô còn lại)
    const yb = Math.round((143 + sh.h + 10) * sk / sh.ms) - sh.h;
    for (let i = 1; i < 19; i++) {
      const y0 = Math.max(0, yb - (i >> 1)), y1 = Math.min(143, yb - (i >> 1) + sh.h - 1);
      if (y1 >= y0) emitList.push([SLAB_BRIGHT, sx0 + i, y0, i, y0, 1, y1 - y0 + 1]);
    }
  }
  // mép vừa cắt: ô còn lại (trên canvas đang vẽ) mà ô ngay bên trái bị gỡ trong flashMs gần nhất -> mã e tự phát sáng
  for (const k of er.recent) {
    const c = k % SLAB_W;
    if (c + 1 < SLAB_W && !er.drawn[k] && er.drawn[k + 1] && t - er.at[k] < E.flashMs) emitList.push([PAL.e, sx0 + c + 1, (k - c) / SLAB_W]);
  }
  for (const p of er.dust) { if (p.glow) emitPx(p.c, p.x, p.y); else px(A, p.c, p.x, p.y); }   // bụi của ô bị gỡ (vẽ trước thợ: không che thợ)
  // furnace
  const F = CONFIG.furnace;
  spr('furnace', 0, F.x, F.y);
  spr('fire', Math.floor(t / 110) % 3, F.x + F.fireAt[0], F.y + F.fireAt[1]);
  const X = CONFIG.fx;
  for (const p of sim.fx.smoke) { const k = Math.min(2, Math.floor(p.age / X.smoke.growMs)), s = SPR['smoke' + k]; spr('smoke' + k, 0, Math.round(p.x) - (s.w >> 1), Math.round(p.y) - s.h + 1); }
  const gf = Math.floor(t / 150) % 4;
  spr('gear9', gf, F.x + F.gearA[0], F.y + F.gearA[1]);
  spr('gear9', (4 - gf) % 4, F.x + F.gearB[0], F.y + F.gearB[1]);   // same gear, frames reversed: turns the other way
  spr('turret', sim.recoil > 0 ? 1 : 0, CONFIG.turret.x, CONFIG.turret.y);
  // belt + items
  spr('belt', Math.floor(t / 100) % 2, CONFIG.belt.x, CONFIG.belt.y);
  for (const b of sim.beltItems) { const p = beltPos(b); spr(b.ruby ? 'ruby' : (b.n > 3 ? 'shard5' : 'shard4'), 0, p.x, p.y); }
  // pile
  const ps = pileShape(), m = mound(ps.w, ps.h);
  blit(A, m, CONFIG.pile.x - ps.w, CONFIG.footY - ps.h);
  emitList.push([moundEmit(ps.w, ps.h), CONFIG.pile.x - ps.w, CONFIG.footY - ps.h]);
  const n = Math.ceil(PILE_SLOTS.length * ps.f), vis = PILE_SLOTS.slice(0, n).sort((a, b) => b.y - a.y);
  for (const s of vis) {
    const sz = 3 + s.k; let y = CONFIG.footY - s.y - sz / 2; y = Math.min(y, CONFIG.footY - sz + 1);
    spr('shard' + sz, 0, CONFIG.pile.x + s.x - sz / 2, y);
  }
  for (let k = 0; k < Math.min(6, state.pile.rubies); k++) spr('ruby', 0, rubyX(k) - 2, rubyY(k) - 2);
  // catapult
  const C = CONFIG.catapult, kho = sim.khoVach + sim.khoRuby;
  // frames: 0 load, 1 tension (last 300 ms before a throw), 2 release (300 ms after), 3 empty (rest of the first half)
  let cf = 0;
  if (sim.catFired < C.firedMs) cf = 2;
  else if (C.period - sim.catT <= C.tensionMs && kho > 0) cf = 1;
  else if (sim.catT < C.period / 2 || kho === 0) cf = 3;
  spr('catapult', cf, C.x, CONFIG.footY - 15);
  for (const p of sim.proj) { const q = projPos(p); spr(p.ruby ? 'ruby' : 'shard5', 0, q.x - 2, q.y - 2); }
  for (const o of sim.ores.slice(0, CONFIG.ambience.oreDraw)) spr(o.ruby ? 'ore_ruby' : 'ore', 0, o.x - 1, o.y - 1);   // chỉ vẽ 14 mảnh sinh sớm nhất (mảng theo thứ tự sinh); còn lại vẫn mô phỏng   // small 2x2 chips: many fly at once late game
  // miners (far from the wall first): chỗ sau (biến thể B) rồi chỗ trước (biến thể A)
  const order = sim.miners.slice().sort((a, b) => a.x0 - b.x0 || a.i - b.i);
  for (const mm of order) { const p = minerPose(mm); spr(p.name, p.fr, p.cx, p.cy, false, p.varB); }
  // carriers: làn sau (chỉ số lẻ, chân y=142) rồi làn trước (chỉ số chẵn, chân y=143)
  const cs = sim.carriers.slice().sort((a, b) => (b.i % 2) - (a.i % 2) || a.i - b.i);
  for (const c of cs) {
    const p = carrierPose(c);
    if (p.tray >= 0) spr('tray', p.tray, p.x, p.trayY, p.flip);   // khay sau đầu: đầu lún vào khay ở khung qua
    spr(p.name, p.fr, p.x, p.y, p.flip, p.varB);
  }
  CONFIG.lanterns.forEach(([lx, ly], j) => {
    if (!NEW) { spr('lantern', 0, lx - LANTERN_LAMP[0], ly - LANTERN_LAMP[1]); return; }
    spr('lantern_post', 0, lx - LANTERN_LAMP[0], ly - LANTERN_LAMP[1]);
    spr('lantern_lamp', 0, lx - LANTERN_LAMP[0] + lanternSway(j), ly - LANTERN_LAMP[1]);   // chụp đèn đung đưa theo nguồn sáng
  });
  if (lightMode !== 'off') for (const p of sim.fx.dust) px(A, PAL['4'], Math.round(p.x), Math.round(p.y));
  if (NEW) {
    for (const p of sim.shaft) px(A, PAL['4'], Math.round(p.x), Math.round(p.y));   // bụi trong luồng sáng khe trời
    for (const f of fireflies()) if (f.i > 0) {   // đom đóm: một điểm mã r, sáng tắt mượt theo cường độ
      const c = hexRGB(PAL.r), a = Math.min(1, f.i / CONFIG.ambience.fireflies.i);
      emitList.push(['rgba(' + c.join(',') + ',' + a.toFixed(3) + ')', f.x, f.y]);
    }
  }
  // sự kiện nhỏ ngẫu nhiên (mọi chế độ, màu trong bảng)
  const AM = CONFIG.ambience;
  for (const d of sim.ev.drips) {
    if (d.hit < 0) emitPx(PAL.d, d.x, Math.round(d.y));
    else spr('star', 0, d.x - 1, Math.round(d.y) - 1);
  }
  for (const bt of sim.ev.bats) spr('bat', Math.floor(bt.age / AM.bat.frameMs) % 2, Math.round(bt.x), Math.round(bt.y0 + AM.bat.bob * Math.sin(TAU * bt.age / 1000 / AM.bat.bobT)), bt.dir < 0);
  for (const g of sim.ev.glints) if (g.age < 2 * AM.glint.frameMs) spr('glint7', Math.floor(g.age / AM.glint.frameMs), g.x - 3, g.y - 3);
  for (const p of sim.fx.embers) emitPx(p.age < X.ember.lifeMs / 2 ? PAL.H : PAL.G, p.x0 + [0, 1, 0, -1][(Math.floor(p.age / X.ember.wobbleMs) + p.ph) % 4], Math.round(p.y));
  for (const p of sim.fx.sparkles) { const k = Math.min(1, Math.floor(p.age / X.sparkle.frameMs)); spr('star', k, p.x - 1 - k, p.y - 1 - k); }
  // particles, bullets, flashes
  for (const p of sim.parts) {
    if (p.spark) emitPx(p.life > 200 ? PAL.I : (p.life > 100 ? PAL.H : PAL.G), p.x, p.y);
    else spr(p.spr, 0, p.x - 1, p.y - 2);
  }
  const trail = [PAL.I, PAL.I, PAL.H, PAL.H, PAL.G, PAL.F, PAL.n];
  for (const b of sim.bullets) for (let k = trail.length - 1; k >= 0; k--) emitPx(trail[k], b.x - b.ux * k, b.y - b.uy * k);
  for (const f of sim.flashes) {
    if (f.age >= f.life || (f.small && lightMode === 'new')) continue;   // 'new': nhát cuốc chỉ còn tia lửa
    if (f.muzzle) spr('muzzle', 0, f.x, f.y - 1);
    else spr('flash', 0, f.x - 2, f.y - 2);
  }
  for (const f of sim.floats) {
    const y = f.y - Math.round(CONFIG.furnace.floatRise * f.t / CONFIG.furnace.floatMs);
    textEmit(f.txt, f.x, y);
  }
}
// ---------------------------------------------------------------- character poses (chỉ chọn khung vẽ, không đổi mô phỏng)
function minerPose(m) {
  const M = CONFIG.miner, A = CONFIG.anim.miner, B = CONFIG.wallBreak;
  let name = 'miner_ready', fr = Math.floor(sim.t / A.readyMs) % 2, back = m.back;
  if (m.rest > 0) {
    const e = B.minerRestMs - m.rest;
    if (e < A.staggerMs[0]) { name = 'miner_stagger'; fr = 0; back = Math.min(m.back, (m.back0 || 0) + Math.floor(e / A.backStepMs)); }
    else if (e < A.staggerMs[0] + A.staggerMs[1]) { name = 'miner_stagger'; fr = 1; }
  } else if (m.t >= 0) {
    // khung 2 (vệt) kết thúc đúng mốc w; khung 3 (chạm) dài s; nảy 40% r; thu 60% r; còn lại là đứng thủ
    const T = minerTimes(), smear = Math.max(DT, A.smearMs * T.w / M.windup), t = m.t;
    if (t < T.w - smear) { name = 'miner_swing'; fr = 0; }
    else if (t < T.w) { name = 'miner_swing'; fr = 1; }
    else if (t < T.w + T.s) { name = 'miner_swing'; fr = 2; }
    else if (t < T.w + T.s + T.r * A.reboundPart) { name = 'miner_swing'; fr = 3; }
    else if (t < T.w + T.s + T.r) { name = 'miner_swing'; fr = 4; }
  }
  const front = m.x0 === M.frontX, x = m.x0 - back;
  return { name, fr, x, cx: x - A.boxDx, cy: m.feet - A.boxRows + 1, feet: m.feet, varB: !front, front };
}
function carrierPose(c) {
  const A = CONFIG.anim.carrier, C = CONFIG.carrier;
  const feet = A.lanes[c.i % 2], x = Math.round(c.x), y = feet - SPR.carrier_walk.h + 1, varB = false; // all carriers wear blue: the grey variant read as dull armour
  let name = 'carrier_walk', fr = 0, flip = false, tray = -1, trayY = 0;
  if (c.st === 'start' || c.st === 'wait') {
    name = 'carrier_idle';
    fr = (sim.t + A.blinkStagger * c.i) % A.blinkEvery < A.blinkMs ? 2 : Math.floor(sim.t / A.idleMs) % 2;
  } else if (c.st === 'load') {
    name = 'carrier_lift'; fr = Math.min(2, Math.max(0, Math.floor((C.loadMs - c.t) / A.liftMs)));
  } else {
    flip = c.st === 'toBelt';
    const turned = (c.st === 'toBelt' && c.prev === 'load') || (c.st === 'toPile' && c.prev === 'toBelt');
    if (turned && c.stT < A.turnMs) name = 'carrier_turn';
    else if (c.st === 'toPile' && c.prev === 'toBelt' && c.stT < A.turnMs + 2 * A.lowerMs) { name = 'carrier_lower'; fr = Math.floor((c.stT - A.turnMs) / A.lowerMs); }
    else { name = c.load ? 'carrier_carry' : 'carrier_walk'; fr = Math.floor(c.ph / A.walkMs) % 4; }
    if (c.load) {
      tray = c.load.ruby ? 2 : (c.load.n > 3 ? 1 : 0);
      // khay trễ thân 1 khung: độ cao lấy theo đỉnh mũ của khung đi liền trước
      trayY = name === 'carrier_carry' ? y + SPR.carrier_walk.top[(fr + 3) % 4] - SPR.tray.h + A.trayLagDy : y + SPR[name].top[fr] - SPR.tray.h;
    }
  }
  return { name, fr, x, y, feet, flip, varB, tray, trayY };
}
const LANTERN_LAMP = [6, 6];   // lamp centre inside the lantern sprite
const moundEmitCache = {};
function moundEmit(w, h) {
  const key = w + 'x' + h; if (moundEmitCache[key]) return moundEmitCache[key];
  const src = mound(w, h), c = makeCanvas(src.width, src.height), x = c.getContext('2d');
  x.drawImage(src, 0, 0);
  const id = x.getImageData(0, 0, c.width, c.height), d = hexRGB(PAL.d);
  for (let k = 0; k < id.data.length; k += 4) if (!(id.data[k] === d[0] && id.data[k + 1] === d[1] && id.data[k + 2] === d[2])) id.data[k + 3] = 0;
  x.putImageData(id, 0, 0); moundEmitCache[key] = c; return c;
}

// ---------------------------------------------------------------- text + UI
function glyph(ch) { const i = GLYPHS.indexOf(ch); return i < 0 ? null : SPR.digits.f[i]; }
function text(ctx, s, x, y) { for (let i = 0; i < s.length; i++) blit(ctx, glyph(s[i]), x + i * 4, y); }
function textEmit(s, x, y) { for (let i = 0; i < s.length; i++) emitList.push([glyph(s[i]), x + i * 4, y]); }
function textW(s) { return s.length * 4 - 1; }
function fmt(n) { n = Math.floor(n); if (n < 1000) return String(n); return (Math.floor(n / 100) / 10).toFixed(1) + 'K'; }
function frame(ctx, x0, y0, x1, y1) {
  ctx.fillStyle = CONFIG.ui.bg; ctx.fillRect(x0, y0, x1 - x0 + 1, y1 - y0 + 1);
  ctx.fillStyle = CONFIG.ui.line; ctx.fillRect(x0, y0, x1 - x0 + 1, 1); ctx.fillRect(x0, y1, x1 - x0 + 1, 1);
  ctx.fillRect(x0, y0, 1, y1 - y0 + 1); ctx.fillRect(x1, y0, 1, y1 - y0 + 1);
  // 1px chamfer: the four corner pixels go back to the backdrop, the border turns the corner diagonally
  ctx.fillStyle = PAL.o; for (const [x, y] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) ctx.fillRect(x, y, 1, 1);
  // one lit line just inside the top and left edges
  ctx.fillStyle = PAL['2']; ctx.fillRect(x0 + 1, y0 + 1, x1 - x0 - 1, 1); ctx.fillRect(x0 + 1, y0 + 2, 1, y1 - y0 - 2);
}
function cellBox(id) { const u = U[id]; return { x: u.x - 6, y: u.y - 6, w: 13, h: 13 }; }
// price under a cell, centred on the cell's centre x (ruby cost: 2x2 dot + 1px gap before the digits)
function costBox(id) {
  const p = fmt(cost(id)), ruby = U[id].cur === 'r', w = textW(p) + (ruby ? 3 : 0);
  return { p, x: U[id].x - Math.floor(w / 2), y: cellBox(id).y + 14, w, h: 5 };
}
// resource rows: 7x7 icon at x=310, digits (5 tall) at x=322 with the same vertical centre
function resRows() {
  return [['ui_crystal', fmt(state.crystals)], ['ui_ruby', fmt(state.rubies)], ['ui_wall', fmt(state.depth)]].map(([ic, v], i) => {
    const iy = 175 + i * 14, ih = SPR[ic].h;
    return { ic, v, ix: 310, iy, tx: 322, ty: iy + Math.round((ih - 5) / 2) };
  });
}
function drawLinks(ctx) {
  ctx.fillStyle = CONFIG.ui.line;
  for (const id of IDS) {
    const r = U[id].req; if (!r) continue;
    const a = cellBox(r), b = cellBox(id);
    if (a.y === b.y) ctx.fillRect(a.x + 13, a.y + 6, b.x - a.x - 13, 1);
    else { // A -> C: right edge of A to x=36, down to the lower row, right to C
      const mx = 36; ctx.fillRect(a.x + 13, a.y + 6, mx - a.x - 12, 1);
      ctx.fillRect(mx, a.y + 6, 1, b.y - a.y + 1); ctx.fillRect(mx, b.y + 6, b.x - mx, 1);
    }
  }
}
function drawUI(ctx) {
  const ui = CONFIG.ui, t = sim.t;
  ctx.fillStyle = PAL.o; ctx.fillRect(0, SH, W, H - SH);
  frame(ctx, 4, 170, 299, 213);
  drawLinks(ctx);
  for (const id of IDS) {
    const b = cellBox(id), open = unlocked(id), max = lv(id) >= CONFIG.maxLevel;
    let border = ui.line;
    if (!open) border = ui.locked;
    else if (max) border = ui.max;
    else if (canBuy(id)) border = ui.ready[Math.floor(t / ui.readyMs) % 2];
    ctx.fillStyle = border; ctx.fillRect(b.x, b.y, 13, 13);
    ctx.fillStyle = sim.buyFlash[id] > 0 ? ui.buyFlash : ui.cellBg; ctx.fillRect(b.x + 1, b.y + 1, 11, 11);
    const s = SPR['ic_' + id];
    blit(ctx, open ? s.f[0] : s.lock, b.x + 2, b.y + 2);
    for (let k = 0; k < CONFIG.maxLevel; k++) { ctx.fillStyle = k < lv(id) ? ui.pipOn : ui.pipOff; ctx.fillRect(b.x + 11, b.y + 2 + k * 2, 1, 1); }
    if (!max) {
      const c = costBox(id); let x = c.x;
      if (U[id].cur === 'r') { ctx.fillStyle = ui.ruby; ctx.fillRect(x, c.y + 2, 2, 2); x += 3; }
      text(ctx, c.p, x, c.y);
    }
  }
  frame(ctx, 304, 170, 379, 213);
  for (const r of resRows()) { blit(ctx, SPR[r.ic].f[0], r.ix, r.iy); text(ctx, r.v, r.tx, r.ty); }
}

// ---------------------------------------------------------------- compose
let sheetOn = false;
function shakeOffset() {
  if (sim.shake <= 0) return [0, 0];
  const s = CONFIG.wallBreak.shake, k = Math.floor(sim.t / 33) % 4;
  return [[s, 0], [-s, s], [0, -s], [-s, 0]][k];
}
function render() {
  drawScene();
  const [sx, sy] = shakeOffset();
  L.globalCompositeOperation = 'source-over';
  L.fillStyle = PAL.o; L.fillRect(0, 0, W, H);
  if (lightMode === 'new') {
    EC.clearRect(0, 0, W, SH); drawEmits(EC, 0, 0);
    lightNew(collectLights());
    L.drawImage(litC, sx, sy);
    drawUI(L); present(); return;
  }
  L.drawImage(albedo, sx, sy);
  if (lightMode === 'old') {
    GC.globalCompositeOperation = 'source-over';
    GC.fillStyle = '#000'; GC.fillRect(0, 0, W, SH);
    GC.globalCompositeOperation = 'lighter';
    // calm pass: only the few big sources glow in the air; small ones just light surfaces
    const BIG = { fire: 1, wall: 1, lantern: 1, pile: 1 }, all = collectLights();
    for (const [x, y, r, c, k] of all) if (BIG[k]) { const s = lightSprite(r, c); GC.drawImage(s, Math.round(x) - s.off, Math.round(y) - s.off); }
    LC.globalCompositeOperation = 'source-over';
    LC.fillStyle = CONFIG.light.ambient; LC.fillRect(0, 0, W, SH);
    LC.globalCompositeOperation = 'lighter';
    LC.drawImage(glowC, 0, 0);
    for (const [x, y, r, c, k] of all) if (!BIG[k]) { const s = lightSprite(r, c); LC.drawImage(s, Math.round(x) - s.off, Math.round(y) - s.off); }
    L.globalCompositeOperation = 'multiply';
    L.drawImage(lightC, sx, sy);
    // haze: the same banded light added faintly, so light reads in the dark air too
    L.globalCompositeOperation = 'lighter';
    L.globalAlpha = CONFIG.light.haze;
    L.drawImage(glowC, sx, sy);
    L.globalAlpha = 1;
    L.globalCompositeOperation = 'source-over';
  }
  drawEmits(L, sx, sy);
  drawUI(L);
  present();
}

// ---------------------------------------------------------------- display
const view = document.getElementById('view'), V = view.getContext('2d');
const sheetView = document.getElementById('sheet');
let scale = 1;
function layout() {
  const ctrl = document.getElementById('ctrl').offsetHeight + 24;
  scale = Math.max(1, Math.floor(Math.min(innerWidth / W, (innerHeight - ctrl) / H)));
  view.width = W * scale; view.height = H * scale;
  if (innerWidth < W) { view.style.width = '100%'; view.style.height = 'auto'; } else { view.style.width = view.width + 'px'; view.style.height = view.height + 'px'; }
  present();
}
function present() {
  V.imageSmoothingEnabled = false;
  V.drawImage(logicCanvas, 0, 0, W, H, 0, 0, view.width, view.height);
}
// ---------------------------------------------------------------- sprite sheet page
// hàng trên: 9 hoạt cảnh nhân vật phát theo đồng hồ thật (×sheet.z), cạnh mỗi cái là dải khung tĩnh (×sheet.zStrip)
function seqAt(seq, t) {   // seq: [[ms, draws], ...] lặp vòng; trả draws của khung đang phát
  const total = seq.reduce((a, s) => a + s[0], 0); let u = t % total;
  for (const [ms, d] of seq) { if (u < ms) return d; u -= ms; }
  return seq[seq.length - 1][1];
}
function sheetItems() {
  const C = CONFIG.anim.carrier, M = CONFIG.anim.miner, MC = CONFIG.miner;
  const b = (n, f, o) => Object.assign({ n, f, x: 1, y: 4 }, o || {});           // thân thợ khuân 7x10 tại (1,4) trong ô 12x14 (4 hàng trên cho khay)
  const tr = (k, f, x, y) => ({ n: 'tray', f, x, y });
  const trayOn = (name, k) => tr(0, 1, 1, 4 + (name === 'carrier_carry' ? SPR.carrier_walk.top[(k + 3) % 4] + C.trayLagDy : SPR[name].top[k]) - SPR.tray.h);
  const trayUp = tr(0, 1, 1, 4 + SPR.carrier_walk.top[1] + C.trayLagDy - SPR.tray.h);   // khay trên tay giơ: như khung bê chạm đất
  const walk4 = (name, flip, ms, withTray) => [0, 1, 2, 3].map(k => [ms, (withTray ? [Object.assign(trayOn(name, k), { flip })] : []).concat([b(name, k, { flip })])]);
  const mb = (n, f, dx) => ({ n, f, x: 6 - (dx || 0), y: 0 });                      // thợ đào: canvas 14x14 tại (6,0) trong ô 20x14 (lùi tối đa 6)
  const sm = Math.max(DT, M.smearMs), w = MC.windup, s = MC.strike, r = MC.recover, rest = MC.cycle - w - s - r;
  const ready = t => [mb('miner_ready', Math.floor(t / M.readyMs) % 2)];
  return [
    { strip: 'carrier_idle', w: 12, h: 14, at: t => [b('carrier_idle', t % C.blinkEvery < C.blinkMs ? 2 : Math.floor(t / C.idleMs) % 2)] },
    { strip: 'carrier_walk', w: 12, h: 14, at: t => seqAt(walk4('carrier_walk', false, C.walkMs), t) },
    { strip: 'carrier_carry', w: 12, h: 14, tray: true, at: t => seqAt(walk4('carrier_carry', false, C.walkMs, true), t) },
    { strip: 'carrier_lift', w: 12, h: 14, at: t => seqAt([[C.liftMs, [b('carrier_lift', 0), tr(0, 1, 5, 10)]], [C.liftMs, [b('carrier_lift', 1), tr(0, 1, 5, 7)]],
        [C.liftMs, [trayUp, b('carrier_lift', 2)]], [400, [trayUp, b('carrier_lift', 2)]]], t) },
    { strip: 'carrier_lower', w: 12, h: 14, at: t => seqAt([[C.lowerMs, [b('carrier_lower', 0)]], [C.lowerMs, [b('carrier_lower', 1)]]].concat(
        [2, 3, 0, 1].map(k => [C.walkMs, [b('carrier_walk', k)]])), t) },
    { strip: 'carrier_turn', w: 12, h: 14, at: t => seqAt(walk4('carrier_walk', false, C.walkMs).concat([[C.turnMs, [b('carrier_turn', 0, { flip: true })]]],
        walk4('carrier_walk', true, C.walkMs), [[C.turnMs, [b('carrier_turn', 0)]]]), t) },
    { strip: 'miner_ready', w: 20, h: 14, at: ready },
    { strip: 'miner_swing', w: 20, h: 14, at: t => { const u = t % MC.cycle;
        return u < w + s + r ? seqAt([[w - sm, [mb('miner_swing', 0)]], [sm, [mb('miner_swing', 1)]], [s, [mb('miner_swing', 2)]],
          [r * M.reboundPart, [mb('miner_swing', 3)]], [r * (1 - M.reboundPart), [mb('miner_swing', 4)]]], u) : ready(t); } },
    { strip: 'miner_stagger', w: 20, h: 14, at: t => { const B = CONFIG.wallBreak, e = t % (B.minerRestMs + 6 * M.backStepMs), back = Math.min(6, Math.floor(e / M.backStepMs));
        if (e < M.staggerMs[0]) return [mb('miner_stagger', 0, back)];
        if (e < M.staggerMs[0] + M.staggerMs[1]) return [mb('miner_stagger', 1, 6)];
        if (e < B.minerRestMs) return [mb('miner_ready', Math.floor(t / M.readyMs) % 2, 6)];
        return [mb('miner_ready', 0, 6 - Math.floor((e - B.minerRestMs) / M.backStepMs))]; } }
  ];
}
let sheetLayout = null, sheetLoop = 0, sheetT0 = 0;
function drawFrameZ(g, n, f, x, y, z, flip) {
  const s = SPR[n], img = (flip ? s.fl : s.f)[f % s.f.length];
  g.drawImage(img, 0, 0, s.w, s.h, x, y, s.w * z, s.h * z);
}
function buildSheet() {
  const Z = 6, maxW = 1140, SA = CONFIG.anim.sheet, items = [];
  // phần động: ô hoạt cảnh + dải khung tĩnh, xếp tràn dòng
  const anims = sheetItems(); let x = SA.pad, y = SA.pad, rowH = 0;
  for (const it of anims) {
    const s = SPR[it.strip], n = s.f.length, fw = s.w * SA.zStrip, fh = s.h * SA.zStrip;
    const stripW = n * (fw + 4), wAll = it.w * SA.z + 12 + stripW, hAll = Math.max(it.h * SA.z, fh + (it.tray ? SPR.tray.h * SA.zStrip : 0));
    if (x + wAll > maxW) { x = SA.pad; y += rowH + SA.pad * 2; rowH = 0; }
    it.box = [x, y, it.w * SA.z, it.h * SA.z]; it.sx = x + it.w * SA.z + 12; it.sy = y; it.fw = fw; it.fh = fh;
    x += wAll + SA.pad * 3; rowH = Math.max(rowH, hAll);
  }
  y += rowH + SA.pad * 3;
  const animH = y;
  for (const n in SPR) if (n !== 'bg') SPR[n].f.forEach(f => items.push(f));
  x = 8; rowH = 0; const pos = [];
  for (const f of items) {
    const w = f.width * Z, h = f.height * Z;
    if (x + w > maxW) { x = 8; y += rowH + 8; rowH = 0; }
    pos.push([f, x, y]); x += w + 8; rowH = Math.max(rowH, h);
  }
  y += rowH + 16;
  const cols = Object.keys(PAL), sw = 30;
  const c = sheetView; c.width = maxW + 8; c.height = y + Math.ceil(cols.length / 18) * (sw + 6) + 8;
  const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  g.fillStyle = PAL['2']; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = PAL['3']; g.fillRect(0, animH - SA.pad * 2, c.width, 1);
  for (const it of anims) {   // dải khung tĩnh
    const s = SPR[it.strip], ty = it.tray ? SPR.tray.h * SA.zStrip : 0;
    for (let k = 0; k < s.f.length; k++) {
      const fx = it.sx + k * (it.fw + 4);
      g.fillStyle = PAL['1']; g.fillRect(fx, it.sy, it.fw, it.fh + ty);
      if (it.tray) drawFrameZ(g, 'tray', 1, fx, it.sy + (SPR.carrier_walk.top[(k + 3) % 4] + CONFIG.anim.carrier.trayLagDy) * SA.zStrip, SA.zStrip);
      drawFrameZ(g, it.strip, k, fx, it.sy + ty, SA.zStrip);
    }
  }
  for (const [f, fx, fy] of pos) { g.fillStyle = PAL['1']; g.fillRect(fx, fy, f.width * Z, f.height * Z); g.drawImage(f, 0, 0, f.width, f.height, fx, fy, f.width * Z, f.height * Z); }
  cols.forEach((k, i) => { g.fillStyle = PAL[k]; g.fillRect(8 + (i % 18) * (sw + 6), y + Math.floor(i / 18) * (sw + 6), sw, sw); });
  sheetLayout = anims;
}
function drawSheetAnims(now) {
  const g = sheetView.getContext('2d'), z = CONFIG.anim.sheet.z, t = Math.max(0, now - sheetT0);   // dấu thời gian rAF có thể sớm hơn sheetT0
  g.imageSmoothingEnabled = false;
  for (const it of sheetLayout) {
    const [x, y, w, h] = it.box;
    g.fillStyle = PAL['1']; g.fillRect(x, y, w, h);
    for (const d of it.at(t)) drawFrameZ(g, d.n, d.f, x + d.x * z, y + d.y * z, z, d.flip);
  }
}
function sheetFrame(now) {
  if (!sheetOn) { sheetLoop = 0; return; }
  drawSheetAnims(now); sheetLoop = requestAnimationFrame(sheetFrame);
}
const MODE_LABEL = { new: 'mới', old: 'cũ', off: 'tắt' };
function setLightMode(m) {
  if (!MODE_LABEL[m]) return false;
  lightMode = m; document.getElementById('bLight').textContent = 'Ánh sáng: ' + MODE_LABEL[m]; render(); return true;
}
function setLights(b) { setLightMode(b ? 'new' : 'off'); }
function showSheet(b) {
  sheetOn = !!b; if (sheetOn && !sheetView.width) buildSheet();
  sheetView.style.display = sheetOn ? 'block' : 'none'; view.style.display = sheetOn ? 'none' : 'block';
  document.getElementById('bSheet').textContent = sheetOn ? 'Quay lại cảnh' : 'Xem bảng sprite';
  // vòng requestAnimationFrame riêng theo đồng hồ thật, chạy cả khi ?paused=1; đóng trang thì dừng
  if (sheetOn && !sheetLoop) { sheetT0 = performance.now(); drawSheetAnims(sheetT0); sheetLoop = requestAnimationFrame(sheetFrame); }
  if (!sheetOn && sheetLoop) { cancelAnimationFrame(sheetLoop); sheetLoop = 0; }
}
function step(ms) {
  if (typeof ms !== 'number' || !(ms > 0)) { render(); return; }
  const n = Math.round(ms / DT); for (let i = 0; i < n; i++) tick();
  if (sim.erode.dirty) sim.erode.force = true;   // khung vẽ cuối của step luôn thấy khối mới nhất
  render();
}
function give(c, r) {
  if (typeof c === 'number' && isFinite(c) && c >= 0) state.crystals += c;
  if (typeof r === 'number' && isFinite(r) && r >= 0) state.rubies += r;
  render();
}
function spritePNG(name) {
  if (name === 'furnace') {
    const c = makeCanvas(54, 48), g = c.getContext('2d');
    g.drawImage(SPR.furnace.f[0], 0, 0); g.drawImage(SPR.fire.f[0], 25, 30); g.drawImage(SPR.gear9.f[0], ...CONFIG.furnace.gearA); g.drawImage(SPR.gear9.f[0], ...CONFIG.furnace.gearB);
    return c.toDataURL('image/png');
  }
  if (name === 'background') return SPR.bg.f[0].toDataURL('image/png');
  const map = { carrier: 'carrier_idle', miner: 'miner_ready' }; const s = SPR[map[name] || name];
  return s ? s.f[0].toDataURL('image/png') : null;
}

view.addEventListener('pointerdown', e => {
  const r = view.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
  for (const id of IDS) { const b = cellBox(id); if (x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) { buy(id); render(); } }
});
document.getElementById('bLight').onclick = () => setLightMode({ new: 'old', old: 'off', off: 'new' }[lightMode]);
document.getElementById('bSheet').onclick = () => showSheet(!sheetOn);
addEventListener('resize', layout);

reset(); buildStatic();
function uiLayout() {
  const nodes = IDS.map(id => {
    const b = cellBox(id), max = lv(id) >= CONFIG.maxLevel; let cost = null;
    if (!max) { const c = costBox(id); cost = [c.x, c.y, c.w, c.h]; }
    return { id, box: [b.x, b.y, b.w, b.h], icon: [b.x + 2, b.y + 2, SPR['ic_' + id].w, SPR['ic_' + id].h], cost };
  });
  const res = resRows().map(r => ({ icon: [r.ix, r.iy, SPR[r.ic].w, SPR[r.ic].h], text: [r.tx, r.ty, textW(r.v), 5] }));
  return { nodes, res };
}
window.__demo = { get state() { return state; }, step, setLights, showSheet, give, buy: id => { const ok = buy(id); render(); return ok; }, spritePNG, logicCanvas,
  actors: () => ({ miners: sim.miners.map(m => { const p = minerPose(m); return { x: p.x, feetY: m.feet, variant: p.varB ? 'B' : 'A', slot: p.front ? 'front' : 'back', tier: CONFIG.miner.tiers.indexOf(m.feet) }; }),
    carriers: sim.carriers.map(c => { const p = carrierPose(c); return { x: p.x, feetY: p.feet, variant: p.varB ? 'B' : 'A', sprite: p.name }; }) }),
  spriteRows,
  sheetAnimRect: () => { if (!sheetLayout) return null; let y1 = 0; for (const it of sheetLayout) y1 = Math.max(y1, it.box[1] + it.box[3]); return [0, 0, sheetView.width, y1]; },
  lights: () => collectLights().map(([x, y, r, c, kind, i, base]) => Object.assign({ x: Math.round(x), y: Math.round(y), r, c, kind, i }, base !== undefined ? { base } : {})),
  setLightMode, get lightMode() { return lightMode; },
  setSky: s => { if (typeof s !== 'number' || !isFinite(s)) return false; skyOff = s - sim.t / 1000; render(); return true; },
  fireEvent: name => fireEvent(name),
  lightProbe: (x, y) => { const k = Math.round(y) * W + Math.round(x); return [Lr[k], Lg[k], Lb[k]]; },
  normalProbe: (x, y) => { const k = Math.round(y) * W + Math.round(x); return NF[k] ? [NX[k], NY[k]] : [0, 0]; },
  uiLayout,
  wall: () => { const er = sim.erode; return { total: SLAB_N, remaining: er.remaining, removed: er.removed, cMin: er.cMin, shift: er.shift, target: erodeTarget(), slabDrawX: slabDrawX(), detached: er.detached || 0, dust: er.dust.length,
    edges: er.recent.filter(k => k % SLAB_W + 1 < SLAB_W && !er.drawn[k] && er.drawn[k + 1] && sim.t - er.at[k] < CONFIG.erode.flashMs).length }; },
  wallMask: () => { const a = sim.erode.alive, out = []; for (let y = 0; y < SLAB_H; y++) { let r = ''; for (let c = 0; c < SLAB_W; c++) r += a[y * SLAB_W + c] ? '#' : '.'; out.push(r); } return out; } };
const pre = parseFloat(new URLSearchParams(location.search).get('t'));
if (pre > 0) step(pre * 1000); else render();
layout();
const paused = new URLSearchParams(location.search).get('paused') === '1';
let last = null, acc = 0;
function loop(now) {
  if (last !== null) { acc += Math.min(250, now - last); let n = 0; while (acc >= DT && n < 15) { tick(); acc -= DT; n++; } }
  last = now; if (!sheetOn) render();
  requestAnimationFrame(loop);
}
if (!paused) requestAnimationFrame(loop);
