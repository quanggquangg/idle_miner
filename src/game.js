const CONFIG = {
  W: 384, H: 216, sceneH: 168, groundY: 144, footY: 143,
  seed: 20261207,
  start: { crystals: 60, rubies: 0, depth: 1, miners: 1, carriers: 1, pile: 120 },
  // goi-viec-vat-ly: 1 ô của phiến = 1 viên đá = 1 pha lê. máuMỗiÔ = hpGrow^(độ sâu − 1); máuTốiĐa = N × máuMỗiÔ
  // gói việc nhà thợ mục 2 (codex/BALANCE_V4.md): máu mỗi ô theo độ sâu d = 1…5 lấy từ hp; d > 5: hp[4] × hpGrow^(d − 5).
  // valueMul: giá trị viên đá nhân valueMul^(d − 1) theo độ sâu lúc viên vào lò
  wall: { hp: [0.375, 7.85835, 14.07365, 17.05956, 18.75644], hpGrow: 1.35, valueMul: 2.25, x: 316, rockX: 336, rubyCells: 2 },
  // khối có trọng lực: rowSearch = ±hàng tìm điểm bổ khi hàng bổ hết ô; maxDist = bán kính ứng viên quanh điểm bổ;
  // nrmMs: giãn cách sinh lại ảnh pháp tuyến phiến; lightMin: đèn vách khi phiến hết
  // reach: điểm bổ lấy cột nhỏ nhất có ô trong các hàng hy..hy+reach (từ độ cao bổ xuống tới chân thợ, = miner.hitUp), hàng gần hy nhất;
  // reach 0 = đúng chữ gói việc (chỉ hàng hy) nhưng khi đó chân phiến 6 hàng dưới nhát bổ thấp nhất không bao giờ bị gỡ, cMin = shift = 0 cả lớp
  // và đầu cuốc hụt mặt phiến 6–19 điểm (đo ở báo cáo)
  erode: { reach: 6, rowSearch: 3, maxDist: 4, nrmMs: 100, lightMin: 0.4 },
  // viên đá rơi từ vách: vận tốc đầu (điểm/giây, ngang sang trái, dọc lên), trọng lực; rollSpeed: lăn trên chân phiến/mặt đất tới bãi
  stone: { vx: [5, 25], vy: [10, 30], g: 300, rollSpeed: 40 },
  heap: { x0: 294, cols: 22, maxH: 14, cap: 280, resume: 260 },
  // thợ xúc: frames = cúi xúc, nâng, hất, thu (ms); scoopAt = điểm lưỡi xẻng chạm bãi; rubyPick: ruby được ưu tiên nếu trong ngần ấy hạt gần nhất
  loader: { x: 286, scoop: 8, cycleMs: 500, frames: [150, 100, 100, 150], flightMs: 250, arc: 5, scoopAt: [295, 142], rubyPick: 12,
    blade: { lift: [10, 9], throw: [0, -1] } },   // chỗ đặt đá trên lưỡi xẻng (hàng 4 viên, toạ độ trong canvas 14x14)
  miner: { cycle: 640, dmg: 2, windup: 180, strike: 60, recover: 160, phaseK: 0.37, tiers: [143, 119, 95, 71], frontX: 306, backX: 298, hitX: 316, hitUp: 6, sparks: 2 },
  scaffold: { x: 288, y: 64 },
  lanterns: [[133, 124], [245, 124]],
  // máy bắn đá: máy trạng thái load -> draw -> fire -> reset; spoon = [x cột trái lòng thìa, y hàng đáy lòng thìa] trong sprite theo khung (đo từ sprite)
  catapult: { x: 264, spoonCap: 30, drawMs: 300, fireMs: 300, resetMs: 400, flight: 900, arc: 34, splash: 3, emptyWaitMs: 600,
    rows: [6, 6, 6, 5, 4, 3], rowW: 6, spoon: { load: [15, 5], draw: [15, 6], fire: [6, 0], reset: [15, 5] } },
  carrier: { speed: 26, loadMs: 300, cap: 5, stagger: 1200, dropX: 100 },
  belt: { speed: 20, x: 60, y: 128 },
  furnace: { x: 6, y: 96, gearA: [2, 30], gearB: [10, 32], fireAt: [25, 30], chimney: [12, 96], flashMs: 150, flashR: 10, floatRise: 12 },
  // gói việc lò (goi-viec-lo.md): khoảnh khắc trả thưởng. Thời gian sống của số bay lấy từ Payoff.PAYOFF_CONFIG.lifeMs.
  // partDy: độ dời bánh răng + lửa ở khung lún / bật. Gói việc ghi [2, -1], nhưng sprite furnace_squash chỉ nén phần vòm và ống khói,
  // hộp bánh răng (cột 0–19, hàng 28–40) và cửa lửa (hàng 25–40) đứng yên ở cả hai khung; dời theo [2, -1] làm bánh răng B đè
  // lên đế lò (hàng F.y+41, 42; trái B3) và lửa lún vào ghi lò. Đặt [2, -1] để làm đúng chữ gói việc.
  payoff: { beltGap: 4, squashGapMs: 300, squashMs: 60, stretchMs: 60, flashFrames: 3, flashFrameMs: 50, puffFrameMs: 90, puffMax: 2, floatStack: 7,
    bumpShowMs: 100, flyMs: 500, flyArc: 18, flyMax: 4, floatShiftMs: 120, burstFrameMs: 70, rubyFlashR: 14, rubyFlashMs: 200, rubyFlashI: 0.5,
    partDy: [0, 0], flyFrameMs: 80, flyTo: [313, 178], floatAt: [61, 116], burstAt: [56, 122] },   // floatAt dời khỏi máng nạp của lò (8.2): đường bay y 104–120, x ≥ 61 không chạm lò và băng chuyền
  // hoạt cảnh nhân vật (gói việc nhân vật): mọi thời lượng khung và độ lệch vẽ; không ảnh hưởng mô phỏng
  anim: {
    carrier: { idleMs: 500, blinkEvery: 3200, blinkMs: 120, blinkStagger: 700, walkMs: 120, walkScale: true,
      liftMs: 100, lowerMs: 100, turnMs: 80, lanes: [143, 142], lightDx: 3, lightUp: 5, carryDx: 3, carryUp: 11,
      trayLagDy: 1 },   // khay trễ 1 khung: ở khung chạm đáy khay ngay trên đỉnh mũ, ở khung qua khay lún 1 hàng sau đầu (vẽ khay trước thân)
    miner: { readyMs: 320, smearMs: 40, reboundPart: 0.4, staggerMs: [240, 200], backStepMs: 40, boxDx: 3, boxRows: 14, bodyW: 7 },   // canvas 14x14: mép trái thân ở cột 3, chân ở hàng 13 (gói việc nhân vật 2)
    sheet: { z: 8, zStrip: 4, pad: 8 }
  },
  wallBreak: { freezeMs: 80, shake: 2, shakeMs: 300, debris: 30, slideMs: 500, slideDist: 20, minerBack: 6, minerRestMs: 600 },
  pile: { x0: 140, cols: 100, maxH: 60, cap: 2000, dropX: 190, dropSpread: 10, emptyPickX: 186, rubyPick: 20, rubyFloatSteps: 10, nrmMs: 100, stick: 18, shardPer: 9 },
  light: { ambient: '#464c7c', haze: 0.24, levels: [1.0, 0.6, 0.3, 0.12], bands: [0.25, 0.5, 0.75, 1.0], ditherPx: 2 },
  // đợt 3: ánh sáng mượt từng điểm ảnh (chế độ 'new'); số khởi đầu theo goi-viec-3.md, chỉnh ±30% khi soát ảnh
  light2: { night: { ambR: 0.20, ambG: 0.15, ambB: 0.04, lantern: 0.45, firefly: 1.0 }, sign: { x: 115, y: 105, r: 9, i: 0.55 }, selfK: 0.55,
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
      impact: { c: '#ffe0a0', r: 18, i: 0.4, ms: 160 },
      firefly: { c: '#ffd890', r: 5, i: 0.5 }
    },
    shadow: { ground: '1', plank: 'o', y: 144 }
  },
  // khe trời trên trần + vòng ngày đêm 240 s theo giờ mô phỏng
  sky: { period: 240, crack: [196, 11], top: [196, 204, 14], bot: [176, 200, 143], edge: 4, lightK: 0.5, hazeK: 0.13,
    keys: [[0, '#ffb4a0', 0.6], [22, '#fff2d8', 1.0], [154, '#fff2d8', 1.0], [178, '#ff9860', 0.7], [197, '#8fa8ff', 1.0], [235, '#8fa8ff', 1.0]],
    dust: { n: 10, fall: 3, seed: 77 } },
  // gói việc nhà thợ mục 4–5: nhà thợ (cổng hang cạnh lò). doorX: tâm cửa; walk/climb: điểm mỗi giây; mọi thời lượng là ms
  home: { doorX: 114, walk: 26, climb: 20, walkFrameMs: 120, yawnMs: 600, exitMs: 150, exitGapMs: 700, gate: [102, 110], sign: [109, 101], bell: [120, 101],
    doorNear: 6, halfMs: 120, lightsOutMs: 6000, zEveryMs: 2400, zLifeMs: 1800, zRise: 10, zAt: [103, 101], zDx: -3, bellMs: 900, bellFrameMs: 150,
    mushrooms: [137, 252, 258], mushroomMs: 1600, mushroomLag: 800, cat: [44, 139], catMs: 1200 },
  // mèo: thuần hình ảnh (dùng PR). spots = tâm ngang hai chỗ nằm trước bệ lò; thời lượng khung theo ghi chú của Codex
  kitty: { spots: [48, 27], speed: 8, sleepS: [18, 40], napS: [6, 14], earP: 0.35,
    anims: { ear: [800, 90, 1100], wake: [220, 150, 380], stretch: [150, 230, 520, 180], sit: [650, 420, 85, 650], lick: [165, 210, 150, 240], look: [300, 700], curl: [180, 230, 800], walk: [190, 165, 190, 165] },
    sprite: { ear: 'cat_sleep_ear', wake: 'cat_wake', stretch: 'cat_stretch', sit: 'cat_sit', lick: 'cat_lick', look: 'cat_look', curl: 'cat_curl', walk: 'cat_walk' } },
  // đồng hồ ngày đêm trong bảng tài nguyên (gói việc nhà thợ mục 6): khung 13x13, biểu tượng lệch (2, 2), thanh tiến độ ngày 13x1
  clock: { x: 360, y: 173, barY: 187, barW: 13, done: 'H', left: '3' },
  // nhịp sống: đom đóm + sự kiện nhỏ ngẫu nhiên (dòng RNG hạt giống 99 của hạt môi trường)
  ambience: {
    fireflies: { n: 6, nightHomes: [[112, 96], [150, 108], [190, 84], [226, 100], [270, 110]], homes: [[133, 112], [245, 112]], ax: 10, ay: 6, tx: 3.1, ty: 2.3, i: 0.5, T: 4.8 },
    events: { minS: 25, maxS: 60, names: ['drip', 'bat', 'embers', 'glint'] },
    dripTips: [[22, 23], [96, 21], [180, 24]], dripG: 200, dripStarMs: 180, dripLight: { r: 6, i: 0.5 },
    bat: { yMin: 24, yMax: 50, speed: 40, bob: 3, bobT: 1.2, frameMs: 120 },
    embers: { n: 8, ms: 400 },
    glint: { frameMs: 120, wallMul: 0.10, ms: 300 }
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
    impact: { r: 18, rPick: 12, c: '#fff4c0', ms: 60 }
  },
  // gói việc nhà thợ mục 2: giá gốc và điều kiện mở mới; grow: hệ số tăng giá riêng (không có thì dùng costGrow)
  upgrades: {
    A: { req: null, cost: 30, cur: 'c', x: 20, y: 179 },
    B: { req: null, cost: 160, grow: 1.6, cur: 'c', x: 52, y: 179 },
    C: { req: 'B', cost: 1440, cur: 'c', x: 52, y: 199 },
    D: { req: null, cost: 80, grow: 1.6, cur: 'c', x: 84, y: 179 },
    E: { req: 'D', cost: 60, cur: 'c', x: 116, y: 179 },
    F: { req: 'E', cost: 2400, cur: 'c', x: 148, y: 179 },
    G: { req: 'C', cost: 960, cur: 'c', x: 84, y: 199 },   // máy bắn đá: mỗi cấp thìa +15, xẻng +4
    I: { req: 'F', cost: 2, cur: 'r', x: 180, y: 179 }
  },
  // rim light: nearest of these along x, within maxDist of the sprite centre, paints the facing edge
  rim: { sources: [[30, 'q'], [190, 'd'], [326, 'd']], maxDist: 70, topPart: 0.6 },
  fx: { seed: 99,
    smoke: { everyMs: 500, rise: 10, drift: 2, lifeMs: 3000, growMs: 1000 },
    ember: { everyMs: 200, rise: 14, lifeMs: 1200, wobbleMs: 150 },
    dust: { n: 24, minSp: 2, maxSp: 4, x0: 0, x1: 383, y0: 20, y1: 140 },
    sparkle: { slabMs: 900, frameMs: 90 },
    sheen: { everyMs: 5000, ms: 1200, h: 6 } },
  maxLevel: 5, costGrow: 2.2,
  eff: { pickDmg: 1, cycleMul: 0.85, capAdd: 2, speedMul: 1.2, value: 0.25, scoopAdd: 4, spoonAdd: 15 },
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
const CHAR_SPRITES = /^(carrier_(idle|walk|carry|lift|lower|turn)|miner_(ready|swing|stagger)|loader_(idle|scoop)|tray)$/;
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
// người (thợ, mèo) luôn ở lớp trên cùng: trước khi vẽ, khoét lớp tự phát sáng đúng theo hình bóng của họ,
// để mảnh pha lê hay nấm phát sáng không đè lên người đi ngang phía trước
function actor(name, frame, x, y, flip, varB) {
  const s = SPR[name], fr = frame % s.f.length;
  emitList.push([(flip ? s.fl : s.f)[fr], Math.round(x), Math.round(y), 'cut']);
  spr(name, frame, x, y, flip, varB);
}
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
// gói việc nhà thợ mục 3: lịch làm việc (src/schedule.js, chép nguyên codex/schedule.js), đồng hồ là sim.t; ?sleep=0 hoặc setSchedule(false) tắt giờ ngủ
const SCHED = new window.Schedule.Schedule();
let sleepOn = new URLSearchParams(location.search).get('sleep') !== '0';
let PR = rng(CONFIG.fx.seed);   // particles only: never touches the simulation stream
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));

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
function reset() {
  R = rng(CONFIG.seed);
  const S = CONFIG.start;
  state = { crystals: S.crystals, rubies: S.rubies, depth: S.depth, wallHp: wallMax(S.depth), wallHpMax: wallMax(S.depth),
    minerCount: S.miners, carrierCount: S.carriers, pile: { amount: 0, rubies: 0 }, levels: {} };
  IDS.forEach(k => state.levels[k] = 0);
  sim = { t: 0, n: 0, freeze: 0, shake: 0, slide: 0, miners: [], carriers: [], parts: [], flashes: [], beltItems: [],
    stones: [], clumps: [], waiting: false, mining: true, walls: 1, delivered: { n: 0, r: 0 },
    loader: { t: -1, carry: [], fly: [], kind: 'loader', where: 'post', px: CONFIG.loader.x + 3, py: CONFIG.footY, path: [], face: false, yT: 0, wt: 0, wantHome: false }, cat: { st: 'load', t: 0, spoon: [], emptyT: 0 },
    heap: Object.assign(makeGrid(CONFIG.heap.x0, CONFIG.heap.cols, CONFIG.heap.maxH), { gems: true, rub: [] }), pile: (g => Object.assign(g, { gems: true, stick: CONFIG.pile.stick, slots: makeSlots(g, CONFIG.pile.shardPer), vis: [], rub: [] }))(makeGrid(CONFIG.pile.x0, CONFIG.pile.cols, CONFIG.pile.maxH)),
    fireR: CONFIG.lights.fire.r, fireNext: 100, fireFlash: 0, fireFlashDur: 0, fireFlashT: -1e9, fireGlow: 1e9, buyFlash: {} };
  // gói việc lò: tiền lẻ, bộ đếm thử, nhịp nhún, khói, pha lê bay, tia ruby, số bay và bộ đếm chạy số (đều theo sim.t)
  Object.assign(sim, { beltBatch: 0, valueAcc: 0, injected: { n: 0, r: 0 }, carriersOn: true, sfxLog: { coin: 0, ruby: 0, thud: 0 },
    squashT: -1e9, squashStarts: 0, puffs: [], flies: [], burstT: -1e9, rubyFlashT: -1e9,
    batcher: new Payoff.FloatBatcher(), cntC: new Payoff.RollingCounter(state.crystals), cntR: new Payoff.RollingCounter(state.rubies) });
  PR = rng(CONFIG.fx.seed);
  const D = CONFIG.fx.dust;
  sim.fx = { smoke: [], embers: [], sparkles: [], smokeT: 0, emberT: 0, emberN: 0, slabT: 0,
    dust: Array.from({ length: D.n }, () => { const a = PR() * Math.PI * 2, sp = D.minSp + PR() * (D.maxSp - D.minSp);
      return { x: D.x0 + PR() * (D.x1 - D.x0), y: D.y0 + PR() * (D.y1 - D.y0), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp }; }) };
  sim.ev = { next: 0, drips: [], bats: [], glints: [], emberLeft: 0, emberT: 0 }; scheduleEvent();
  sim.wall = wallNew();
  // đống lúc đầu: đổ start.pile hạt tại pile.dropX từng hạt một, rồi chạy luật hạt tới khi yên (trước khung đầu tiên)
  const G = sim.pile;
  for (let i = 0; i < S.pile; i++) { gridAdd(G, CONFIG.pile.dropX - G.x0, 1); gridStep(G, false); }
  for (let i = 0; i < 2000 && G.active; i++) gridStep(G, false);
  state.pile.amount = G.n; state.pile.rubies = G.r;
  SR = rng(CONFIG.sky.dust.seed);
  sim.shaft = Array.from({ length: CONFIG.sky.dust.n }, () => shaftSpawn(false));
  for (let i = 0; i < state.minerCount; i++) addMiner(false);
  for (let i = 0; i < state.carrierCount; i++) addCarrier(i * CONFIG.carrier.stagger, false);
  sim.gate = { open: false, halfT: 0, lastHomeT: -1e9, zT: 0, zs: [], name: 'closed' };
}
// ---------------------------------------------------------------- đợt 3: khe trời, bụi trong luồng sáng, sự kiện nhỏ (chỉ là vẽ)
let SR = rng(CONFIG.sky.dust.seed);   // bụi trong luồng sáng: dòng riêng, không đụng mô phỏng
function shaftEdges(y) { const S = CONFIG.sky, k = (y - S.top[2]) / (S.bot[2] - S.top[2]); return [S.top[0] + (S.bot[0] - S.top[0]) * k, S.top[1] + (S.bot[1] - S.top[1]) * k]; }
function shaftSpawn(top) {
  const S = CONFIG.sky, y = top ? S.top[2] : S.top[2] + SR() * (S.bot[2] - S.top[2]), [l, r] = shaftEdges(y);
  return { x: l + 1 + SR() * (r - l - 2), y };
}
// gói việc nhà thợ 1b.10: pha trời theo lịch, mốc màu đầu (bình minh) trùng đầu pha dawn; skyAdj chỉ để móc setSky ép pha trời
let skyAdj = 0;
function skyPhase() {
  const P = CONFIG.sky.period, p = SCHED.fraction(sim.t), base = ((p - SCHED.config.dawnAt + 1) % 1) * P;
  return (((base + skyAdj) % P) + P) % P;
}
function skyNow() {
  const S = CONFIG.sky, ph = skyPhase(), K = S.keys; let a = K[K.length - 1], b = K[0], u = 0;
  for (let k = 0; k < K.length; k++) {
    const nx = K[(k + 1) % K.length], t1 = k + 1 < K.length ? nx[0] : S.period;
    if (ph >= K[k][0] && ph < t1) { a = K[k]; b = nx; u = (ph - K[k][0]) / (t1 - K[k][0]); break; }
  }
  const ca = hexRGB(a[1]), cb = hexRGB(b[1]), c = [0, 1, 2].map(j => (ca[j] + (cb[j] - ca[j]) * u) / 255);
  return { c, i: (a[2] + (b[2] - a[2]) * u) * SCHED.light(sim.t) };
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
// atHome: thợ mua thêm sinh ra trong nhà (where 'home', đứng ở tâm cửa); thợ khởi đầu đã ở chỗ làm
function addMiner(atHome) {
  const M = CONFIG.miner, i = sim.miners.length, n = M.tiers.length, x0 = i < n ? M.frontX : M.backX, feet = M.tiers[i % n];
  // slot order: front of tier 0..3, then back of tier 0..3
  const m = { i, t: -((i * M.phaseK) % 1) * mineCycle(), back: 0, rest: 0, feet, x0, kind: 'miner', hits: 0, face: false, yT: 0, wt: 0, path: [], wantHome: false };
  Object.assign(m, atHome ? { where: 'home', px: CONFIG.home.doorX, py: CONFIG.footY } : { where: 'post', px: x0 + 3, py: feet });
  sim.miners.push(m);
}
function addCarrier(delay, atHome) {
  const c = { i: sim.carriers.length, x: CONFIG.carrier.dropX, st: 'start', t: delay || 0, load: null, anim: 0, ph: 0, prev: null, stT: 0,
    kind: 'carrier', where: atHome ? 'home' : 'post', face: false, yT: 0, wt: 0, path: [], wantHome: false };
  if (atHome) c.x = CONFIG.home.doorX - 3;   // c.x là mép trái sprite 7 điểm: tâm thân = c.x + 3
  sim.carriers.push(c);
}
// đổi trạng thái thợ khuân; prev/stT/ph chỉ dùng để chọn khung vẽ, không đụng tới mô phỏng
function setSt(c, st) { c.prev = c.st; c.st = st; c.stT = 0; }

// ================================================================ gói việc nhà thợ mục 4: vòng đời thợ (where: post, out, yawn, back, home)
// Thứ tự trong lịch: thợ đào theo thứ tự mua, thợ xúc, thợ khuân theo thứ tự mua. Vị trí px là tâm ngang thân, py là hàng chân.
// Thợ khuân giữ c.x (mép trái sprite 7 điểm) làm vị trí; tâm thân = c.x + 3. Không dùng RNG.
const LADDER_X = (function () {   // cột thang đo từ sprite scaffold: hai thanh dọc của hàng đầu tiên có dạng "oh....g" (thanh trái, khoảng trống, thanh phải)
  const r = SPR.scaffold.rows[0].find(l => /^oh\.+g/.test(l)), right = r.search(/[^.oh]/);
  return CONFIG.scaffold.x + Math.round(right / 2);
})();
function crew() { return sim.miners.concat([sim.loader], sim.carriers); }
const wx = w => w.kind === 'carrier' ? w.x + 3 : w.px;
const carrierLane = c => CONFIG.anim.carrier.lanes[c.i % 2];
function wy(w) { return w.kind === 'carrier' ? carrierLane(w) : w.py; }
function carrierTarget() { return pickX() - (SPR.carrier_idle.w - 1); }   // mép trái thân thợ khuân khi đứng lấy hàng (như updateCarriers)
// đường từ cửa ra chỗ làm (danh sách điểm [x tâm, y chân]); thợ đào ở giàn: tới chân thang, leo thẳng, đi ngang trên sàn
function pathOut(w) {
  const F = CONFIG.footY;
  if (w.kind === 'carrier') return [[carrierTarget() + 3, carrierLane(w)]];
  if (w.kind === 'loader') return [[CONFIG.loader.x + 3, F]];
  return w.feet === F ? [[w.x0 + 3, F]] : [[LADDER_X, F], [LADDER_X, w.feet], [w.x0 + 3, w.feet]];
}
function pathBack(w) {
  const F = CONFIG.footY, d = CONFIG.home.doorX;
  if (w.kind === 'carrier') return [[d, carrierLane(w)]];
  if (w.kind === 'miner' && w.py !== F) return [[LADDER_X, w.py], [LADDER_X, F], [d, F]];
  return [[d, F]];
}
// đi theo đường: ngang với tốc độ walk, dọc (leo thang) với climb; trả true khi tới điểm cuối
function walkPath(w, dt) {
  const H = CONFIG.home; let left = dt / 1000, x = wx(w), y = wy(w);
  w.climb = false;
  while (w.path.length && left > 1e-9) {
    const [tx, ty] = w.path[0], vert = tx === x, sp = vert ? H.climb : H.walk, d = vert ? Math.abs(ty - y) : Math.abs(tx - x);
    if (!vert) w.face = tx < x;
    w.climb = vert && ty !== y;
    const go = Math.min(d, sp * left);
    if (vert) y += Math.sign(ty - y) * go; else x += Math.sign(tx - x) * go;
    left -= go / sp;
    if (go >= d - 1e-9) { x = tx; y = ty; w.path.shift(); }
  }
  w.wt += dt;
  if (w.kind === 'carrier') w.x = x - 3; else { w.px = x; w.py = y; }
  return w.path.length === 0;
}
// thợ đang trong nhà, hoặc vừa sang 'out' mà cửa chưa mở hết (doorT): không vẽ, không nguồn sáng
const inDoor = w => w.where === 'home' || (w.where === 'out' && w.doorT > 0);
function exitHome(w) {
  w.where = 'out'; w.wt = 0; w.doorT = CONFIG.home.exitMs + CONFIG.home.exitGapMs * crew().filter(o => o !== w && o.where === 'out' && o.doorT > 0).length;   // đứng sau cửa tới khi cửa mở hẳn rồi mới bước ra; nhiều thợ cùng ra thì xếp hàng, cách nhau exitGapMs
  if (w.kind === 'carrier') { w.x = CONFIG.home.doorX - 3; w.load = null; } else { w.px = CONFIG.home.doorX; w.py = CONFIG.footY; }
  w.path = pathOut(w);
}
function arrivePost(w) {
  w.where = 'post'; w.climb = false;
  if (w.kind === 'miner') { w.rest = 0; w.back = 0; w.px = w.x0 + 3; w.py = w.feet; }
  if (w.kind === 'carrier') { setSt(w, 'load'); w.t = CONFIG.carrier.loadMs; w.prev = 'toPile'; }
}
function startYawn(w) {
  w.where = 'yawn'; w.yT = CONFIG.home.yawnMs;
  if (w.kind === 'carrier') w.face = w.st === 'toBelt';   // ngáp quay mặt theo hướng vừa đi
  if (w.kind === 'miner') { w.px = w.x0 - w.back + 3; w.py = w.feet; }
}
// mỗi bước (trước phần làm việc): xét lại luật cho từng thợ theo chỉ số lịch hiện tại (1b.8)
function updateCrew(dt) {
  const list = crew(), n = list.length, G = sim.gate;
  list.forEach((w, i) => {
    w.wantHome = sleepOn && SCHED.wantsHome(i, n, sim.t);
    if (w.where === 'home') { if (!w.wantHome) exitHome(w); }
    else if (w.where === 'out') { if (w.doorT > 0) w.doorT -= dt; else if (walkPath(w, dt)) arrivePost(w); }
    else if (w.where === 'yawn') { w.yT -= dt; if (w.yT <= 0) { w.where = 'back'; w.wt = 0; w.path = pathBack(w); } }
    else if (w.where === 'back') { if (walkPath(w, dt)) { w.where = 'home'; w.climb = false; G.lastHomeT = sim.t; } }
  });
}
// cổng nhà (mục 5): mở khi có thợ out/back trong doorNear quanh tâm cửa; đổi giữa mở và đóng thì hé trong halfMs. Chỉ là hình, theo sim.t.
function updateGate(dt) {
  const H = CONFIG.home, G = sim.gate, list = crew();
  const near = list.some(w => (w.where === 'out' || w.where === 'back') && Math.abs(wx(w) - H.doorX) <= H.doorNear);
  if (near !== G.open) { G.open = near; G.halfT = H.halfMs; } else if (G.halfT > 0) G.halfT -= dt;
  let name;
  if (G.halfT > 0) name = 'half';
  else if (G.open) name = 'open';
  else if (SCHED.phaseAt(sim.t) === 'night') name = list.every(w => w.where === 'home') && sim.t - G.lastHomeT >= H.lightsOutMs ? 'night_dark' : 'night_lit';
  else name = 'closed';
  if (name === 'night_dark') {
    if (G.name !== 'night_dark') G.zT = H.zEveryMs;   // chữ z đầu tiên ngay lúc tắt đèn
    else G.zT += dt;
    while (G.zT >= H.zEveryMs) { G.zT -= H.zEveryMs; G.zs.push({ t0: sim.t }); }
  }
  G.zs = G.zs.filter(z => sim.t - z.t0 < H.zLifeMs);
  G.name = name;
}
function bellFrame() {   // lắc 900 ms từ đầu pha dusk và đầu pha dawn (khung 1, 2 luân phiên 150 ms), còn lại khung 0
  const H = CONFIG.home, C = SCHED.config, day = SCHED.dayIndex(sim.t);
  for (const at of [C.duskAt, C.dawnAt]) {
    const e = sim.t - (day * C.dayMs - C.startOffsetMs + at * C.dayMs);
    if (e >= 0 && e < H.bellMs) return 1 + Math.floor(e / H.bellFrameMs) % 2;
  }
  return 0;
}

// derived stats
const lv = k => state.levels[k], E = CONFIG.eff;
const pickDmg = () => CONFIG.miner.dmg + E.pickDmg * lv('A');
const mineCycle = () => CONFIG.miner.cycle * Math.pow(E.cycleMul, lv('C'));
const carryCap = () => CONFIG.carrier.cap + E.capAdd * lv('E');
const carrySpeed = () => CONFIG.carrier.speed * Math.pow(E.speedMul, lv('F'));
const valueMul = d => Math.pow(CONFIG.wall.valueMul, (d === undefined ? state.depth : d) - 1);
const crystalValue = () => (1 + E.value * lv('I')) * valueMul();
function cost(id) { return Math.round(U[id].cost * Math.pow(U[id].grow || CONFIG.costGrow, lv(id))); }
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
  if (id === 'B') { state.minerCount++; addMiner(true); }
  if (id === 'D') { state.carrierCount++; addCarrier(0, true); }
  if (id === 'B' || id === 'D') updateCrew(0);   // ban ngày: thợ mới bước ra cửa ngay; giờ ngủ: ở trong nhà tới sáng
  sim.buyFlash[id] = CONFIG.ui.buyMs; syncCounters();
  return true;
}

