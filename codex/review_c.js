'use strict';
// Node built-ins only. Executes unmodified inline scripts from the shipped HTML.
// DOM/events/canvas are doubles: no browser rendering/performance certification.
// This script reads files only. It never builds the game or generates images.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { performance } = require('node:perf_hooks');
const { createHash } = require('node:crypto');
const ROOT = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n?/g, '\n');
const HTML = read('index.html');
const SCRIPTS = [...HTML.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)].map(m => m[1]);
const FRAME = 1000 / 60;
const STAGES = ['wall', 'falling', 'heap', 'shovel', 'spoon', 'clump', 'pile', 'carried', 'belt', 'delivered'];
const clone = x => JSON.parse(JSON.stringify(x));
const snapshot = d => clone({ state: d.state, flow: d.flow(), workers: d.workers() });
const digest = x => createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 16);
const close = (a, b, eps = 1e-5) => Math.abs(a - b) <= eps;
const key = w => w.kind + ':' + w.i;
class Target {
  constructor() { this.listeners = new Map(); this.parentNode = null; }
  addEventListener(type, cb) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(cb);
  }
  removeEventListener(type, cb) { this.listeners.set(type, (this.listeners.get(type) || []).filter(f => f !== cb)); }
  dispatchEvent(e) {
    if (!e.target) e.target = this;
    e.currentTarget = this;
    e.preventDefault ||= () => { e.defaultPrevented = true; };
    e.stopPropagation ||= () => { e.stopped = true; };
    for (const f of this.listeners.get(e.type) || []) f.call(this, e);
    if (typeof this['on' + e.type] === 'function') this['on' + e.type](e);
    if (e.bubbles && !e.stopped && this.parentNode) this.parentNode.dispatchEvent(e);
    return !e.defaultPrevented;
  }
}
function element(tag = 'div', id = '') {
  const el = Object.assign(new Target(), { tagName: tag.toUpperCase(), id,
    width: tag === 'canvas' ? 384 : 0, height: tag === 'canvas' ? 216 : 0,
    offsetHeight: 24, style: {}, textContent: '' });
  el.getBoundingClientRect = () => ({ left: 0, top: 0, width: el.width, height: el.height });
  if (tag === 'canvas') {
    const data = (w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) });
    const ctx = { canvas: el, createImageData: data,
      getImageData: (x, y, w, h) => data(w, h), putImageData() {}, drawImage() {},
      fillRect() {}, clearRect() {}, save() {}, restore() {}, translate() {}, setTransform() {} };
    el.getContext = kind => { assert.equal(kind, '2d'); return ctx; };
    el.toDataURL = () => { throw new Error('Image generation forbidden in this review'); };
  }
  return el;
}
function boot(query = '?paused=1&t=0', { light = 'off', audioKind = 'standard' } = {}) {
  const win = new Target(), document = new Target(), nodes = new Map();
  document.parentNode = win;
  // Populate real HTML IDs; never assume bMute is absent.
  for (const m of HTML.matchAll(/<(\w+)\b[^>]*\bid\s*=\s*["']([^"']+)["'][^>]*>/gi)) {
    const el = element(m[1].toLowerCase(), m[2]); el.parentNode = document; nodes.set(m[2], el);
  }
  document.getElementById = id => nodes.get(id) || null;
  document.querySelector = s => s[0] === '#' ? document.getElementById(s.slice(1)) : null;
  document.createElement = tag => element(tag.toLowerCase());
  document.body = element('body'); document.body.parentNode = document;
  let audioCreated = 0, raf = 0;
  function AudioSpy() { audioCreated++; throw new Error('AudioContext constructed'); }
  Object.assign(win, { document, location: { search: query }, URLSearchParams, console, performance,
    innerWidth: 1152, innerHeight: 800, devicePixelRatio: 1,
    requestAnimationFrame: () => ++raf, cancelAnimationFrame() {},
    localStorage: { getItem: () => null, setItem() {} },
    AudioContext: audioKind === 'standard' ? AudioSpy : undefined, webkitAudioContext: AudioSpy });
  win.addEventListener = win.addEventListener.bind(win);
  win.removeEventListener = win.removeEventListener.bind(win);
  win.dispatchEvent = win.dispatchEvent.bind(win);
  win.window = win; win.self = win;
  const context = vm.createContext(win);
  assert.equal(SCRIPTS.length, 2, 'Expected two inline scripts from src/build.py');
  SCRIPTS.forEach((code, i) => new vm.Script(code, { filename: 'index.html:inline-' + (i + 1) }).runInContext(context, { timeout: 120000 }));
  const d = win.__demo;
  for (const name of ['step', 'flow', 'wall', 'workers', 'clock', 'gate', 'caps', 'payoff', 'setSchedule', 'give', 'buy', 'kitty', 'kittyGo'])
    assert.equal(typeof d[name], 'function', 'Missing __demo.' + name);
  assert.equal(raf, 0, 'paused=1 must not start animation frames');
  if (light !== 'new') d.setLightMode(light);
  return { d, document, win, context, audioCreated: () => audioCreated };
}
function at(d, seconds) {
  const target = seconds * 1000, delta = target - d.clock().tMs;
  assert(delta >= -1e-4, 'Cannot go backwards');
  if (delta > 1e-4) d.step(delta);
  assert(close(d.clock().tMs, target, 1e-3), 'Clock=' + d.clock().tMs + ', expected=' + target);
}
function buyCrew(d) {
  d.give(100000, 0);
  for (const id of ['B', 'B', 'B', 'D', 'D']) assert.equal(d.buy(id), true, 'buy ' + id);
  assert.equal(d.workers().length, 8);
}
function main() {
  let passed = 0, failed = 0;
  const started = performance.now();
  function check(name, fn) {
    try { const details = fn(); passed++; console.log('ĐẠT | ' + name + ' | ' + JSON.stringify(details)); }
    catch (e) { failed++; console.log('KHÔNG | ' + name + ' | ' + e.message.replace(/\n/g, ' ')); }
  }
  console.log('Node VM: JavaScript index.html nguyên vẹn; DOM/canvas giả lập. Không xác nhận hình ảnh/hiệu năng trình duyệt.');
  console.log('SHA256 index.html (LF)=' + createHash('sha256').update(HTML).digest('hex'));
  check('C00 Bản dựng khớp nguồn; lịch/payoff giữ nguyên', () => {
    const sprites = read('src/sprites.txt').split('\n').filter(l => !l.startsWith(';') && l.trim() !== '').join('\n');
    const built = read('src/game.js').replace('/*PALETTE*/', JSON.stringify(JSON.parse(read('src/pal.json'))))
      .replace('/*SPRITES*/', () => sprites).replace('/*GLYPHS*/', () => read('src/glyph_order.txt'));
    const normal = s => s.trim().replace(/const PAL = ([^\n]+);/, (_, json) => 'const PAL = ' + JSON.stringify(JSON.parse(json)) + ';');
    assert.equal(normal(SCRIPTS[1]) === normal(built), true, 'Game differs from src/build.py inputs');
    const libs = ['audio', 'payoff', 'schedule'].map(n => read('src/' + n + '.js')).join('\n');
    assert.equal(SCRIPTS[0].trim() === libs.trim(), true, 'Shipped libraries differ from src');
    for (const n of ['schedule', 'payoff']) assert.equal(read('src/' + n + '.js') === read('codex/' + n + '.js'), true);
    return { scripts: 2, gameLines: read('src/game.js').split('\n').length, scheduleUnchanged: true, payoffUnchanged: true };
  });
  check('C01 Khởi đầu đúng ba thợ ở post', () => {
    const { d } = boot(), workers = clone(d.workers());
    assert.deepEqual(workers.map(w => w.kind), ['miner', 'loader', 'carrier']);
    assert(workers.every(w => w.where === 'post'), JSON.stringify(workers));
    assert.equal(d.clock().tMs, 0); assert.equal(d.caps().miners, 1); assert.equal(d.caps().carriers, 1);
    return { tMs: 0, workers };
  });
  check('C02 Giá đầu và giá cấp kế A/B/D', () => {
    const { d } = boot(), initial = clone(d.caps().cost);
    assert.deepEqual(initial, { A: 30, B: 160, C: 1440, D: 80, E: 60, F: 2400, G: 960, I: 2 });
    d.give(100000, 10);
    for (const id of ['B', 'D', 'A']) assert.equal(d.buy(id), true);
    const next = { B: d.caps().cost.B, D: d.caps().cost.D, A: d.caps().cost.A };
    assert.deepEqual(next, { B: 256, D: 128, A: 66 });
    return { initial, next };
  });
  check('C03 Khóa C/E/F/G/I khi thiếu tiền đề', () => {
    const outcomes = {};
    for (const [id, pre, setup] of [['C', 'B', []], ['E', 'D', []], ['F', 'E', ['D']], ['G', 'C', ['B']], ['I', 'F', ['D', 'E']]]) {
      const { d } = boot(); d.give(100000, 100);
      for (const item of setup) assert.equal(d.buy(item), true);
      const before = snapshot(d); assert.equal(d.buy(id), false, id + ' before ' + pre);
      assert.deepEqual(snapshot(d), before); assert.equal(d.buy(pre), true); assert.equal(d.buy(id), true);
      outcomes[id] = { requires: pre, blockedBefore: true, boughtAfter: true };
    }
    return outcomes;
  });
  check('C04 Bảo toàn t=0 và 48 bước 10 giây tới 480s', () => {
    const { d } = boot(); let maxError = 0; const rows = [];
    for (let i = 0; i <= 48; i++) {
      at(d, i * 10); const f = clone(d.flow());
      assert.deepEqual(f.injected, { n: 0, r: 0 });
      assert.deepEqual(Object.keys(f).filter(k => !['walls', 'injected'].includes(k)).sort(), [...STAGES].sort());
      for (const k of STAGES) for (const field of ['n', 'r']) assert(Number.isInteger(f[k][field]) && f[k][field] >= 0);
      const total = STAGES.reduce((s, k) => s + f[k].n + f[k].r, 0), expected = 120 + 2880 * f.walls;
      maxError = Math.max(maxError, Math.abs(total - expected));
      assert.equal(total, expected, 't=' + i * 10 + ', flow=' + JSON.stringify(f));
      if (i % 12 === 0) rows.push({ t: i * 10, total, walls: f.walls, delivered: f.delivered });
    }
    return { samples: 49, intervals: 48, maxError, checkpoints: rows };
  });
  check('C05 Đêm 200–228s và 440–468s, mẫu mỗi giây', () => {
    const { d } = boot(); const measurements = [];
    for (const begin of [200, 440]) {
      at(d, begin); const removed = d.wall().removed, delivered = clone(d.flow().delivered);
      let samples = 0, zsMax = 0;
      for (let sec = begin; sec <= begin + 28; sec++) {
        at(d, sec); const workers = clone(d.workers()); assert.equal(d.clock().phase, 'night');
        assert(workers.every(w => w.where === 'home' && w.x === 114), 't=' + sec + ', workers=' + JSON.stringify(workers));
        assert.equal(d.wall().removed, removed, 'removed at ' + sec);
        assert.deepEqual(clone(d.flow().delivered), delivered, 'delivered at ' + sec);
        if (sec >= begin + 6) assert.equal(d.gate().name, 'night_dark');
        zsMax = Math.max(zsMax, d.gate().zs); samples++;
      }
      assert(zsMax >= 1); measurements.push({ from: begin, to: begin + 28, samples, removed, delivered, zsMax });
    }
    return measurements;
  });
  check('C06 Không dịch chuyển tức thời, 6600 bước trong 150–260s', () => {
    const { d } = boot(); buyCrew(d); at(d, 150);
    let previous = clone(d.workers()), maxDx = 0, maxDy = 0, maxDistance = 0, appearances = 0, comparisons = 0;
    const violations = [], states = new Set(), departures = new Map(), homes = new Map(), exits = new Map();
    let carriedWhenHome = 0, removedAt200 = null, removedAt256 = null;
    for (let frame = 1; frame <= 6600; frame++) {
      d.step(FRAME); const current = clone(d.workers()); assert.equal(current.length, 8);
      for (let j = 0; j < current.length; j++) {
        const a = previous[j], b = current[j]; assert.equal(key(a), key(b)); states.add(b.where);
        assert(Number.isFinite(b.x) && Number.isFinite(b.y));
        const now = d.clock().tMs;
        if (a.where === 'post' && b.where !== 'post' && !departures.has(j)) departures.set(j, now);
        if (a.where !== 'home' && b.where === 'home' && !homes.has(j)) homes.set(j, now);
        if (a.where === 'home' && b.where === 'out' && !exits.has(j)) exits.set(j, now);
        if (a.where === 'home' && b.where !== 'home') {
          appearances++; assert.equal(b.where, 'out');
          assert(Math.abs(b.x - 114) <= 1 && Math.abs(b.y - 143) <= 1, JSON.stringify(b)); continue;
        }
        if (a.where === 'home' && b.where === 'home') continue;
        const dx = Math.abs(b.x - a.x), dy = Math.abs(b.y - a.y); comparisons++;
        maxDx = Math.max(maxDx, dx); maxDy = Math.max(maxDy, dy); maxDistance = Math.max(maxDistance, Math.hypot(dx, dy));
        if ((dx > 2 + 1e-9 || dy > 2 + 1e-9) && violations.length < 10)
          violations.push({ t: d.clock().tMs / 1000, worker: key(b), from: a, to: b, dx, dy });
      }
      if (current.filter(w => w.kind === 'carrier').every(w => w.where === 'home')) {
        const carried = d.flow().carried; carriedWhenHome = Math.max(carriedWhenHome, carried.n + carried.r);
      }
      if (frame === 3000) removedAt200 = d.wall().removed;
      if (frame === 6360) {
        removedAt256 = d.wall().removed;
        assert(current.every(w => w.where === 'post'), 'Workers not back at post at 256s');
      }
      previous = current;
    }
    assert(close(d.clock().tMs, 260000, 1e-3));
    assert(appearances === 8 && states.has('back') && states.has('out') && states.has('home'));
    assert.equal(violations.length, 0, JSON.stringify({ maxDx, maxDy, violations }));
    assert.equal(departures.size, 8); assert.equal(homes.size, 8); assert.equal(exits.size, 8);
    const leaveDelays = [...departures].map(([i, ms]) => ms - d.leaveAt(i, 8, 0));
    const returnDelays = [...exits].map(([i, ms]) => ms - d.returnAt(i, 8, 0));
    assert(leaveDelays.every(ms => ms >= -1e-3 && ms <= 8000 + 1e-3), JSON.stringify(leaveDelays));
    assert(returnDelays.every(ms => ms >= -1e-3 && ms <= 100 + 1e-3), JSON.stringify(returnDelays));
    assert(Math.max(...homes.values()) <= 200000); assert.equal(carriedWhenHome, 0);
    assert(removedAt256 > removedAt200);
    return { frames: 6600, workers: 8, comparisons, appearances, maxDx, maxDy, maxDistance, states: [...states],
      maxLeaveDelayS: Math.max(...leaveDelays) / 1000, lastHomeS: Math.max(...homes.values()) / 1000,
      maxReturnDelayS: Math.max(...returnDelays) / 1000, carriedWhenHome, removedAt200, removedAt256 };
  });
  check('C07 Mua B lúc 210s: không ai rời nhà trước dawn', () => {
    const { d } = boot('?paused=1&t=210'); d.give(100000, 0); assert.equal(d.buy('B'), true);
    const first = clone(d.workers()); assert.equal(first.length, 4);
    assert(first.every(w => w.where === 'home' && w.x === 114));
    let samples = 1, firstExit = null;
    while (d.clock().tMs < 240000 - 1e-4) {
      d.step(FRAME); samples++; const out = d.workers().filter(w => w.where !== 'home');
      if (d.clock().tMs < 230400 - 1e-4) assert.equal(out.length, 0, 't=' + d.clock().tMs + ', ' + JSON.stringify(out));
      if (out.length && !firstExit) firstExit = { t: d.clock().tMs / 1000, phase: d.clock().phase };
    }
    assert(firstExit && firstExit.t >= 230.4 - 1e-6 && firstExit.phase === 'dawn', JSON.stringify(firstExit));
    assert.notEqual(d.workers().find(w => w.kind === 'miner' && w.i === 1).where, 'home');
    return { samples, workers: first.length, firstExit };
  });
  check('C08 Hai URL ?paused=1&t=300 tất định', () => {
    const a = boot('?paused=1&t=300').d, b = boot('?paused=1&t=300').d;
    assert(close(a.clock().tMs, 300000, 1e-3)); assert(close(b.clock().tMs, 300000, 1e-3));
    const sa = snapshot(a); assert.deepEqual(sa, snapshot(b));
    return { t: 300, equal: ['state', 'flow', 'workers'], sha256: digest(sa), crystals: sa.state.crystals, delivered: sa.flow.delivered };
  });
  check('C09 kittyGo mỗi 5s không đổi mô phỏng tới 300s', () => {
    const a = boot().d, b = boot().d, lit = boot('?paused=1&t=0', { light: 'new' }).d;
    let calls = 0, differentKitty = 0; const seen = new Set();
    for (let sec = 0; sec < 300; sec += 5) {
      b.kittyGo(); lit.kittyGo(); calls++; a.step(5000); b.step(5000); lit.step(5000);
      if (JSON.stringify(a.kitty()) !== JSON.stringify(b.kitty())) differentKitty++;
      seen.add(b.kitty().st); assert.deepEqual(snapshot(a), snapshot(b), 't=' + (sec + 5));
      assert.deepEqual(snapshot(a), snapshot(lit), 'new light t=' + (sec + 5));
    }
    assert(differentKitty > 0, 'Must actually perturb kitty'); assert(close(a.clock().tMs, 300000, 1e-3));
    assert.deepEqual(snapshot(a), snapshot(boot('?paused=1&t=300').d));
    return { callsPerForcedRun: calls, checkpoints: 60, lightModes: ['off', 'new'], differentKitty, seen: [...seen], equal: ['state', 'flow', 'workers'], sha256: digest(snapshot(b)) };
  });
  check('C10 Tắt âm thanh sau chuột/phím và bỏ #bMute', () => {
    const rows = [];
    for (const audioKind of ['standard', 'webkit']) {
      const page = boot('?paused=1&t=0', { audioKind }), { d, document } = page;
      assert.equal(document.getElementById('bMute'), null); const view = document.getElementById('view');
      // Click A: prove the actual game handler runs instead of silently swallowing input.
      for (const type of ['pointerdown', 'mousedown', 'mouseup', 'click'])
        view.dispatchEvent({ type, clientX: 20, clientY: 179, button: 0, bubbles: true });
      assert.equal(d.state.levels.A, 1, 'Pointer event must buy A');
      for (const type of ['keydown', 'keypress', 'keyup'])
        document.body.dispatchEvent({ type, key: 'a', code: 'KeyA', bubbles: true });
      d.step(10000); assert.equal(page.audioCreated(), 0);
      // Positive control proves the constructor spy was installed before loading scripts.
      const control = boot('?paused=1&t=0', { audioKind });
      assert.throws(() => control.d.sfxInit(), /AudioContext constructed/); assert.equal(control.audioCreated(), 1);
      rows.push({ audioKind, pointerEvents: 4, keyEvents: 3, boughtA: d.state.levels.A, audioCreated: page.audioCreated(), controlCreated: 1 });
    }
    return { bMute: 0, environment: 'DOM event double, not native browser input', rows };
  });
  check('C11 Bộ đếm ngay bước sau buy, không giao hàng đồng thời', () => {
    const rows = [];
    for (const id of ['A', 'B', 'D']) {
      const { d } = boot(); d.give(100000, 0);
      const before = d.state.crystals, price = d.caps().cost[id], delivered = clone(d.flow().delivered);
      assert.equal(d.buy(id), true); d.step(FRAME);
      assert.deepEqual(clone(d.flow().delivered), delivered); assert.equal(d.state.crystals, before - price);
      assert.equal(d.payoff().shownC, d.state.crystals); assert.equal(d.payoff().punchC, 0);
      rows.push({ id, price, crystals: d.state.crystals, shownC: d.payoff().shownC, delivered });
    }
    return rows;
  });
  check('C12 Bảng máu vách và lớp 2 theo đặc tả mục 2/C3', () => {
    const { d } = boot('?paused=1&t=0&sleep=0'), actual = clone(d.caps().hpTable);
    const expected = [0.5, 10.4778, 18.76487, 22.74608, 25.00858], hpCellAtStart = d.caps().hpCell;
    const errors = expected.map((v, i) => actual[i] - v);
    d.give(1000000, 0);
    for (let i = 0; i < 5; i++) for (const id of ['A', 'B']) assert.equal(d.buy(id), true);
    while (d.state.depth === 1 && d.clock().tMs < 900000) d.step(1000);
    assert.equal(d.state.depth, 2, 'Must really break the first wall, timeout=900s');
    const f = d.flow(), total = STAGES.reduce((s, k) => s + f[k].n + f[k].r, 0);
    assert.equal(total, 120 + 2880 * f.walls, 'Conservation across wall refill');
    const measurements = { expected, actual, errors, hpCellAtStart, hpCellDepth2: d.caps().hpCell,
      valueMulDepth2: d.caps().valueMul, firstDepth2SampleS: d.clock().tMs / 1000, total, walls: f.walls };
    assert(actual.length === 5 && errors.every(e => Math.abs(e) <= 1e-5) && close(hpCellAtStart, 0.5)
      && close(d.caps().hpCell, 10.4778) && close(d.caps().valueMul, 2.25), JSON.stringify(measurements));
    return measurements;
  });
  check('C13 Mèo hợp lệ qua 18000 bước, lấy mẫu mỗi khung', () => {
    const { d } = boot(); const seen = new Set(), appearances = {};
    for (let frame = 0; frame < 18000; frame++) {
      if (frame % 300 === 0) d.kittyGo();
      d.step(FRAME); const k = d.kitty();
      assert(k && Number.isFinite(k.cx) && k.cx >= 27 - 1e-8 && k.cx <= 48 + 1e-8, JSON.stringify(k));
      assert(['sleep', 'ear', 'wake', 'stretch', 'sit', 'lick', 'look', 'walk', 'curl'].includes(k.st), JSON.stringify(k));
      seen.add(k.st); appearances[k.st] = (appearances[k.st] || 0) + 1;
    }
    assert.deepEqual(snapshot(d), snapshot(boot('?paused=1&t=300').d), 'Rendering every frame must preserve simulation');
    const animationNames = ['ear', 'wake', 'stretch', 'sit', 'lick', 'look', 'walk', 'curl'];
    for (const name of animationNames) assert(d.hasSprite('cat_' + (name === 'ear' ? 'sleep_ear' : name)), name);
    // Coverage is diagnostic, not an invented deadline requiring all random actions in 300s.
    return { frames: 18000, calls: 60, seen: [...seen], samplesByState: appearances,
      unseenAnimations: animationNames.filter(s => !seen.has(s)) };
  });
  check('C14 Tối đa sáu thợ mỗi loại, mua quá cấp không đổi dữ liệu', () => {
    const { d } = boot(); d.give(100000, 0);
    for (const id of ['B', 'D']) for (let i = 0; i < 5; i++) assert.equal(d.buy(id), true);
    assert.equal(d.caps().miners, 6); assert.equal(d.caps().carriers, 6);
    assert.equal(d.workers().length, 13);
    const before = snapshot(d);
    for (const id of ['B', 'D']) assert.equal(d.buy(id), false);
    assert.deepEqual(snapshot(d), before);
    return { miners: d.caps().miners, carriers: d.caps().carriers, workers: d.workers().length, rejected: ['B', 'D'] };
  });
  check('C15 sleep=0 và setSchedule(false) giữ đồng hồ ngày đêm', () => {
    const sleeping = boot('?paused=1&t=250').d, awake = boot('?paused=1&t=250&sleep=0').d;
    assert(awake.wall().removed > sleeping.wall().removed);
    assert(awake.workers().every(w => w.where === 'post'));
    assert.deepEqual(clone(awake.clock()), clone(sleeping.clock()));
    const toggled = boot('?paused=1&t=210').d, night = clone(toggled.clock());
    assert(toggled.workers().every(w => w.where === 'home'));
    assert.equal(toggled.setSchedule(false), false); toggled.step(FRAME);
    assert(toggled.workers().every(w => w.where === 'out'));
    assert.equal(toggled.clock().phase, night.phase); assert.equal(toggled.clock().light, night.light);
    return { t: 250, sleepRemoved: sleeping.wall().removed, noSleepRemoved: awake.wall().removed,
      phaseAfterToggle: toggled.clock().phase, outAfterOneStep: toggled.workers().length };
  });
  console.log('TỔNG: ' + passed + '/' + (passed + failed) + ' ĐẠT; ' + failed + ' KHÔNG; ' + (performance.now() - started).toFixed(0) + ' ms; exit=' + (failed ? 1 : 0));
  process.exitCode = failed ? 1 : 0;
}
if (require.main === module) {
  try { main(); } catch (e) { console.error('KHÔNG | Lỗi bộ kiểm | ' + e.stack); process.exitCode = 1; }
}
module.exports = { boot, at, buyCrew, snapshot, clone, FRAME, ROOT };