// ---------------------------------------------------------------- simulation
const DT = 1000 / 60;
// ================================================================ goi-viec-vat-ly: dòng đá vật lý, 1 ô = 1 viên đá = 1 pha lê
// Mỗi viên đá tại mỗi thời điểm thuộc đúng một chặng: wall (ô của phiến) -> falling (sim.stones) -> heap (lưới bãi) ->
// shovel (sim.loader.carry / .fly) -> spoon (sim.cat.spoon) -> clump (sim.clumps) -> pile (lưới đống) -> carried -> belt -> delivered.
// Mọi lần rút ngẫu nhiên ảnh hưởng số đá hay vị trí đá dùng R; tia lửa, mảnh văng, splash, lửa lò dùng PR.

// ---------------------------------------------------------------- lưới hạt (dùng chung cho bãi và đống)
// ô: 0 trống, 1 hạt thường, 2 hạt ruby; hàng 0 ở trên (y = y0), hàng h−1 nằm trên mặt đất (y = footY)
function makeGrid(x0, cols, h) {
  const g = { x0, cols, h, y0: CONFIG.footY - h + 1, c: new Uint8Array(cols * h), n: 0, r: 0, active: false, dirty: true, nrmDirty: true, nrmT: -1e9 };
  g.cv = [0, 1, 2].map(() => { const cv = makeCanvas(cols, h), x = cv.getContext('2d'); return [cv, x, x.createImageData(cols, h)]; });   // màu, tự phát sáng, pháp tuyến
  return g;
}
function hash2(x, y) { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return (h ^ (h >>> 16)) >>> 0; }
// vân mảnh pha lê cố định theo vị trí màn hình (đống không lấp lánh khi hạt đổi chỗ): mỗi mảnh ~5 điểm, mép trên-trái sáng, mép dưới-phải tối
const SHARD = 4, SHARD_RAMP = ['a', 'b', 'c', 'd', 'e'];
function shardCode(x, y, depth) {   // depth: số hạt phía trên (0 = hạt mặt). Mỗi mảnh là một cụm tròn: lõi sáng, viền c, kẽ tối
  const cx = Math.floor(x / SHARD), cy = Math.floor(y / SHARD); let best = 0, bd = 1e9;
  for (let j = cy - 1; j <= cy + 1; j++) for (let i = cx - 1; i <= cx + 1; i++) {
    const h = hash2(i, j), sx = i * SHARD + h % SHARD + 0.5, sy = j * SHARD + (h >>> 8) % SHARD + 0.5, d = Math.hypot(x - sx + 0.4, y - sy + 0.4);   // lõi lệch lên trên-trái (hướng sáng)
    if (d < bd) { bd = d; best = h; }
  }
  const kind = (best >>> 16) % 5;                       // 0: mảnh chìm tối, 1-2: mảnh thường, 3-4: mảnh sáng
  let lv = bd < 1.0 ? 4 : bd < 2.0 ? 3 : bd < 2.7 ? 2 : 1;
  if (kind === 0) lv -= 1; else if (kind <= 2 && lv === 4) lv = 3;
  if (depth > 30) lv--;
  if (depth === 0 && lv < 2) lv = 2;
  return SHARD_RAMP[Math.max(0, Math.min(4, lv))];
}
function colTop(g, col) { let row = 0; while (row < g.h && !g.c[row * g.cols + col]) row++; return row; }   // hàng hạt trên cùng (h nếu cột trống)
function gridCount(g) { return g.n + g.r; }
// thả hạt vào cột col: nằm ngay trên hạt trên cùng của cột; cột đầy thì vào cột gần nhất còn chỗ (hoà: cột thấp hơn, rồi bên trái)
function gridAdd(g, col, v) {
  col = Math.max(0, Math.min(g.cols - 1, col));
  if (colTop(g, col) === 0) {
    let best = -1, bd = 1e9, bt = -1;
    for (let c = 0; c < g.cols; c++) { const t = colTop(g, c); if (t === 0) continue; const d = Math.abs(c - col); if (d < bd || (d === bd && t > bt)) { bd = d; best = c; bt = t; } }
    if (best < 0) return false;
    col = best;
  }
  g.c[(colTop(g, col) - 1) * g.cols + col] = v; if (v === 2) g.r++; else g.n++;
  g.active = true; g.dirty = true; g.nrmDirty = true; return true;
}
function gridTake(g, k) { const v = g.c[k]; g.c[k] = 0; if (v === 2) g.r--; else if (v) g.n--; g.active = true; g.dirty = true; g.nrmDirty = true; return v; }
// một bước luật hạt: duyệt từ dưới lên; rơi thẳng nếu ô dưới trống, không thì trượt chéo (ô chéo dưới và ô bên cạnh cùng phía trống);
// hai phía đều được thì R chọn, ruby ưu tiên trái. Lưới đứng yên thì bỏ qua (không có hạt nào đi được nên không rút R: kết quả như nhau).
function gridStep(g, floatTick) {
  const C = g.cols, a = g.c;
  if (floatTick && g.r > 0)   // ruby nổi: đổi chỗ với hạt thường ngay trên nó; duyệt từ trên xuống nên mỗi ruby lên đúng 1 hàng
    for (let k = C; k < a.length; k++) if (a[k] === 2 && a[k - C] === 1) { a[k - C] = 2; a[k] = 1; g.active = true; g.dirty = true; g.nrmDirty = true; }
  if (!g.active) return;
  let moved = false;
  for (let row = g.h - 2; row >= 0; row--) {
    for (let col = 0, k = row * C; col < C; col++, k++) {
      const v = a[k]; if (!v) continue;
      const b = k + C;
      if (!a[b]) { a[b] = v; a[k] = 0; moved = true; continue; }
      const L = col > 0 && !a[b - 1] && !a[k - 1], Rt = col < C - 1 && !a[b + 1] && !a[k + 1];
      if (!L && !Rt) continue;
      if (g.stick && v === 1 && hash2(Math.floor((g.x0 + col) / 3), Math.floor(row / 3)) % 100 < g.stick && !(row + 2 < g.h && ((col > 0 && !a[b + C - 1]) || (col < C - 1 && !a[b + C + 1])))) continue;   // hạt 'bám': mặt đống gồ ghề (theo vị trí, không rút R); dốc quá 2 thì vẫn trượt
      const left = L && Rt ? (v === 2 || R() < 0.5) : L;
      a[left ? b - 1 : b + 1] = v; a[k] = 0; moved = true;
    }
  }
  if (moved) { g.dirty = true; g.nrmDirty = true; }
  g.active = moved;
}
// n hạt gần (px, py) nhất (khoảng cách Euclid theo toạ độ màn hình; hoà theo thứ tự ô)
function gridNearest(g, px, py, n) {
  const out = [];
  for (let k = 0; k < g.c.length; k++) if (g.c[k]) { const col = k % g.cols, dx = g.x0 + col - px, dy = g.y0 + (k - col) / g.cols - py; out.push([dx * dx + dy * dy, k]); }
  out.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return out.slice(0, n).map(e => e[1]);
}
function gridRows(g) { const out = []; for (let row = 0; row < g.h; row++) { let s = ''; for (let col = 0; col < g.cols; col++) s += '.#R'[g.c[row * g.cols + col]]; out.push(s); } return out; }

// ---------------------------------------------------------------- khối vách có trọng lực
const SLAB_W = SPR.slab.w, SLAB_H = SPR.slab.h, SLAB_ROWS = SPR.slab.rows[0];
const SLAB_CELLS = (function () { const a = []; for (let y = 0; y < SLAB_H; y++) for (let c = 0; c < SLAB_W; c++) if (SLAB_ROWS[y][c] !== '.') a.push(y * SLAB_W + c); return Int32Array.from(a); })();
const SLAB_N = SLAB_CELLS.length;
const CH_T = 'T'.charCodeAt(0);
function cellHp(d) {   // gói việc nhà thợ mục 2: bảng máu theo độ sâu, sâu hơn 5 tăng theo hpGrow
  d = d === undefined ? state.depth : d; const T = CONFIG.wall.hp;
  return d <= T.length ? T[Math.max(1, d) - 1] : T[T.length - 1] * Math.pow(CONFIG.wall.hpGrow, d - T.length);
}
function wallMax(d) { return SLAB_N * cellHp(d); }
function wallNew() {
  const w = { cell: new Uint8Array(SLAB_W * SLAB_H), col: new Int32Array(SLAB_W), removed: 0, cMin: 0, shift: 0, fallback: 0,
    active: true, dirty: true, nrmDirty: true, nrmT: -1e9, last: [] };
  wallFill(w); return w;
}
// khối đầy lại: mỗi ô mang mã màu của nó; wall.rubyCells ô ngẫu nhiên (R) thành ruby mã T
function wallFill(w) {
  w.cell.fill(0); w.col.fill(0);
  for (const k of SLAB_CELLS) { w.cell[k] = SLAB_ROWS[(k - k % SLAB_W) / SLAB_W].charCodeAt(k % SLAB_W); w.col[k % SLAB_W]++; }
  for (let i = 0; i < CONFIG.wall.rubyCells; i++) { let k; do { k = SLAB_CELLS[Math.floor(R() * SLAB_N)]; } while (w.cell[k] === CH_T); w.cell[k] = CH_T; }
  w.removed = 0; w.cMin = 0; w.shift = 0; w.fallback = 0; w.active = true; w.dirty = true; w.nrmDirty = true; w.last = [];
}
function wallTarget() {
  if (state.wallHp <= 0) return SLAB_N;
  return Math.max(0, Math.min(SLAB_N, Math.floor((state.wallHpMax - state.wallHp) / cellHp() + 1e-9)));
}
const slabDrawX = () => CONFIG.wall.x - sim.wall.shift;   // chưa kể độ lệch lúc trượt
function slideX() { return sim.slide > 0 ? Math.round(CONFIG.wallBreak.slideDist * sim.slide / CONFIG.wallBreak.slideMs) : 0; }
function rowFirst(y) { const a = sim.wall.cell; for (let c = 0, k = y * SLAB_W; c < SLAB_W; c++, k++) if (a[k]) return c; return -1; }
// ô còn gần (px, py) nhất trong bán kính maxD; hoà thì R chọn; không có thì −1
function nearestCell(px, py, maxD) {
  const a = sim.wall.cell; let bd = Infinity, best = [];
  for (const k of SLAB_CELLS) {
    if (!a[k]) continue;
    const c = k % SLAB_W, y = (k - c) / SLAB_W, d = (c - px) * (c - px) + (y - py) * (y - py);
    if (d > maxD * maxD) continue;
    if (d < bd) { bd = d; best = [k]; } else if (d === bd) best.push(k);
  }
  if (!best.length) return -1;
  return best.length === 1 ? best[0] : best[Math.floor(R() * best.length)];
}
// gỡ một ô theo nhát bổ ở độ cao hy (goi-viec-vat-ly mục 3.3) và sinh đúng một viên đá tại vị trí màn hình của ô
function wallRemoveOne(hy) {
  const w = sim.wall, E = CONFIG.erode; let k = -1;
  // điểm bổ trong tầm thợ: cột nhỏ nhất có ô ở hàng hy..hy+reach, hàng gần hy nhất (ô còn nên là ô gần P nhất, khoảng cách 0)
  for (let c = 0; c < SLAB_W && k < 0 && E.reach > 0; c++)
    for (let y = Math.max(0, hy); y <= Math.min(SLAB_H - 1, hy + E.reach); y++) if (w.cell[y * SLAB_W + c]) { k = y * SLAB_W + c; break; }
  for (let d = 0; d <= E.rowSearch && k < 0; d++) {
    for (const y of d === 0 ? [hy] : [hy + d, hy - d]) {
      if (y < 0 || y >= SLAB_H) continue;
      const cf = rowFirst(y);
      // điểm bổ P = (cf, y) là ô còn nên ô gần P nhất (khoảng cách 0, duy nhất) là chính P: không cần duyệt bán kính maxDist
      if (cf >= 0) { k = y * SLAB_W + cf; break; }
    }
  }
  if (k < 0) { k = nearestCell(w.cMin, hy, Infinity); w.fallback++; }
  if (k < 0) return false;
  const c = k % SLAB_W, y = (k - c) / SLAB_W;
  spawnStone(slabDrawX() + slideX() + c, y, String.fromCharCode(w.cell[k]), c);
  w.cell[k] = 0; w.col[c]--; w.removed++; w.active = true; w.dirty = true; w.nrmDirty = true;
  w.last.push([c, y]); if (w.last.length > 16) w.last.shift();
  while (w.cMin < SLAB_W - 1 && w.col[w.cMin] === 0) w.cMin++;
  w.shift = w.cMin;
  return true;
}
// trọng lực: duyệt từng cột từ dưới lên, ô còn có ô ngay dưới trống thì rơi 1 hàng (khối liền phía trên tụt cùng nhau)
function wallGravity() {
  const w = sim.wall; if (!w.active) return;
  const a = w.cell; let moved = false;
  for (let c = 0; c < SLAB_W; c++) for (let y = SLAB_H - 2, k = y * SLAB_W + c; y >= 0; y--, k -= SLAB_W)
    if (a[k] && !a[k + SLAB_W]) { a[k + SLAB_W] = a[k]; a[k] = 0; moved = true; }
  if (moved) { w.dirty = true; w.nrmDirty = true; }
  w.active = moved;
}
function wallFloating() { const a = sim.wall.cell; let n = 0; for (let k = 0; k < a.length - SLAB_W; k++) if (a[k] && !a[k + SLAB_W]) n++; return n; }
function wallRubies() { const a = sim.wall.cell; let n = 0; for (let k = 0; k < a.length; k++) if (a[k] === CH_T) n++; return n; }
function heapLoad() { return gridCount(sim.heap) + sim.stones.length; }
// nhát cuốc: chỉ trừ phần máu ứng với số ô bãi còn nhận được (phần vượt bị bỏ), rồi gỡ ô cho tới khi số ô đã gỡ = mụcTiêu
function damageWall(dmg, hy) {
  if (state.wallHp <= 0) return;
  const w = sim.wall, ch = cellHp(), room = Math.max(0, CONFIG.heap.cap - heapLoad());
  let hp = state.wallHp - dmg;
  const lim = state.wallHpMax - (w.removed + room) * ch;
  if (hp < lim) hp = Math.min(state.wallHp, lim);
  state.wallHp = Math.max(0, hp);
  const target = wallTarget();
  while (w.removed < target && wallRemoveOne(hy)) { /* gỡ tiếp */ }
  if (w.removed >= SLAB_N) { state.wallHp = 0; breakWall(); }
}
function breakWall() {
  const B = CONFIG.wallBreak;
  sim.freeze = B.freezeMs; sim.shake = B.shakeMs;
  // mảnh văng: bụi đá 1 điểm màu đá vách (không phải pha lê), chỉ là hình (PR)
  for (let i = 0; i < B.debris; i++)
    sim.parts.push({ x: CONFIG.wall.x + Math.floor(PR() * 19), y: 10 + Math.floor(PR() * 131), vx: -(20 + PR() * 90), vy: -(10 + PR() * 80), g: 260, life: 900, rock: PR() < 0.5 ? '4' : '3' });
  state.depth++; state.wallHpMax = wallMax(state.depth); state.wallHp = state.wallHpMax;
  wallFill(sim.wall); sim.walls++;   // lớp mới: khối đầy lại ngay, cMin = shift = 0
  sim.slide = B.slideMs;
  for (const m of sim.miners) { m.back0 = m.back; m.back = B.minerBack; m.rest = B.minerRestMs; }   // back0: chỉ để vẽ cú lùi
}

// ---------------------------------------------------------------- viên đá rơi từ vách xuống bãi
function spawnStone(x, y, code, c) {
  const S = CONFIG.stone;
  sim.stones.push({ x, y, vx: -(S.vx[0] + R() * (S.vx[1] - S.vx[0])), vy: -(S.vy[0] + R() * (S.vy[1] - S.vy[0])), code, ruby: code === 'T', roll: false, x0i: Math.floor(x) });
}
const HEAP_R = () => sim.heap.x0 + sim.heap.cols - 1;   // cột phải cùng của bãi (315)
// ô slab tại cột màn hình xi (−1 nếu ngoài phiến)
function slabColAt(xi) { const c = xi - (slabDrawX() + slideX()); return c >= 0 && c < SLAB_W ? c : -1; }
// y của ô trống ngay trên mặt đỡ tại cột màn hình x, tính từ hàng fromY xuống (bãi, chân phiến hoặc mặt đất)
function surfaceY(x, fromY) {
  const xi = Math.floor(x), H = sim.heap;
  if (xi <= HEAP_R()) return H.y0 + colTop(H, Math.max(0, xi - H.x0)) - 1;
  const c = slabColAt(xi);
  if (c >= 0) { const a = sim.wall.cell; for (let y = Math.max(0, Math.floor(fromY) + 1); y < SLAB_H; y++) if (a[y * SLAB_W + c]) return y - 1; }
  return CONFIG.footY;
}
function updateStones(dt) {
  const S = CONFIG.stone, s = dt / 1000, HR = HEAP_R(), H = sim.heap;
  for (let i = sim.stones.length - 1; i >= 0; i--) {
    const p = sim.stones[i], py = p.y;
    if (p.roll) {   // lăn sang trái trên chân phiến / mặt đất cho tới bãi; bậc thấp hơn thì rơi xuống
      p.x -= S.rollSpeed * s;
      const sy = surfaceY(p.x, Math.min(p.y, CONFIG.footY) - 1);
      if (sy < p.y) { p.y = sy; p.vy = 0; } else if (sy > p.y) { p.vy += S.g * s; p.y = Math.min(sy, p.y + p.vy * s); } else p.vy = 0;
    } else {
      p.vy += S.g * s;
      // cảnh nhìn ngang: viên đá bay phía trước mặt phiến, chỉ va chạm với mặt trên (bậc phiến, bãi, mặt đất)
      p.x += p.vx * s; p.y += p.vy * s;
    }
    const xi = Math.floor(p.x);
    if (xi === p.x0i && xi > HR && p.y < CONFIG.footY) continue;   // còn trong cột vừa bị gỡ: chưa va chạm
    p.x0i = -1;
    const sy = surfaceY(p.x, py);
    if (p.y >= sy) {
      if (xi <= HR) { gridAdd(H, xi - H.x0, p.ruby ? 2 : 1); sim.stones.splice(i, 1); }   // thành một hạt của bãi
      else if (!p.roll) { p.roll = true; p.y = sy; p.vy = 0; }
    }
  }
}

// ---------------------------------------------------------------- thợ xúc, thìa, bọc đá
const CATY = () => CONFIG.footY - SPR.catapult.h + 1;
const spoonCap = () => CONFIG.catapult.spoonCap + E.spoonAdd * lv('G');
const scoopN = () => CONFIG.loader.scoop + E.scoopAdd * lv('G');
const slotCache = {};
function spoonSlots(cap) {   // vị trí từng viên trong thìa [dx, dy] so với điểm đáy-trái lòng thìa: hàng 6, 6, 6, 5, 4, 3 từ dưới lên, căn giữa
  if (slotCache[cap]) return slotCache[cap];
  const C = CONFIG.catapult, extra = Math.max(0, cap - C.rows.reduce((a, b) => a + b, 0)), rows = [];
  for (let i = 0; i < Math.ceil(extra / C.rowW); i++) rows.push(C.rowW);
  const out = [];
  rows.concat(C.rows).forEach((w, r) => { const off = Math.floor((C.rowW - w) / 2); for (let i = 0; i < w; i++) out.push([off + i, -r]); });
  return (slotCache[cap] = out.slice(0, cap));
}
// luật tô mục 6.3 cho một nhóm điểm (thìa, xẻng, bọc): không có điểm ngay trên -> d (hoặc e theo (x·7 + y·13) mod 9), ngay dưới đó -> c, sâu hơn -> b, ruby T
function codesFor(pts) {   // pts: [[x, y, ruby]]; trả mảng [mã, tự phát sáng]
  const occ = new Set(pts.map(p => p[0] + ',' + p[1]));
  return pts.map(([x, y, ruby]) => {
    if (ruby) return ['T', true];
    if (!occ.has(x + ',' + (y - 1))) return [(x * 7 + y * 13) % 9 === 0 ? 'e' : 'd', true];
    return [occ.has(x + ',' + (y - 2)) ? 'b' : 'c', false];
  });
}
function spoonPts(frame) {   // điểm màn hình của các viên đang nằm trong thìa ở khung frame của máy bắn đá
  const sp = CONFIG.catapult.spoon[frame], x0 = CONFIG.catapult.x + sp[0], y0 = CATY() + sp[1], sl = spoonSlots(spoonCap());
  return sim.cat.spoon.map((ruby, i) => [x0 + sl[i][0], y0 + sl[i][1], ruby]);
}
function loaderFree() { const Lo = sim.loader; return spoonCap() - sim.cat.spoon.length - Lo.carry.length - Lo.fly.length; }
function clumpCount() { let n = 0; for (const c of sim.clumps) n += c.stones.length; return n; }
function pileReserved() { const Lo = sim.loader; return gridCount(sim.pile) + clumpCount() + sim.cat.spoon.length + Lo.carry.length + Lo.fly.length; }
function canScoop() { return sim.cat.st === 'load' && gridCount(sim.heap) > 0 && loaderFree() > 0 && pileReserved() < CONFIG.pile.cap; }
const LOADER_CX = () => CONFIG.loader.x - CONFIG.anim.miner.boxDx, LOADER_CY = () => CONFIG.footY - CONFIG.anim.miner.boxRows + 1;
function bladePts(kind, list) {   // đá trên lưỡi xẻng: hàng 4 viên chồng lên nhau, bắt đầu từ ô blade[kind] của canvas thợ xúc
  const b = CONFIG.loader.blade[kind];
  return list.map((ruby, i) => [LOADER_CX() + b[0] + (i % 4), LOADER_CY() + b[1] - Math.floor(i / 4), ruby]);
}
function updateLoader(dt) {
  const Lo = sim.loader, LC = CONFIG.loader, F = LC.frames, tGrab = F[0], tRel = F[0] + F[1];
  for (let i = Lo.fly.length - 1; i >= 0; i--) { const f = Lo.fly[i]; f.t += dt; if (f.t >= LC.flightMs) { sim.cat.spoon.push(f.ruby); Lo.fly.splice(i, 1); } }
  if (Lo.where !== 'post') return;
  if (Lo.t < 0 && Lo.wantHome) { startYawn(Lo); return; }   // tới giờ về: chỉ rời đi giữa hai chu kỳ xúc
  if (Lo.t < 0 && canScoop()) Lo.t = 0;
  if (Lo.t < 0) return;
  const b = Lo.t; Lo.t += dt;
  if (b < tGrab && Lo.t >= tGrab) {   // hết khung cúi xúc: lưỡi xẻng đã lùa vào chân bãi, nhấc lên luôn các hạt gần nhất (ruby trước nếu ở gần)
    const H = sim.heap, n = Math.min(scoopN(), loaderFree());
    if (n > 0 && gridCount(H) > 0) {
      const near = gridNearest(H, LC.scoopAt[0], LC.scoopAt[1], Math.max(n, LC.rubyPick));
      const rk = near.slice(0, LC.rubyPick).find(k => H.c[k] === 2);
      let take = near.slice(0, n);
      if (rk !== undefined) take = [rk].concat(take.filter(k => k !== rk)).slice(0, n);
      for (const k of take) Lo.carry.push(gridTake(H, k) === 2);
    }
  }
  if (b < tRel && Lo.t >= tRel) {   // đầu khung hất: đá rời lưỡi xẻng, bay cung vào đúng chỗ của nó trong thìa
    const from = bladePts('throw', Lo.carry), sl = spoonSlots(spoonCap()), sp = CONFIG.catapult.spoon.load;
    Lo.carry.forEach((ruby, i) => {
      const slot = sl[sim.cat.spoon.length + Lo.fly.length];
      Lo.fly.push({ ruby, t: 0, x0: from[i][0], y0: from[i][1], x1: CONFIG.catapult.x + sp[0] + slot[0], y1: CATY() + sp[1] + slot[1] });
    });
    Lo.carry = [];
  }
  if (Lo.t >= LC.cycleMs) { Lo.t -= LC.cycleMs; if (!canScoop() || Lo.wantHome) Lo.t = -1; }
}
function updateCatapult(dt) {
  const C = CONFIG.catapult, K = sim.cat, Lo = sim.loader; K.t += dt;
  if (gridCount(sim.heap) === 0) K.emptyT += dt; else K.emptyT = 0;
  if (K.st === 'load') {
    const n = K.spoon.length;
    if (n > 0 && Lo.where === 'post' && Lo.t < 0 && !Lo.carry.length && !Lo.fly.length && gridCount(sim.pile) + n + clumpCount() <= CONFIG.pile.cap &&
        (n >= spoonCap() || K.emptyT >= C.emptyWaitMs)) { K.st = 'draw'; K.t = 0; }
  } else if (K.st === 'draw') { if (K.t >= C.drawMs) { K.st = 'fire'; K.t -= C.drawMs; launchClump(); } }
  else if (K.st === 'fire') { if (K.t >= C.fireMs) { K.st = 'reset'; K.t -= C.fireMs; } }
  else if (K.t >= C.resetMs) { K.st = 'load'; K.t = 0; }
}
// lúc vào trạng thái "bật": cả thìa rời đi thành một bọc, mỗi viên giữ chỗ trong đội hình và có điểm rơi riêng quanh pile.dropX
function launchClump() {
  const K = sim.cat, P = CONFIG.pile, G = sim.pile, pts = spoonPts('fire'), codes = codesFor(pts);
  const stones = pts.map(([x0, y0, ruby], i) => {
    const x1 = P.dropX + Math.round((R() * 2 - 1) * P.dropSpread), col = x1 - G.x0;
    return { ruby, x0, y0, x1, y1: G.y0 + colTop(G, col) - 1, code: codes[i][0], em: codes[i][1] };
  });
  sim.clumps.push({ t: 0, stones }); K.spoon = [];
}
function clumpPos(cl, s) {
  const C = CONFIG.catapult, k = Math.min(1, cl.t / C.flight);
  return [Math.round(s.x0 + (s.x1 - s.x0) * k), Math.round(s.y0 + (s.y1 - s.y0) * k - 4 * C.arc * k * (1 - k))];
}
function updateClumps(dt) {
  const C = CONFIG.catapult, G = sim.pile;
  for (let i = sim.clumps.length - 1; i >= 0; i--) {
    const cl = sim.clumps[i]; cl.t += dt;
    if (cl.t < C.flight) continue;
    for (const s of cl.stones) gridAdd(G, s.x1 - G.x0, s.ruby ? 2 : 1);   // mỗi viên thành một hạt của đống
    for (let k = 0; k < C.splash; k++) sim.parts.push({ x: cl.stones[0].x1, y: G.y0 + colTop(G, cl.stones[0].x1 - G.x0) - 1, vx: (PR() * 2 - 1) * 30, vy: -(15 + PR() * 20), g: 260, life: 300, rock: '4' });
    sim.clumps.splice(i, 1);
  }
}

// ---------------------------------------------------------------- thợ đào
function minerTimes() {
  const M = CONFIG.miner, cyc = mineCycle(), k = Math.min(1, cyc / (M.windup + M.strike + M.recover));
  return { cyc, w: M.windup * k, s: M.strike * k, r: M.recover * k };
}
// tắc chân vách: bãi + đá đang rơi đạt heap.cap thì mọi thợ đào ngừng bổ, xuống dưới heap.resume thì bổ tiếp
function updateWaiting() {
  const l = heapLoad(), H = CONFIG.heap;
  if (!sim.waiting && l >= H.cap) sim.waiting = true;
  else if (sim.waiting && l < H.resume) sim.waiting = false;
}
function updateMiners(dt) {
  const T = minerTimes();
  const M = CONFIG.miner;
  sim.miners.forEach(m => {
    if (m.where !== 'post') return;   // chỉ làm việc khi ở chỗ làm
    if (m.rest > 0) { m.rest -= dt; return; }
    if (m.back > 0) { m.backT = (m.backT || 0) + dt; if (m.backT >= 40) { m.backT = 0; m.back--; } }
    // tới giờ về: xong nhát cuốc dở (đang vung trước mốc chạm thì bổ nốt), đứng chờ bãi vơi coi như không có động tác dở
    if (m.wantHome && m.back === 0 && (sim.waiting || !sim.mining || m.t < 0 || m.t >= T.w + T.s + T.r)) { startYawn(m); return; }
    if (sim.waiting || !sim.mining) return;   // đồng hồ chu kỳ dừng trong lúc chờ
    const before = m.t; m.t += dt;
    if (before < T.w && m.t >= T.w) {
      const hx = M.hitX, hy = m.feet - M.hitUp;      // this miner's own strike point
      sim.flashes.push({ x: hx, y: hy, r: CONFIG.lights.impact.rPick, life: CONFIG.lights.impact.ms, age: 0, small: true });
      for (let k = 0; k < M.sparks; k++) spark(hx - 1, hy);
      damageWall(pickDmg(), hy); m.hits++;
    }
    if (m.t >= T.cyc) m.t -= T.cyc;
  });
}
function spark(x, y) { sim.parts.push({ x, y, vx: -(30 + PR() * 70), vy: -(20 + PR() * 60), g: 300, life: 220 + PR() * 160, spark: true }); }

// ---------------------------------------------------------------- thợ khuân, băng chuyền, lò
function pickX() { const G = sim.pile; for (let c = 0; c < G.cols; c++) if (colTop(G, c) < G.h) return G.x0 + c - 2; return CONFIG.pile.emptyPickX; }
function updateCarriers(dt) {
  const C = CONFIG.carrier, sp = carrySpeed() / 1000, G = sim.pile;
  const px = pickX(), target = px - (SPR.carrier_idle.w - 1);   // mép phải thân tại điểm lấy hàng
  const walkK = CONFIG.anim.carrier.walkScale ? carrySpeed() / C.speed : 1;   // bước chân theo tốc độ đi: không trượt chân
  for (const c of sim.carriers) {
    if (c.where !== 'post') continue;
    c.stT += dt;
    // tới giờ về (1b.7): đang đi tay không, đang chờ hoặc mới bắt đầu thì ngáp tại chỗ; đang nhấc hay mang hàng thì giao xong mới về
    if (c.wantHome && (c.st === 'start' || c.st === 'toPile' || c.st === 'wait')) { startYawn(c); continue; }
    if (c.st === 'start') { c.t -= dt; if (c.t <= 0) setSt(c, 'toPile'); continue; }
    if (c.st === 'toPile') {
      c.anim += dt; c.ph += dt * walkK; c.x += sp * dt;
      if (c.x >= target) { setSt(c, 'load'); c.t = C.loadMs; }
    } else if (c.st === 'load' || c.st === 'wait') {
      if (c.x < target - 1) { setSt(c, 'toPile'); continue; }
      c.t -= dt;
      if (c.t <= 0) {
        if (sim.carriersOn && gridCount(G) > 0) {   // setCarriers(false): không nhận mẻ mới; các hạt gần điểm lấy hàng nhất; có ruby trong 20 hạt gần nhất thì chỉ lấy 1 ruby
          const near = gridNearest(G, px, CONFIG.footY, Math.max(carryCap(), CONFIG.pile.rubyPick));
          const rk = near.slice(0, CONFIG.pile.rubyPick).find(k => G.c[k] === 2);
          if (rk !== undefined) { gridTake(G, rk); c.load = { n: 1, ruby: true }; }
          else { const take = near.slice(0, carryCap()); for (const k of take) gridTake(G, k); c.load = { n: take.length, ruby: false }; }
        }
        if (c.load) setSt(c, 'toBelt'); else if (c.wantHome) startYawn(c); else if (c.st !== 'wait') setSt(c, 'wait');
      }
    } else if (c.st === 'toBelt') {
      c.anim += dt; c.ph += dt * walkK; c.x -= sp * dt;
      if (c.x <= C.dropX) { c.x = C.dropX; beltPut(c.load.n, c.load.ruby); c.load = null; if (c.wantHome) { c.face = true; startYawn(c); } else setSt(c, 'toPile'); }
    }
  }
}
// gói việc lò mục 3: mẻ n viên thành n vật riêng {u, ruby}, viên thứ i lùi i × beltGap (u < 0: còn đang trượt khỏi khay, chưa vẽ)
// g: số mẻ (chỉ để gom nguồn sáng: một nguồn mỗi mẻ như trước gói việc, xem beltLights)
function beltPut(n, ruby) { const g = sim.beltBatch++; for (let i = 0; i < n; i++) sim.beltItems.push({ u: -i * CONFIG.payoff.beltGap, ruby: !!ruby, g }); }
// nguồn sáng vật trên băng: một nguồn cho mỗi mẻ, tại trung bình các viên đã hiện (u ≥ 0) của mẻ đó; mẻ chưa hiện viên nào thì không có.
// (một nguồn mỗi viên: đủ nâng cấp có tới ≈ 120 viên hiện trên băng cùng lúc, băng loá trắng xanh và vẽ vượt 6 ms)
function beltLights() {
  const m = new Map();
  for (const b of sim.beltItems) if (b.u >= 0) {
    const p = beltPos(b), o = m.get(b.g);
    if (o) { o.x += p.cx; o.y += p.sy - 2; o.k++; } else m.set(b.g, { x: p.cx, y: p.sy - 2, k: 1, ruby: b.ruby });
  }
  return [...m.values()].map(o => [Math.round(o.x / o.k), Math.round(o.y / o.k), o.ruby]);
}
function updateBelt(dt) {
  const hs = CONFIG.belt.speed * 40 / Math.hypot(40, 15) / 1000;
  for (let i = sim.beltItems.length - 1; i >= 0; i--) {
    const b = sim.beltItems[i]; b.u += hs * dt;
    if (b.u >= 38) { sim.beltItems.splice(i, 1); deliver(b.ruby); }
  }
}
// một viên vào lò tại t = sim.t: tiền (giữ phần lẻ), tiếng, nhún, lửa bùng, khói, số bay, pha lê bay, tia ruby (mục 3, 4)
function deliver(ruby) {
  const t = sim.t, P = CONFIG.payoff, FU = CONFIG.furnace;
  let add = 0;
  if (ruby) { state.rubies += 1; sim.delivered.r += 1; Sfx.ruby(t); sim.sfxLog.ruby++; }
  else {
    sim.delivered.n += 1;
    sim.valueAcc += crystalValue(); add = Math.floor(sim.valueAcc); sim.valueAcc -= add; state.crystals += add;
    Sfx.coin(1, t); sim.sfxLog.coin++;
  }
  if (ruby || t - sim.squashT >= P.squashGapMs) {   // nhịp nhún mới (ruby luôn nhún); khói cùng nhịp
    sim.squashT = t; sim.squashStarts++; Sfx.thud(t); sim.sfxLog.thud++;
    if (sim.puffs.length < P.puffMax) sim.puffs.push({ t0: t });
  }
  sim.fireFlashDur = sim.fireFlash = ruby ? 2 * FU.flashMs : FU.flashMs; sim.fireFlashT = t; sim.fireGlow = 0;
  if (ruby) { sim.batcher.add(1, t, true); sim.burstT = t; sim.rubyFlashT = t; return; }
  if (add > 0) {
    const had = sim.batcher.live(t).some(f => !f.ruby && f.bornMs === t);
    const now = sim.batcher.add(add, t, false).some(f => !f.ruby && f.bornMs === t);
    if (!had && now && sim.flies.length < P.flyMax) sim.flies.push({ t0: t });   // chỉ khi sinh số bay mới, không khi gộp
  }
}
// bộ đếm chạy số theo state khi tăng; khi giảm (mua nâng cấp) thay bộ đếm mới đứng ngay ở giá trị thật: không chạy lùi, không nảy (8.1, 1b.15)
function syncCounters() {
  const P = Payoff.RollingCounter;
  if (state.crystals < sim.cntC.target) sim.cntC = new P(state.crystals); else if (state.crystals !== sim.cntC.target) sim.cntC.set(state.crystals, sim.t);
  if (state.rubies < sim.cntR.target) sim.cntR = new P(state.rubies); else if (state.rubies !== sim.cntR.target) sim.cntR.set(state.rubies, sim.t);
}
// ---------------------------------------------------------------- mèo của mỏ (không ảnh hưởng mô phỏng)
// ngủ (đầu bên trái khi f = false) -> thỉnh thoảng vẩy tai, hoặc: dậy -> vươn vai -> ngồi -> liếm chân hoặc nhìn lên -> ngồi -> đi sang chỗ kia -> cuộn tròn -> ngủ
function kittyInit() { const K = CONFIG.kitty; return { cx: K.spots[0], spot: 0, st: 'sleep', t: 0, dur: (K.sleepS[0] + PR() * (K.sleepS[1] - K.sleepS[0])) * 1000, f: false, q: [], face: -1 }; }
function kittyLen(st) { return CONFIG.kitty.anims[st].reduce((a, b) => a + b, 0); }
function updateKitty(dt) {
  const K = CONFIG.kitty, k = sim.kitty || (sim.kitty = kittyInit()); k.t += dt;
  const rnd = r => (r[0] + PR() * (r[1] - r[0])) * 1000;
  if (k.st === 'sleep') {
    if (k.t < k.dur) return;
    const ph = SCHED.phaseAt(sim.t), nightish = ph === 'night' || ph === 'dusk';
    k.t = 0;
    if (nightish || PR() < K.earP) { k.st = 'ear'; return; }
    k.face = k.f ? 1 : -1;   // thức dậy quay mặt về phía đầu đang nằm
    k.q = ['stretch', 'sit', 'look', 'sit', 'walk', 'curl']; if (PR() < 0.5) k.q.splice(3, 0, 'look');
    k.st = 'wake'; return;
  }
  if (k.st === 'walk') {
    const tx = K.spots[k.spot], dir = Math.sign(tx - k.cx) || 1; k.face = dir;
    k.cx += dir * K.speed * dt / 1000;
    if ((tx - k.cx) * dir <= 0) { k.cx = tx; k.st = k.q.shift(); k.t = 0; }
    return;
  }
  if (k.t < kittyLen(k.st)) return;
  k.t = 0;
  if (k.st === 'ear') { k.st = 'sleep'; k.dur = rnd(K.napS); return; }
  if (k.st === 'curl') { k.f = k.face < 0; k.st = 'sleep'; k.dur = rnd(K.sleepS); return; }   // cuộn tròn xoay nửa vòng: đi sang phải thì nằm đầu bên trái
  const nx = k.q.shift(); k.st = nx;
  if (nx === 'walk') k.spot = 1 - k.spot;
}
function drawKitty(t) {
  const K = CONFIG.kitty, k = sim.kitty || (sim.kitty = kittyInit());
  let name, fr = 0, flip;
  if (k.st === 'sleep') { name = 'cat_sleep'; fr = Math.floor(t / CONFIG.home.catMs) % 2; flip = k.f; }
  else {
    name = K.sprite[k.st]; const A = K.anims[k.st]; let e = k.st === 'walk' ? k.t % kittyLen('walk') : k.t;
    while (fr < A.length - 1 && e >= A[fr]) { e -= A[fr]; fr++; }
    flip = k.st === 'ear' ? k.f : k.face < 0;   // các hình còn lại vẽ gốc quay mặt sang phải
  }
  const s = SPR[name]; actor(name, fr, Math.round(k.cx - s.w / 2), CONFIG.footY - s.h + 1, flip);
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
  { const P = CONFIG.payoff, t = sim.t;   // khói phụt và pha lê bay hết hạn theo sim.t
    sim.puffs = sim.puffs.filter(p => t - p.t0 < 4 * P.puffFrameMs);
    sim.flies = sim.flies.filter(f => t - f.t0 < P.flyMs); }
  const F = CONFIG.lights.fire;
  sim.fireNext -= dt;
  if (sim.fireNext <= 0) { sim.fireR = F.rs[Math.floor(PR() * F.rs.length)]; sim.fireNext = F.minMs + PR() * (F.maxMs - F.minMs); }
  if (sim.fireFlash > 0 && sim.fireFlashT !== sim.t) sim.fireFlash -= dt;   // bước giao tính là 0 ms đã bùng: đủ 150 ms, khung 0/1/2 mỗi khung 50 ms
  if (sim.fireGlow < 1e9) sim.fireGlow += dt;
  if (sim.shake > 0) sim.shake -= dt;
  if (sim.slide > 0) sim.slide -= dt;
  for (const k in sim.buyFlash) { sim.buyFlash[k] -= dt; if (sim.buyFlash[k] <= 0) delete sim.buyFlash[k]; }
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
  // lấp lánh chỉ còn trên phiến (đống không lấp lánh: luật tô mục 6.3 đứng yên theo vị trí hạt)
  f.slabT += dt;
  while (f.slabT >= X.sparkle.slabMs) { f.slabT -= X.sparkle.slabMs; const p = randomSlabCell(); if (p) f.sparkles.push({ x: p.x, y: p.y, age: 0, slab: true }); }
  for (let i = f.sparkles.length - 1; i >= 0; i--) { const p = f.sparkles[i]; p.age += dt; if (p.age >= 2 * X.sparkle.frameMs) f.sparkles.splice(i, 1); }
  updateEvents(dt);
}
// một ô còn lại ngẫu nhiên (dùng PR, giữ đúng 2 lần gọi PR để nhịp sự kiện môi trường không đổi); null nếu hết ô
function randomSlabCell() {
  const w = sim.wall, u = PR(); PR();
  const left = SLAB_N - w.removed; if (left <= 0) return null;
  let n = Math.floor(u * left);
  for (const k of SLAB_CELLS) if (w.cell[k] && n-- === 0) { const c = k % SLAB_W; return { x: slabDrawX() + c, y: (k - c) / SLAB_W }; }
  return null;
}
function tick() {
  sim.t += DT; sim.n++;
  if (sim.freeze > 0) { sim.freeze -= DT; return; }
  updateCrew(DT); updateGate(DT);
  wallGravity(); updateWaiting(); updateMiners(DT); updateStones(DT);
  const ft = sim.n % CONFIG.pile.rubyFloatSteps === 0;
  gridStep(sim.heap, ft); gridStep(sim.pile, ft);
  updateLoader(DT); updateCatapult(DT); updateClumps(DT); updateCarriers(DT); updateBelt(DT); updateFx(DT); updateKitty(DT);
  state.pile.amount = sim.pile.n; state.pile.rubies = sim.pile.r;
  syncCounters();
}
// đếm từng chặng (n viên thường, r viên ruby); delivered cộng dồn từ đầu game; walls = số lần khối được làm đầy (kể cả lần đầu)
function flow() {
  const w = sim.wall, rw = wallRubies(), z = () => ({ n: 0, r: 0 }), add = (o, ruby, k) => { if (ruby) o.r += k; else o.n += k; };
  const f = { wall: { n: SLAB_N - w.removed - rw, r: rw }, falling: z(), heap: { n: sim.heap.n, r: sim.heap.r }, shovel: z(), spoon: z(), clump: z(),
    pile: { n: sim.pile.n, r: sim.pile.r }, carried: z(), belt: z(), delivered: { n: sim.delivered.n, r: sim.delivered.r }, walls: sim.walls,
    injected: { n: sim.injected.n, r: sim.injected.r } };   // injected: số viên addBelt() thêm vào (không thuộc chặng nào; L1 cộng vào tổng phải có)
  for (const p of sim.stones) add(f.falling, p.ruby, 1);
  for (const r of sim.loader.carry) add(f.shovel, r, 1);
  for (const q of sim.loader.fly) add(f.shovel, q.ruby, 1);
  for (const r of sim.cat.spoon) add(f.spoon, r, 1);
  for (const cl of sim.clumps) for (const s of cl.stones) add(f.clump, s.ruby, 1);
  for (const c of sim.carriers) if (c.load) add(f.carried, c.load.ruby, c.load.n);
  for (const b of sim.beltItems) add(f.belt, b.ruby, 1);
  return f;
}

// canvas phiến 20x144 + bản sáng hơn một bậc (dải bóng) + lớp tự phát sáng + pháp tuyến, vẽ lại ở mọi khung có ô đổi (pháp tuyến cách ≥ nrmMs)
const slabC = makeCanvas(SLAB_W, SLAB_H), SLAB_BRIGHT = makeCanvas(SLAB_W, SLAB_H), slabEm = makeCanvas(SLAB_W, SLAB_H), slabNrm = makeCanvas(SLAB_W, SLAB_H);
const SLAB_IMG = [slabC, SLAB_BRIGHT, slabEm, slabNrm].map(c => { const g = c.getContext('2d'); return [g, g.createImageData(SLAB_W, SLAB_H)]; });
const CODE_RGB = {}, CODE_UP = { b: 'c', c: 'd', d: 'e' };
for (const ch in PAL) CODE_RGB[ch] = hexRGB(PAL[ch]);
function normalAt(op, i, j, out) {   // cùng thuật toán 5x5 của normalCanvas
  let sx = 0, sy = 0, n = 0;
  for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) if (!op(i + u, j + v)) { sx += u; sy += v; n++; }
  let nx = 0, ny = 0;
  if (n > 0) { const mx = sx / n, my = sy / n, l = Math.hypot(mx, my); if (l > 1e-6) { nx = mx / l; ny = my / l; } }
  out[0] = Math.round(128 + 127 * nx); out[1] = Math.round(128 + 127 * ny);
}
const NRM_TMP = [0, 0];
function redrawSlab(nrm) {
  const w = sim.wall, a = w.cell; w.dirty = false;
  const [dA, dB, dE, dN] = SLAB_IMG.map(x => x[1].data), emit = SPR.slab.emit;
  dA.fill(0); dB.fill(0); dE.fill(0); if (nrm) dN.fill(0);
  const op = (i, j) => i >= 0 && j >= 0 && i < SLAB_W && j < SLAB_H && a[j * SLAB_W + i] !== 0;
  for (let j = 0; j < SLAB_H; j++) {
    let first = true;
    for (let i = 0; i < SLAB_W; i++) {
      const k = j * SLAB_W + i; if (!a[k]) continue;
      const ch = String.fromCharCode(a[k]), ruby = ch === 'T';
      // ô đầu tiên của mỗi hàng: mã e tự phát sáng (mặt pha lê lộ ra), trừ ruby
      const code = ruby ? 'T' : (first ? 'e' : ch), em = ruby || first || emit.indexOf(ch) >= 0; first = false;
      const q = k * 4, c0 = CODE_RGB[code], c1 = CODE_RGB[CODE_UP[code] || code];
      dA[q] = c0[0]; dA[q + 1] = c0[1]; dA[q + 2] = c0[2]; dA[q + 3] = 255;
      dB[q] = c1[0]; dB[q + 1] = c1[1]; dB[q + 2] = c1[2]; dB[q + 3] = 255;
      if (em) { dE[q] = c0[0]; dE[q + 1] = c0[1]; dE[q + 2] = c0[2]; dE[q + 3] = 255; }
      if (nrm) { normalAt(op, i, j, NRM_TMP); dN[q] = NRM_TMP[0]; dN[q + 1] = NRM_TMP[1]; dN[q + 2] = 255; dN[q + 3] = 255; }
    }
  }
  SLAB_IMG.forEach(([g, id], n) => { if (n < 3 || nrm) g.putImageData(id, 0, 0); });
}
// lưới hạt -> 3 canvas: màu (lớp chịu ánh sáng), tự phát sáng (hạt mặt và ruby), pháp tuyến (cách ≥ nrmMs)
function redrawGrid(g, nrm) {
  const C = g.cols, a = g.c; g.dirty = false;
  const [dA, dE, dN] = g.cv.map(x => x[2].data);
  dA.fill(0); dE.fill(0); if (nrm) dN.fill(0);
  const op = (i, j) => i >= 0 && i < C && (j >= g.h || (j >= 0 && a[j * C + i] !== 0));   // dưới lưới là mặt đất
  for (let k = 0; k < a.length; k++) {
    const v = a[k]; if (!v) continue;
    const col = k % C, row = (k - col) / C, x = g.x0 + col, y = g.y0 + row;
    let code, em = false;
    if (v === 2) { code = 'T'; em = true; }
    else { const top = row === 0 || !a[k - C], h = hash2(x, y) % 5; code = top ? (g.slots ? 'c' : (h === 0 ? 'd' : 'c')) : (h === 0 ? 'a' : h === 1 && !g.slots ? 'c' : 'b'); }
    const q = k * 4, c0 = CODE_RGB[code];
    dA[q] = c0[0]; dA[q + 1] = c0[1]; dA[q + 2] = c0[2]; dA[q + 3] = 255;
    if (em) { dE[q] = c0[0]; dE[q + 1] = c0[1]; dE[q + 2] = c0[2]; dE[q + 3] = 255; }
    if (nrm) { normalAt(op, col, row, NRM_TMP); dN[q] = NRM_TMP[0]; dN[q + 1] = NRM_TMP[1]; dN[q + 2] = 255; dN[q + 3] = 255; }
  }
  g.cv.forEach(([cv, x, id], n) => { if (n < 2 || nrm) x.putImageData(id, 0, 0); });
  if (g.gems) { g.rub = []; if (g.r > 0) for (let k = 0; k < a.length; k++) if (a[k] === 2) g.rub.push([g.x0 + k % C, g.y0 + Math.floor(k / C)]); }
  if (g.slots) {   // hình mảnh pha lê như đống cũ: chỉ hiện ở chỗ có hạt thật (tâm mảnh và ô dưới tâm đều có hạt)
    const vis = g.slots.filter(sl => a[sl.r * C + sl.c] && (sl.r + 2 >= g.h || a[(sl.r + 2) * C + sl.c]));
    // giữ mảng cũ nếu danh sách mảnh không đổi: drawShards chỉ vẽ lại 3 canvas đệm khi mảnh thật sự đổi (đỡ vẽ lại hàng trăm mảnh mỗi khung)
    if (!(g.vis && g.vis.length === vis.length && vis.every((v, i) => v === g.vis[i]))) g.vis = vis;
  }
}
function makeSlots(g, per) {   // vị trí mảnh cố định theo hạt giống (không rút R): 1 mảnh / per ô, cỡ 3-5, vẽ từ trên xuống
  const out = [], n = Math.floor(g.cols * g.h / per);
  // 8.4: mỗi vị trí chọn cố định một trong ba biến thể cùng cỡ theo băm của chỉ số vị trí (shardN, shardN_b, shardN_c)
  for (let i = 0; i < n; i++) { const h = hash2(i, 7919), sz = 3 + i % 3; out.push({ c: h % g.cols, r: (h >>> 10) % g.h, sz, spr: 'shard' + sz + ['', '_b', '_c'][hash2(i, 104729) % 3] }); }
  out.sort((p, q) => p.r - q.r || p.c - q.c); return out;
}
function drawShards(g) {
  if (g.slots) {   // các mảnh vẽ sẵn vào 3 canvas đệm (màu, pháp tuyến, tự phát sáng), chỉ vẽ lại khi danh sách mảnh đổi: mỗi khung chỉ còn 3 lần blit
    const PAD = 3;
    if (!g.sh) g.sh = [0, 1, 2].map(() => { const cv = makeCanvas(g.cols + 2 * PAD, g.h + 2 * PAD); return [cv, cv.getContext('2d')]; });
    if (g.shFor !== g.vis) {
      g.shFor = g.vis; g.sh.forEach(([cv, x]) => x.clearRect(0, 0, cv.width, cv.height));
      for (const sl of g.vis) {
        const sp = SPR[sl.spr], x = PAD + sl.c - (sl.sz >> 1), y = PAD + Math.min(sl.r - (sl.sz >> 1), g.h - sl.sz);
        g.sh[0][1].drawImage(sp.f[0], x, y); g.sh[1][1].drawImage(sprNormal(sp, 0, false), x, y);
        if (sp.em && sp.em[0].any) g.sh[2][1].drawImage(sp.em[0], x, y);
      }
    }
    blit(A, g.sh[0][0], g.x0 - PAD, g.y0 - PAD);
    if (lightMode === 'new') blit(NCX, g.sh[1][0], g.x0 - PAD, g.y0 - PAD);
    emitList.push([g.sh[2][0], g.x0 - PAD, g.y0 - PAD]);
  }
  for (const [x, y] of g.rub) spr('ruby', 0, x - 2, Math.min(y - 2, CONFIG.footY - SPR.ruby.h + 1));
}
function drawGrid(g, nrmMs) {
  const nrm = g.nrmDirty && sim.t - g.nrmT >= nrmMs;
  if (g.dirty || nrm) redrawGrid(g, nrm);
  if (nrm) { g.nrmDirty = false; g.nrmT = sim.t; }
  blit(A, g.cv[0][0], g.x0, g.y0);
  if (lightMode === 'new') blit(NCX, g.cv[2][0], g.x0, g.y0);
  emitList.push([g.cv[1][0], g.x0, g.y0]);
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
  const out = [], Lt = CONFIG.lights, t = sim.t, pl = pileLight();
  const add = (x, y, r, c, kind) => out.push([x, y, r, c, kind, 1]);
  add(Lt.fire.x, Lt.fire.y, sim.fireR + (sim.fireFlash > 0 ? CONFIG.furnace.flashR : 0), Lt.fire.c, 'fire');
  const wr = Lt.wall.rs[Math.floor(t / Lt.wall.ms) % Lt.wall.rs.length];
  for (const [x, y] of Lt.wall.pts) add(x, y, wr, Lt.wall.c, 'wall');
  if (pl) add(pl.x, pl.y, Math.round(pl.r), Lt.pile.c, 'pile');
  const rr = Lt.ruby.rs[Math.floor(t / Lt.ruby.ms) % Lt.ruby.rs.length];
  for (const [x, y] of pileRubies()) add(x, y, rr, Lt.ruby.c, 'ruby');
  for (const [x, y] of BG_CRYSTALS) add(x, y, Lt.bgcrystal.r, Lt.bgcrystal.c, 'bgcrystal');
  const lr = Lt.lantern.rs[Math.floor(t / Lt.lantern.ms) % Lt.lantern.rs.length];
  for (const [x, y] of CONFIG.lanterns) add(x, y, lr, Lt.lantern.c, 'lantern');
  const AC = CONFIG.anim.carrier;
  for (const c of sim.carriers) if (!inDoor(c)) add(Math.round(c.x) + AC.lightDx, AC.lanes[c.i % 2] - AC.lightUp, Lt.actor.r, Lt.actor.c, 'actor');
  for (const [x, y] of walkerLights()) add(x, y, Lt.actor.r, Lt.actor.c, 'actor');
  const H = Lt.headlamp;
  for (const [x, y] of headlamps()) add(x, y, H.r, H.c, 'headlamp');
  for (const c of sim.carriers) if (c.load) add(Math.round(c.x) + AC.carryDx, AC.lanes[c.i % 2] - AC.carryUp, Lt.carry.r, c.load.ruby ? Lt.carry.cRuby : Lt.carry.c, 'carry');
  for (const [x, y, ruby] of beltLights()) add(x, y, Lt.carry.r, ruby ? Lt.carry.cRuby : Lt.carry.c, 'carry');
  const rf = rubyFlash(); if (rf) out.push(rf);
  for (const f of sim.flashes) if (!f.small && f.age < f.life) add(f.x, f.y, f.r, Lt.impact.c, 'impact');
  return out;
}
// đèn mũ: điểm mã H của khung đang vẽ (lật gương thì lật cột); thợ trong nhà không có
function headlamps() {
  const out = [];
  for (const m of sim.miners) if (!inDoor(m)) {
    const p = minerPose(m), s = SPR[p.name], q = s.lamp[p.fr]; if (!q) continue;
    out.push([p.cx + (p.flip ? s.w - 1 - q[0] : q[0]), p.cy + q[1]]);
  }
  return out;
}
// nguồn sáng nhân vật cho thợ đào và thợ xúc đang ra, ngáp, về (như thợ khuân: tâm thân, cao lightUp trên chân)
function walkerLights() {
  const AC = CONFIG.anim.carrier;
  return sim.miners.concat([sim.loader]).filter(w => !inDoor(w) && (w.where === 'out' || w.where === 'yawn' || w.where === 'back')).map(w => [Math.round(w.px), Math.round(w.py) - AC.lightUp]);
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
    out.push({ x: Math.round(h[0] + A.ax * Math.sin(t / A.tx + q)), y: Math.round(h[1] + A.ay * Math.sin(t / A.ty + 2 * q)), i: A.i * (1 + CONFIG.light2.night.firefly * nightK()) * Math.max(0, Math.sin(TAU * t / A.T + q)) });
  }
  const nk = nightK();   // đom đóm chỉ ra ban đêm, quanh cửa nhà và trên đống
  if (nk > 0) A.nightHomes.forEach((h, q) => out.push({ x: Math.round(h[0] + A.ax * Math.sin(t / (A.tx + 0.4 * q) + 3 * q)), y: Math.round(h[1] + A.ay * Math.sin(t / (A.ty + 0.3 * q) + q)), i: A.i * 2 * nk * Math.max(0, Math.sin(TAU * t / (A.T + 0.5 * q) + 2 * q)) }));
  return out;
}
// 0 ban ngày, 1 giữa đêm (theo lịch làm việc); dùng cho không khí ban đêm
function nightK() { const l = SCHED.light(sim.t), n = SCHED.config.nightLight; return Math.max(0, Math.min(1, (1 - l) / (1 - n))); }
function wallGlintMul() {
  const G = CONFIG.ambience.glint; let m = 0;
  for (const g of sim.ev.glints) if (g.age < G.ms) m = Math.max(m, G.wallMul * Math.sin(Math.PI * g.age / G.ms));
  return 1 + m;
}
function collectLights2() {
  const out = [], S = CONFIG.light2.sources, Lt = CONFIG.lights, t = sim.t / 1000, pl = pileLight();
  const add = (x, y, r, c, kind, i, base) => { const o = [x, y, r, c, kind, i]; if (base !== undefined) o.push(base); out.push(o); };
  const base = fireBase(t), ga = sim.fireGlow;
  add(Lt.fire.x, Lt.fire.y, S.fire.r, S.fire.c, 'fire', base * (ga < S.fire.flashMs ? 1 + S.fire.flash * Math.sin(Math.PI * ga / S.fire.flashMs) : 1), base);
  const gm = wallGlintMul(), EL = CONFIG.erode.lightMin, left = EL + (1 - EL) * (SLAB_N - sim.wall.removed) / SLAB_N;   // đèn vách theo lượng pha lê còn lại
  Lt.wall.pts.forEach(([x, y], k) => add(x, y, S.wall.r, S.wall.c, 'wall', S.wall.i * (1 + S.wall.amp * Math.sin(TAU * t / S.wall.T + 2 * k)) * gm * left));
  if (pl) add(pl.x, pl.y, Math.round(pl.r), S.pile.c, 'pile', S.pile.i);
  const ri_ = S.ruby.i * (1 + S.ruby.amp * Math.sin(TAU * t / S.ruby.T));
  for (const [x, y] of pileRubies()) add(x, y, S.ruby.r, S.ruby.c, 'ruby', ri_);
  BG_CRYSTALS.forEach(([x, y], m) => add(x, y, S.bgcrystal.r, S.bgcrystal.c, 'bgcrystal', S.bgcrystal.i * (1 + S.bgcrystal.amp * Math.sin(TAU * t / S.bgcrystal.T[m]))));
  CONFIG.lanterns.forEach(([x, y], j) => add(x + lanternSway(j), y, S.lantern.r, S.lantern.c, 'lantern', S.lantern.i * (1 + CONFIG.light2.night.lantern * nightK()) * (1 + S.lantern.amp * nz(S.lantern.f * t + 10 * j))));
  { const SG = CONFIG.light2.sign; add(SG.x, SG.y, SG.r, S.lantern.c, 'sign', SG.i); }   // đèn nhỏ rọi biển chiếc giường và chuông
  const AC = CONFIG.anim.carrier;
  for (const c of sim.carriers) if (!inDoor(c)) add(Math.round(c.x) + AC.lightDx, AC.lanes[c.i % 2] - AC.lightUp, S.actor.r, S.actor.c, 'actor', S.actor.i);
  for (const [x, y] of walkerLights()) add(x, y, S.actor.r, S.actor.c, 'actor', S.actor.i);
  for (const [x, y] of headlamps()) add(x, y, S.headlamp.r, S.headlamp.c, 'headlamp', S.headlamp.i);
  for (const c of sim.carriers) if (c.load) add(Math.round(c.x) + AC.carryDx, AC.lanes[c.i % 2] - AC.carryUp, S.carry.r, c.load.ruby ? Lt.carry.cRuby : Lt.carry.c, 'carry', S.carry.i);
  for (const [x, y, ruby] of beltLights()) add(x, y, S.carry.r, ruby ? Lt.carry.cRuby : Lt.carry.c, 'carry', S.carry.i);
  const rf = rubyFlash(); if (rf) out.push(rf);
  for (const f of sim.flashes) if (!f.small) {
    const D = S.impact; if (f.age >= D.ms) continue;
    add(f.x, f.y, D.r, D.c, 'impact', D.i * Math.pow(1 - f.age / D.ms, 2));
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
const AMB_FULL = [0, 1, 2].map(j => { const a = new Float32Array(NPX); for (let y = 0; y < SH; y++) a.fill(AMB[j][y], y * W, (y + 1) * W); return a; });
const invCache = {};
function invMap(r) {   // 1 / khoảng cách tới tâm (0 ở tâm), tính sẵn một lần cho mỗi bán kính
  if (invCache[r]) return invCache[r];
  const n = 2 * r + 1, m = new Float32Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const d = Math.hypot(i - r, j - r); m[j * n + i] = d > 0 ? 1 / d : 0; }
  return (invCache[r] = m);
}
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
// vỏ lò không bị chính ngọn lửa bên trong rọi phẳng: trong vùng hình lò, ánh lửa chỉ còn selfK để giữ sáng tối đã vẽ sẵn trên sprite
const FURN_MASKS = {}; let furnNow = ['furnace', 0, 0];   // [sprite, khung, độ dời y] của lò đang vẽ ở khung hình này
function furnMask() {
  const key = furnNow.join(','); if (FURN_MASKS[key]) return FURN_MASKS[key];
  const F = CONFIG.furnace, sp = SPR[furnNow[0]], rows = sp.rows[furnNow[1]], m = new Uint8Array(NPX);
  for (let j = 0; j < sp.h; j++) for (let i = 0; i < sp.w; i++) if (rows[j][i] !== '.') {
    const x = F.x + i, y = F.y + furnNow[2] + j; if (x >= 0 && x < W && y >= 0 && y < SH) m[y * W + x] = 1;
  }
  return (FURN_MASKS[key] = m);
}
function lightNew(lights) {
  const L2 = CONFIG.light2, ad = A.getImageData(0, 0, W, SH).data, nd = NCX.getImageData(0, 0, W, SH).data;
  for (let k = 0, q = 0; k < NPX; k++, q += 4) {
    const r = nd[q], g = nd[q + 1];
    if (r === 128 && g === 128) NF[k] = 0; else { NF[k] = 1; NX[k] = (r - 128) / 127; NY[k] = (g - 128) / 127; }
  }
  { const nk = nightK(), N = L2.night;
    if (nk <= 0) { Lr.set(AMB_FULL[0]); Lg.set(AMB_FULL[1]); Lb.set(AMB_FULL[2]); }
    else { const fr = 1 - N.ambR * nk, fg = 1 - N.ambG * nk, fb = 1 - N.ambB * nk; for (let y = 0, o = 0; y < SH; y++, o += W) { Lr.fill(AMB[0][y] * fr, o, o + W); Lg.fill(AMB[1][y] * fg, o, o + W); Lb.fill(AMB[2][y] * fb, o, o + W); } } }   // môi trường theo hàng y, chép sẵn cả khung (nhanh hơn vòng lặp từng điểm)
  Hr.fill(0); Hg.fill(0); Hb.fill(0);
  const HZ = L2.hazeKinds, KM = L2.massK, M0 = L2.massMin, M1 = L2.massMax;
  for (const Lt of lights) {
    const x = Math.round(Lt[0]), y = Math.round(Lt[1]), r = Lt[2], i = Lt[5];
    if (!(i > 0) || r < 1) continue;
    const col = rgb01(Lt[3]), cr = col[0] * i, cg = col[1] * i, cb = col[2] * i, hz = HZ.indexOf(Lt[4]) >= 0;
    const m = attMap(r), iv = invMap(r), n = 2 * r + 1, self = Lt[4] === 'fire' ? furnMask() : null, selfK = L2.selfK;
    const y0 = Math.max(0, y - r), y1 = Math.min(SH - 1, y + r), x0 = Math.max(0, x - r), x1 = Math.min(W - 1, x + r);
    for (let yy = y0; yy <= y1; yy++) {
      let mi = (yy - y + r) * n + (x0 - x + r), k = yy * W + x0;
      for (let xx = x0; xx <= x1; xx++, mi++, k++) {
        const a = m[mi]; if (a === 0) continue;
        let f = a;
        if (self && self[k]) f *= selfK;
        if (NF[k]) {   // 1/d tính sẵn theo bán kính (cùng công thức, bỏ căn và phép chia mỗi điểm)
          const id = iv[mi];
          if (id > 0) { let q = 1 + KM * (NX[k] * (x - xx) + NY[k] * (y - yy)) * id; q = q < M0 ? M0 : (q > M1 ? M1 : q); f *= q; }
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
    if (e[3] === 'cut') { if (ctx === EC) { ctx.globalCompositeOperation = 'destination-out'; ctx.drawImage(img, x + sx, y + sy); ctx.globalCompositeOperation = 'source-over'; } }
    else if (typeof img === 'string') { ctx.fillStyle = img; ctx.fillRect(x + sx, y + sy, 1, 1); }
    else if (e.length > 3) ctx.drawImage(img, e[3], e[4], e[5], e[6], x + sx, y + sy, e[5], e[6]);
    else ctx.drawImage(img, x + sx, y + sy);
  }
}
// nguồn sáng đống: tâm khối lượng x của các hạt, mặt đống tại đó − 2; bán kính 28 + 20·min(1, số hạt / 2000); đống rỗng: không có
function pileLight() {
  const G = sim.pile, n = gridCount(G); if (!n) return null;
  let sx = 0; for (let k = 0; k < G.c.length; k++) if (G.c[k]) sx += k % G.cols;
  const col = Math.round(sx / n), S = CONFIG.light2.sources.pile;
  return { x: G.x0 + col, y: G.y0 + colTop(G, col) - 2, r: S.r0 + S.rK * Math.min(1, n / CONFIG.pile.cap) };
}
function pileRubies() {   // toạ độ các hạt ruby của đống (tối đa 6)
  const G = sim.pile, out = []; if (!G.r) return out;
  for (let k = 0; k < G.c.length && out.length < 6; k++) if (G.c[k] === 2) { const col = k % G.cols; out.push([G.x0 + col, G.y0 + (k - col) / G.cols]); }
  return out;
}
// vị trí vật trên băng: cx = cột tâm ngang, sy = hàng mặt băng tại cột đó (đáy sprite nằm ở sy − 1)
function beltPos(b) {
  const x = CONFIG.belt.x + 39 - b.u, col = Math.max(0, Math.min(39, Math.round(x - CONFIG.belt.x)));
  return { cx: Math.round(x), sy: CONFIG.belt.y + BELT_TOP[col] };
}
// tia ruby ở miệng lò: nguồn sáng mã T, cường độ giảm tuyến tính về 0 trong rubyFlashMs (cả 'new' và 'old')
function rubyFlash() {
  const P = CONFIG.payoff, a = sim.t - sim.rubyFlashT;
  if (a < 0 || a >= P.rubyFlashMs) return null;
  return [P.burstAt[0], P.burstAt[1], P.rubyFlashR, PAL.T, 'rubyflash', P.rubyFlashI * (1 - a / P.rubyFlashMs)];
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
  for (const c of sim.carriers) if (!inDoor(c)) px(A, g, Math.round(c.x) + 1, SHd.y, SPR.carrier_idle.w - 2, 1);
  for (const m of sim.miners) {
    if (inDoor(m) || m.climb) continue;   // đang leo thang: chân không chạm sàn
    const p = minerPose(m), bw = CONFIG.anim.miner.bodyW;   // bóng theo bề ngang thân (7) trừ 2, bắt đầu từ mép trái thân + 1
    px(A, p.feet === CONFIG.footY ? g : PAL[SHd.plank], p.x + 1, p.feet + 1, bw - 2, 1);
  }
  px(A, g, CONFIG.catapult.x + 1, SHd.y, SPR.catapult.w - 2, 1);
  if (!inDoor(sim.loader)) px(A, g, (sim.loader.where === 'post' ? CONFIG.loader.x : Math.round(sim.loader.px) - 3) + 1, SHd.y, CONFIG.anim.miner.bodyW - 2, 1);
  for (const [lx, ly] of CONFIG.lanterns) px(A, g, lx - LANTERN_LAMP[0] + 1, SHd.y, SPR.lantern.w - 2, 1);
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
  // vách: khối điểm ảnh có trọng lực; phiến và đá dịch trái theo shift = cMin
  const w = sim.wall, nrmDue = w.nrmDirty && t - w.nrmT >= CONFIG.erode.nrmMs;
  if (w.dirty || nrmDue) redrawSlab(nrmDue);
  if (nrmDue) { w.nrmDirty = false; w.nrmT = t; }
  spr('rock', 0, CONFIG.wall.rockX - w.shift, 0);
  const sx0 = slabDrawX() + slideX();
  blit(A, slabC, sx0, 0);
  if (NEW) blit(NCX, slabNrm, sx0, 0);
  emitList.push([slabEm, sx0, 0]);
  // ruby trong vách: mỗi ô ruby (1 viên thật) vẽ thành một viên đá quý 7x6 nằm trong pha lê, thỉnh thoảng loé sáng
  { const a = w.cell, G = SPR.ruby_gem;
    for (let k = 0; k < a.length; k++) if (a[k] === CH_T) {
      const col = k % SLAB_W, row = (k - col) / SLAB_W, gx = sx0 + Math.max(0, Math.min(SLAB_W - G.w, col - 2)), gy = Math.max(0, Math.min(143 - G.h + 1, row - 2));
      spr('ruby_gem', 0, gx, gy);
      const gt = (t + k * 137) % 2600; if (gt < 300) { const big = gt >= 100 && gt < 200; spr('star', big ? 1 : 0, gx - (big ? 3 : 2), gy - (big ? 3 : 2)); }
    } }
  const sh = CONFIG.fx.sheen, sk = t % sh.everyMs;
  if (sk < sh.ms) {   // sheen: a 6px diagonal band slides down the slab, one step brighter (chỉ trên ô còn lại)
    const yb = Math.round((143 + sh.h + 10) * sk / sh.ms) - sh.h;
    for (let i = 1; i < 19; i++) {
      const y0 = Math.max(0, yb - (i >> 1)), y1 = Math.min(143, yb - (i >> 1) + sh.h - 1);
      if (y1 >= y0) emitList.push([SLAB_BRIGHT, sx0 + i, y0, i, y0, 1, y1 - y0 + 1]);
    }
  }
  drawHome();
  // furnace
  const F = CONFIG.furnace, P = CONFIG.payoff;
  // lò nhún (gói việc lò 4.2): khung lún rồi khung bật, cao 50 nên vẽ tại F.y − 2 (đáy trùng đáy lò thường)
  const sq = squashPhase(), dy = sq === 'squash' ? P.partDy[0] : sq === 'stretch' ? P.partDy[1] : 0;
  furnNow = sq === 'none' ? ['furnace', 0, 0] : ['furnace_squash', sq === 'squash' ? 0 : 1, -2];
  spr(furnNow[0], furnNow[1], F.x, F.y + furnNow[2]);
  if (sim.fireFlash > 0) {   // lửa bùng 4.3: căn giữa đáy với ngọn lửa 8x8
    const fr = Math.max(0, Math.min(P.flashFrames - 1, Math.floor((sim.fireFlashDur - sim.fireFlash) / P.flashFrameMs)));
    spr('fire_flash', fr, F.x + F.fireAt[0] - 2, F.y + F.fireAt[1] - 4 + dy);
  } else spr('fire', Math.floor(t / 110) % 3, F.x + F.fireAt[0], F.y + F.fireAt[1] + dy);
  const X = CONFIG.fx;
  for (const p of sim.fx.smoke) { const k = Math.min(2, Math.floor(p.age / X.smoke.growMs)), s = SPR['smoke' + k]; spr('smoke' + k, 0, Math.round(p.x) - (s.w >> 1), Math.round(p.y) - s.h + 1); }
  for (const p of sim.puffs) {   // cụm khói 4.4: giữa đáy tại đỉnh ống khói, mỗi khung bay lên 1 điểm
    const k = Math.min(3, Math.floor((t - p.t0) / P.puffFrameMs));
    spr('puff', k, F.chimney[0] - 4, F.chimney[1] - 7 - k);
  }
  const gf = Math.floor(t / 150) % 4;
  spr('gear9', gf, F.x + F.gearA[0], F.y + F.gearA[1] + dy);
  spr('gear9', (4 - gf) % 4, F.x + F.gearB[0], F.y + F.gearB[1] + dy);   // same gear, frames reversed: turns the other way
  drawKitty(t);   // mèo ngủ tựa mặt trước bệ lò (sau lò, trước thợ)
  // belt + items: từng viên (shard3 hoặc ruby 5x5), đáy trên mặt băng, tâm ngang tại cx; u < 0 chưa vẽ
  spr('belt', Math.floor(t / 100) % 2, CONFIG.belt.x, CONFIG.belt.y);
  { const seen = new Set();   // hai viên cùng điểm vẽ cho cùng điểm ảnh: vẽ một lần (đủ nâng cấp ≈ 3 viên mỗi cột băng)
    for (const b of sim.beltItems) if (b.u >= 0) {
      const p = beltPos(b), key = p.cx * 2 + (b.ruby ? 1 : 0); if (seen.has(key)) continue; seen.add(key);
      const s = SPR[b.ruby ? 'ruby' : 'shard3']; spr(s.name, 0, p.cx - (s.w >> 1), p.sy - s.h);
    } }
  { const ba = t - sim.burstT;   // tia ruby 4.8 tại miệng lò, lớp tự phát sáng
    if (ba >= 0 && ba < 4 * P.burstFrameMs) spr('ruby_burst', Math.floor(ba / P.burstFrameMs), P.burstAt[0] - 5, P.burstAt[1] - 5); }
  // đống giữa hang: từng hạt thật (lưới 100x60)
  drawGrid(sim.pile, CONFIG.pile.nrmMs); drawShards(sim.pile);
  // bãi chân vách: vẽ trước thợ xúc và thợ đào để không ai bị đá che
  drawGrid(sim.heap, CONFIG.pile.nrmMs); drawShards(sim.heap);
  // thợ xúc (sau máy bắn đá: lưỡi xẻng lúc hất khuất sau thìa), máy bắn đá, đá trong thìa, đá đang bay vào thìa, bọc đá
  const lp = loaderPose();
  if (sim.loader.where === 'post') actor(lp.name, lp.fr, lp.cx, lp.cy);
  const C = CONFIG.catapult, K = sim.cat;
  spr('catapult', CAT_FRAME[K.st], C.x, CATY());
  if (K.st === 'load' || K.st === 'draw') stonePts(spoonPts(K.st));
  if (sim.loader.carry.length) stonePts(bladePts('lift', sim.loader.carry));
  if (sim.loader.fly.length) {
    const LC = CONFIG.loader;
    stonePts(sim.loader.fly.map(f => { const k = Math.min(1, f.t / LC.flightMs); return [Math.round(f.x0 + (f.x1 - f.x0) * k), Math.round(f.y0 + (f.y1 - f.y0) * k - 4 * LC.arc * k * (1 - k)), f.ruby]; }));
  }
  for (const cl of sim.clumps) for (const s of cl.stones) { const [x, y] = clumpPos(cl, s); if (s.em) emitPx(PAL[s.code], x, y); else px(A, PAL[s.code], x, y); }
  for (const cl of sim.clumps) for (const s of cl.stones) if (s.ruby) { const [x, y] = clumpPos(cl, s); spr('ruby', 0, x - 2, y - 2); }
  // miners (far from the wall first): chỗ sau (biến thể B) rồi chỗ trước (biến thể A)
  const order = sim.miners.filter(m => m.where === 'post').sort((a, b) => a.x0 - b.x0 || a.i - b.i);
  for (const mm of order) { const p = minerPose(mm); actor(p.name, p.fr, p.cx, p.cy, false, p.varB); }
  // gói việc nhà thợ 1b.5: thợ đào và thợ xúc đang ra, ngáp, về vẽ sau đống, bãi, máy bắn đá, thợ xúc và thợ đang làm, trước đá đang rơi
  for (const mm of sim.miners) if (mm.where !== 'post' && !inDoor(mm)) { const p = minerPose(mm); actor(p.name, p.fr, p.cx, p.cy, p.flip, p.varB); }
  if (sim.loader.where !== 'post' && !inDoor(sim.loader)) actor(lp.name, lp.fr, lp.cx, lp.cy, lp.flip);
  // đá đang rơi từ vách: mỗi viên 1 điểm màu của ô (ruby đang lăn: ruby_tumble 4 khung); vẽ sau thợ để thấy đường rơi
  for (const p of sim.stones) { const x = Math.round(p.x), y = Math.round(p.y); if (p.ruby) spr('ruby_tumble', Math.floor(sim.t / 90) % 4, x - 2, y - 2); else px(A, PAL[p.code], x, y); }
  // carriers: làn sau (chỉ số lẻ, chân y=142) rồi làn trước (chỉ số chẵn, chân y=143)
  const cs = sim.carriers.slice().sort((a, b) => (b.i % 2) - (a.i % 2) || a.i - b.i);
  for (const c of cs) {
    if (inDoor(c)) continue;
    const p = carrierPose(c);
    if (p.tray >= 0) actor('tray', p.tray, p.x, p.trayY, p.flip);   // khay sau đầu: đầu lún vào khay ở khung qua
    actor(p.name, p.fr, p.x, p.y, p.flip, p.varB);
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
  // tia lửa, bụi đá (chỉ là hình), chớp
  for (const p of sim.parts) {
    if (p.spark) emitPx(p.life > 200 ? PAL.I : (p.life > 100 ? PAL.H : PAL.G), p.x, p.y);
    else px(A, PAL[p.rock], p.x, p.y);
  }
  for (const f of sim.flashes) {
    if (f.age >= f.life || (f.small && lightMode === 'new')) continue;   // 'new': nhát cuốc chỉ còn tia lửa
    spr('flash', 0, f.x - 2, f.y - 2);
  }
  drawFloats();
}
// cổng nhà, biển giường, chuông, chữ z, nấm (gói việc nhà thợ mục 5)
const GATE_SPR = { open: ['home_gate_a', 0], half: ['home_gate_a_half', 0], closed: ['home_gate_a', 1], night_lit: ['gate_window_night', 0], night_dark: ['gate_window_night', 1] };
function drawHome() {
  const H = CONFIG.home, G = sim.gate, t = sim.t, g = GATE_SPR[G.name];
  spr(g[0], g[1], H.gate[0], H.gate[1]);
  spr('home_sign_b', 0, H.sign[0], H.sign[1]);
  spr('bell', bellFrame(), H.bell[0], H.bell[1]);
  MUSHROOMS.forEach((x, k) => spr('mushroom_glow', Math.floor((t + k * H.mushroomLag) / H.mushroomMs) % 2, x, CONFIG.footY - SPR.mushroom_glow.h + 1));
  for (const z of G.zs) {   // chữ z: bay lên zRise và lệch trái zDx trong zLifeMs, đổi khung theo ba phần bằng nhau; lớp tự phát sáng
    const k = Math.min(1, (t - z.t0) / H.zLifeMs), s = SPR.sleep_z_big, fr = Math.min(2, Math.floor(3 * k));
    emitList.push([s.f[fr], Math.round(H.zAt[0] + H.zDx * k), Math.round(H.zAt[1] - H.zRise * k)]);
  }
}
// nấm (1b.4): hai vị trí đầu tiên trong danh sách ứng viên mà lúc t = 0 không chồng lên lò, băng chuyền, cột đèn, đống, máy bắn đá
let MUSHROOMS = [];
function placeMushrooms() {
  const H = CONFIG.home, F = CONFIG.furnace, mw = SPR.mushroom_glow.w, mh = SPR.mushroom_glow.h, y = CONFIG.footY - mh + 1;
  const rects = [[F.x, F.y, SPR.furnace.w, SPR.furnace.h], [CONFIG.belt.x, CONFIG.belt.y, SPR.belt.w, SPR.belt.h], [CONFIG.catapult.x, CATY(), SPR.catapult.w, SPR.catapult.h]]
    .concat(CONFIG.lanterns.map(([lx, ly]) => [lx - LANTERN_LAMP[0], ly - LANTERN_LAMP[1], SPR.lantern.w, SPR.lantern.h]));
  const G = sim.pile; for (let k = 0; k < G.c.length; k++) if (G.c[k]) { const col = k % G.cols; rects.push([G.x0 + col, G.y0 + (k - col) / G.cols, 1, 1]); }
  const hit = x => rects.some(([rx, ry, rw, rh]) => x < rx + rw && rx < x + mw && y < ry + rh && ry < y + mh);
  MUSHROOMS = H.mushrooms.filter(x => !hit(x)).slice(0, 2);
}
function squashPhase() {
  const P = CONFIG.payoff, a = sim.t - sim.squashT;
  return a < 0 ? 'none' : a < P.squashMs ? 'squash' : a < P.squashMs + P.stretchMs ? 'stretch' : 'none';
}
// số bay 4.5: mới nhất ở gốc, số thứ k (tính từ mới nhất) cao hơn floatStack × k; vừa được gộp thêm thì nhô 1 điểm trong bumpShowMs
// gói việc nhà thợ 8.2: mỗi số mới hơn đẩy số cũ lên floatStack điểm, dời tuyến tính trong floatShiftMs (không nhảy 7 điểm trong một khung);
// trả toạ độ y đang vẽ, cùng thứ tự với batcher.live(t). Đang dời thì bỏ nhô 1 điểm (để mỗi bước đổi tối đa 2 điểm)
function floatYs(t, list) {
  const P = CONFIG.payoff, life = Payoff.PAYOFF_CONFIG.lifeMs;
  return list.map((f, j) => {
    let shift = 0, moving = false;
    for (let q = j + 1; q < list.length; q++) { const u = Math.max(0, Math.min(1, (t - list[q].bornMs) / P.floatShiftMs)); shift += P.floatStack * u; if (u < 1) moving = true; }
    const bump = !moving && f.bumpMs > f.bornMs && t - f.bumpMs < P.bumpShowMs ? 1 : 0;
    return P.floatAt[1] - Math.round(CONFIG.furnace.floatRise * (t - f.bornMs) / life + shift) - bump;
  });
}
function drawFloats() {
  const P = CONFIG.payoff, t = sim.t, list = sim.batcher.live(t), ys = floatYs(t, list);
  for (let k = 0; k < list.length; k++) {
    const f = list[list.length - 1 - k], x = P.floatAt[0];
    const y = ys[list.length - 1 - k];
    const s = '+' + fmt(f.value);
    if (!f.ruby) { textEmit(s, x, y); continue; }
    for (const [i, j] of [[0, 2], [1, 2], [0, 3], [1, 3]]) emitList.push([PAL.T, x + i, y + j]);   // chấm ruby 2x2 như ở ô giá
    textEmit(s, x + 3, y, 'T');
  }
}
// pha lê bay về bộ đếm 4.7: vẽ thẳng lên canvas hiển thị sau giao diện, màu gốc của sprite
function drawFlies(ctx) {
  const P = CONFIG.payoff, [x0, y0] = P.floatAt, [x1, y1] = P.flyTo, s = SPR.ore_fly;
  for (const f of sim.flies) {
    const a = sim.t - f.t0, k = Math.max(0, Math.min(1, a / P.flyMs));
    const x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k - 4 * P.flyArc * k * (1 - k);
    blit(ctx, s.f[Math.floor(a / P.flyFrameMs) % s.f.length], Math.round(x) - 1, Math.round(y) - 1);
  }
}
// ---------------------------------------------------------------- character poses (chỉ chọn khung vẽ, không đổi mô phỏng)
const CAT_FRAME = { load: 0, draw: 1, fire: 2, reset: 3 };
function stonePts(pts) {   // vẽ một nhóm viên đá 1 điểm theo luật tô mục 6.3 (hạt mặt và ruby tự phát sáng)
  const codes = codesFor(pts);
  pts.forEach(([x, y], i) => { const [code, em] = codes[i]; if (em) emitPx(PAL[code], x, y); else px(A, PAL[code], x, y); });
  for (const [x, y, ruby] of pts) if (ruby) spr('ruby', 0, x - 2, y - 3);   // ruby luôn hiện là viên đá quý (thìa, xẻng, đang hất), vẽ sau cùng để nổi lên trên
}
// thợ đang đi / ngáp (gói việc nhà thợ): khung theo walkFrameMs, ngáp mỗi khung nửa yawnMs; canvas 14x14 có tâm thân ở cột 6 (lật gương: cột 7)
function walkerPose(w, walk, yawn) {
  const H = CONFIG.home, isYawn = w.where === 'yawn', flip = !!w.face;
  const fr = isYawn ? Math.min(1, Math.floor((H.yawnMs - w.yT) / (H.yawnMs / 2))) : Math.floor(w.wt / H.walkFrameMs) % 4;
  const cx = Math.round(w.px) - 6 - (flip ? 1 : 0), feet = Math.round(w.py);
  return { name: isYawn ? yawn : walk, fr: Math.max(0, fr), x: Math.round(w.px) - 3, cx, cy: feet - CONFIG.anim.miner.boxRows + 1, feet, flip, walking: true };
}
function loaderPose() {
  const Lo = sim.loader, F = CONFIG.loader.frames;
  if (Lo.where !== 'post') return walkerPose(Lo, 'loader_walk', 'loader_yawn');
  let name = 'loader_idle', fr = Math.floor(sim.t / CONFIG.anim.miner.readyMs) % 2;   // đổi theo đồng hồ chung như miner_ready
  if (Lo.t >= 0) { name = 'loader_scoop'; let t = Lo.t; fr = 0; while (fr < F.length - 1 && t >= F[fr]) { t -= F[fr]; fr++; } }
  return { name, fr, x: CONFIG.loader.x, cx: LOADER_CX(), cy: LOADER_CY(), feet: CONFIG.footY };
}
function minerPose(m) {
  const M = CONFIG.miner, A = CONFIG.anim.miner, B = CONFIG.wallBreak;
  if (m.where !== 'post') return Object.assign(walkerPose(m, 'miner_walk', 'miner_yawn'), { varB: m.x0 !== M.frontX, front: m.x0 === M.frontX });
  let name = 'miner_ready', fr = Math.floor(sim.t / A.readyMs) % 2, back = m.back;
  if (m.rest <= 0 && (sim.waiting || !sim.mining)) { /* chờ bãi vơi: đứng thủ */ }
  else if (m.rest > 0) {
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
  if (c.where !== 'post') {   // gói việc nhà thợ: đi ra / ngáp / đi về, tay không
    const H = CONFIG.home; flip = !!c.face;
    if (c.where === 'yawn') { name = 'carrier_yawn'; fr = Math.max(0, Math.min(1, Math.floor((H.yawnMs - c.yT) / (H.yawnMs / 2)))); }
    else fr = Math.floor(c.wt / H.walkFrameMs) % 4;
  } else if (c.st === 'start' || c.st === 'wait') {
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
// ---------------------------------------------------------------- text + UI
// code: mã màu trong bảng (mặc định chữ gốc w); bộ chữ màu khác sinh một lần từ hình digits
const GLYPH_TINT = {};
function glyph(ch, code) {
  const i = GLYPHS.indexOf(ch); if (i < 0) return null;
  if (!code || code === 'w') return SPR.digits.f[i];
  const g = GLYPH_TINT[code] || (GLYPH_TINT[code] = SPR.digits.rows.map(r => rowsToCanvas(r, null, PAL[code])));
  return g[i];
}
function text(ctx, s, x, y, code) { for (let i = 0; i < s.length; i++) blit(ctx, glyph(s[i], code), x + i * 4, y); }
function textEmit(s, x, y, code) { for (let i = 0; i < s.length; i++) emitList.push([glyph(s[i], code), x + i * 4, y]); }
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
  return [['ui_crystal', fmt(sim.cntC.value(sim.t))], ['ui_ruby', fmt(sim.cntR.value(sim.t))], ['ui_wall', fmt(state.depth)]].map(([ic, v], i) => {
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
    else {   // cùng cột (B -> C, 1b.11): gấp khúc bên trái hai ô, cách mép trái 3 điểm; đầu trên và dưới là đoạn ngang 3 điểm chạm mép ô
      const mx = a.x - 3; ctx.fillRect(mx, a.y + 6, 3, 1); ctx.fillRect(mx, a.y + 6, 1, b.y - a.y + 1); ctx.fillRect(mx, b.y + 6, 3, 1);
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
  const pun = [sim.cntC.punch(sim.t) > 0 ? 1 : 0, sim.cntR.punch(sim.t) > 0 ? 1 : 0, 0];   // nảy: hàng và biểu tượng cao hơn 1 điểm (chỉ lúc vẽ)
  resRows().forEach((r, i) => { blit(ctx, SPR[r.ic].f[0], r.ix, r.iy - pun[i]); text(ctx, r.v, r.tx, r.ty - pun[i]); });
  drawClock(ctx);
}
// đồng hồ ngày đêm (mục 6): khung 13x13, mặt trời khi dawn/work, mặt trăng khi dusk/night; thanh 13x1 phần đã qua của ngày mã H, còn lại mã 3
function drawClock(ctx) {
  const K = CONFIG.clock, ph = SCHED.phaseAt(sim.t), done = Math.min(K.barW, Math.floor(SCHED.fraction(sim.t) * K.barW));
  blit(ctx, SPR.clock_frame.f[0], K.x, K.y);
  blit(ctx, SPR[ph === 'dawn' || ph === 'work' ? 'ic_sun' : 'ic_moon'].f[0], K.x + 2, K.y + 2);
  ctx.fillStyle = PAL[K.done]; ctx.fillRect(K.x, K.barY, done, 1);
  ctx.fillStyle = PAL[K.left]; ctx.fillRect(K.x + done, K.barY, K.barW - done, 1);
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
    drawUI(L); drawFlies(L); present(); return;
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
  drawUI(L); drawFlies(L);
  present();
}

// ---------------------------------------------------------------- display
const view = document.getElementById('view'), V = view.getContext('2d');
const sheetView = document.getElementById('sheet');
let scale = 1;
function layout() {
  const ctrl = document.getElementById('ctrl').offsetHeight + 24;
  scale = Math.max(1, Math.floor(Math.min(innerWidth / W, (innerHeight - ctrl) / H)));
  // canvas hiển thị giữ 384x216, phóng bằng CSS (image-rendering: pixelated, bội số nguyên): không phải vẽ lại khung phóng to mỗi khung hình
  view.width = W; view.height = H;
  if (innerWidth < W) { view.style.width = '100%'; view.style.height = 'auto'; } else { view.style.width = W * scale + 'px'; view.style.height = H * scale + 'px'; }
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
let stepAcc = 0;   // phần dư thời gian giữa các lần gọi step: 100 lần step(10) chạy đúng 60 bước
function step(ms) {
  if (typeof ms !== 'number' || !(ms > 0)) { render(); return; }
  stepAcc += ms;
  const n = Math.floor(stepAcc / DT + 1e-6); stepAcc -= n * DT;
  for (let i = 0; i < n; i++) tick();
  render();
}
function give(c, r) {
  if (typeof c === 'number' && isFinite(c) && c >= 0) state.crystals += c;
  if (typeof r === 'number' && isFinite(r) && r >= 0) state.rubies += r;
  syncCounters(); render();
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
// âm thanh: tạm tắt theo yêu cầu chủ studio (gói việc nhà thợ 8.5). Không còn chỗ nào gọi Sfx.init() khi chạm hay bấm phím, nên
// Sfx.coin / ruby / thud là lời gọi rỗng; bật lại chỉ cần gọi Sfx.init() (móc sfxInit() giữ cho bộ kiểm)
addEventListener('resize', layout);

reset(); buildStatic(); placeMushrooms();
function uiLayout() {
  const nodes = IDS.map(id => {
    const b = cellBox(id), max = lv(id) >= CONFIG.maxLevel; let cost = null;
    if (!max) { const c = costBox(id); cost = [c.x, c.y, c.w, c.h]; }
    return { id, box: [b.x, b.y, b.w, b.h], icon: [b.x + 2, b.y + 2, SPR['ic_' + id].w, SPR['ic_' + id].h], cost };
  });
  const res = resRows().map(r => ({ icon: [r.ix, r.iy, SPR[r.ic].w, SPR[r.ic].h], text: [r.tx, r.ty, textW(r.v), 5] }));
  return { nodes, res };
}
window.__demo = { get state() { return state; }, step, kitty: () => { const k = sim.kitty; return k ? { st: k.st, cx: k.cx, f: k.f, face: k.face } : null; }, kittyGo: () => { if (sim.kitty && sim.kitty.st === 'sleep') sim.kitty.dur = 0; }, setLights, showSheet, give, buy: id => { const ok = buy(id); render(); return ok; }, spritePNG, logicCanvas,
  actors: () => ({ miners: sim.miners.map(m => { const p = minerPose(m); return { x: p.x, feetY: m.feet, variant: p.varB ? 'B' : 'A', slot: p.front ? 'front' : 'back', tier: CONFIG.miner.tiers.indexOf(m.feet), waiting: sim.waiting }; }),
    carriers: sim.carriers.map(c => { const p = carrierPose(c); return { x: p.x, feetY: p.feet, variant: p.varB ? 'B' : 'A', sprite: p.name }; }),
    loader: (p => ({ x: p.x, feetY: p.feet, sprite: p.name, frame: p.fr }))(loaderPose()), catapult: sim.cat.st }),
  spriteRows,
  sheetAnimRect: () => { if (!sheetLayout) return null; let y1 = 0; for (const it of sheetLayout) y1 = Math.max(y1, it.box[1] + it.box[3]); return [0, 0, sheetView.width, y1]; },
  lights: () => collectLights().map(([x, y, r, c, kind, i, base]) => Object.assign({ x: Math.round(x), y: Math.round(y), r, c, kind, i }, base !== undefined ? { base } : {})),
  setLightMode, get lightMode() { return lightMode; },
  setSky: s => { if (typeof s !== 'number' || !isFinite(s)) return false; skyAdj = 0; skyAdj = s - skyPhase(); render(); return true; },
  fireEvent: name => fireEvent(name),
  lightProbe: (x, y) => { const k = Math.round(y) * W + Math.round(x); return [Lr[k], Lg[k], Lb[k]]; },
  normalProbe: (x, y) => { const k = Math.round(y) * W + Math.round(x); return NF[k] ? [NX[k], NY[k]] : [0, 0]; },
  uiLayout,
  wall: () => { const w = sim.wall; return { total: SLAB_N, remaining: SLAB_N - w.removed, removed: w.removed, cMin: w.cMin, shift: w.shift, target: wallTarget(),
    slabDrawX: slabDrawX(), floating: wallFloating(), fallback: w.fallback, rubyCells: wallRubies(), last: w.last.slice() }; },
  wallMask: () => { const a = sim.wall.cell, out = []; for (let y = 0; y < SLAB_H; y++) { let r = ''; for (let c = 0; c < SLAB_W; c++) r += a[y * SLAB_W + c] ? '#' : '.'; out.push(r); } return out; },
  flow,
  setMining: b => { sim.mining = !!b; return sim.mining; },
  // thêm n hạt thường rồi r hạt ruby vào bãi, mỗi hạt vào một cột ngẫu nhiên (R) còn chỗ; trả số hạt đã thêm
  addHeap: (n, r) => {
    const H = sim.heap; let added = 0;
    const one = v => { const open = []; for (let c = 0; c < H.cols; c++) if (colTop(H, c) > 0) open.push(c); if (!open.length) return; gridAdd(H, open[Math.floor(R() * open.length)], v); added++; };
    for (let i = 0; i < (n | 0); i++) one(1);
    for (let i = 0; i < (r | 0); i++) one(2);
    render(); return added;
  },
  hit: (feetY, dmg) => { damageWall(dmg, feetY - CONFIG.miner.hitUp); render(); },
  hasSprite: name => !!SPR[name],
  grid: name => name === 'pile' ? gridRows(sim.pile) : name === 'heap' ? gridRows(sim.heap) : null,
  caps: () => ({ spoonCap: spoonCap(), scoop: scoopN(), carryCap: carryCap(), value: crystalValue(), miners: state.minerCount, carriers: state.carrierCount,
    hpCell: cellHp(), hpTable: CONFIG.wall.hp.slice(), valueMul: valueMul(), cost: Object.fromEntries(IDS.map(k => [k, cost(k)])) }),
  // gói việc nhà thợ mục 7: móc thử
  workers: () => { const M = sim.miners.length; return crew().map((w, j) => Object.assign({ kind: w.kind, i: w.kind === 'miner' ? j : w.kind === 'loader' ? 0 : j - M - 1, where: w.where,
    x: w.where === 'home' ? CONFIG.home.doorX : (w.kind === 'miner' && w.where === 'post' ? minerPose(w).x + 3 : wx(w)), y: w.where === 'home' ? CONFIG.footY : (w.kind === 'miner' && w.where === 'post' ? w.feet : wy(w)) },
    w.kind === 'miner' ? { hits: w.hits } : {})); },
  clock: () => ({ phase: SCHED.phaseAt(sim.t), day: SCHED.dayIndex(sim.t), light: SCHED.light(sim.t), tMs: sim.t }),
  setSchedule: b => { sleepOn = !!b; return sleepOn; },
  gate: () => ({ name: sim.gate.name, zs: sim.gate.zs.length, bell: bellFrame() }),
  leaveAt: (i, n, d) => SCHED.leaveAt(i, n, d || 0), returnAt: (i, n, d) => SCHED.returnAt(i, n, d || 0),
  shardKinds: () => new Set(sim.pile.vis.map(sl => sl.spr)).size,
  mushrooms: () => MUSHROOMS.slice(),
  // gói việc lò mục 7: móc thử
  addBelt: (n, ruby) => { n = Math.max(0, n | 0); beltPut(n, !!ruby); if (ruby) sim.injected.r += n; else sim.injected.n += n; render(); return n; },
  payoff: () => { const t = sim.t, ba = t - sim.burstT;
    const fl = sim.batcher.live(t);
    return { floats: fl, floatY: floatYs(t, fl), shownC: sim.cntC.value(t), targetC: sim.cntC.target, shownR: sim.cntR.value(t), punchC: sim.cntC.punch(t),
      squash: squashPhase(), squashStarts: sim.squashStarts, puffs: sim.puffs.length, flies: sim.flies.length,
      burst: ba >= 0 && ba < 4 * CONFIG.payoff.burstFrameMs, sfx: Object.assign({}, sim.sfxLog), valueAcc: sim.valueAcc }; },
  sfxInit: () => { Sfx.init(); return true; },
  setCarriers: b => { sim.carriersOn = !!b; return sim.carriersOn; },
  get t() { return sim.t; },
  beltItems: () => sim.beltItems.map(b => ({ u: b.u, ruby: b.ruby })),
  // chỉ cho phép đo hiệu năng L12: đổ thêm hạt vào đống (phá phép bảo toàn của trang đó, không dùng trong game)
  addPile: n => { for (let i = 0; i < n; i++) gridAdd(sim.pile, CONFIG.pile.dropX - sim.pile.x0 + (i % 41) - 20, 1); for (let i = 0; i < 3000 && sim.pile.active; i++) gridStep(sim.pile, false); state.pile.amount = sim.pile.n; render(); return sim.pile.n; },
  perf: n => {   // đo riêng thời gian tick và thời gian vẽ qua n khung (ms): [tick[], render[]]
    const tk = [], rd = [];
    for (let i = 0; i < n; i++) { let a = performance.now(); tick(); tk.push(performance.now() - a); a = performance.now(); render(); rd.push(performance.now() - a); }
    return [tk, rd];
  } };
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
