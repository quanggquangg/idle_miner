"use strict";
const assert = require("node:assert/strict");
const {FloatBatcher, RollingCounter, PAYOFF_CONFIG: config} = require("./payoff");
let checks = 0;
function test(label, fn) {
  fn();
  console.log("PASS", ++checks, label);
}
const sum = items => items.reduce((a, b) => a + b.value, 0);
test("three awards in 200 ms", () => {
  const b = new FloatBatcher();
  for (const t of [0, 100, 200]) b.add(5, t);
  assert.deepEqual(b.live(200), [{value: 15, ruby: false, bornMs: 0, bumpMs: 200}]);
});
test("separate awards at 300 ms", () => {
  const b = new FloatBatcher();
  b.add(5, 0);
  assert.equal(b.add(5, 300).length, 2);
});
test("merge window includes 250 ms and starts at birth", () => {
  const b = new FloatBatcher();
  b.add(1, 0);
  assert.equal(b.add(1, 250).length, 1);
  assert.equal(b.add(1, 251).length, 2);
});
test("ten awards conserve expired and live amounts at every step", () => {
  const b = new FloatBatcher();
  let expired = 0, previous = [];
  for (let i = 0; i < 10; i++) {
    const t = i * 260;
    expired += sum(previous.filter(x => t - x.bornMs >= config.lifeMs));
    previous = b.add(5, t);
    assert.ok(previous.length <= 3);
    assert.equal(expired + sum(previous), (i + 1) * 5);
  }
});
test("ruby and crystal keep their types", () => {
  const b = new FloatBatcher();
  b.add(3, 0); b.add(7, 0, true); b.add(2, 20);
  assert.deepEqual(b.live(20).map(x => [x.ruby, x.value]), [[false, 5], [true, 7]]);
});
test("full with no match merges oldest pair", () => {
  const b = new FloatBatcher();
  b.add(2, 0); b.add(3, 251); b.add(4, 502);
  assert.deepEqual(b.add(7, 510, true).map(x => [x.bornMs, x.value, x.ruby]),
    [[251, 5, false], [502, 4, false], [510, 7, true]]);
});
test("full with stale same-type item merges into newest match", () => {
  const b = new FloatBatcher();
  b.add(3, 0, true); b.add(5, 0); b.add(8, 251);
  assert.deepEqual(b.add(13, 300, true).map(x => x.value), [16, 5, 8]);
  assert.equal(b.live(600).length, 1);
});
test("live returns independent snapshots", () => {
  const b = new FloatBatcher();
  b.add(5, 0)[0].value = 1;
  assert.equal(sum(b.live(599)), 5);
  assert.equal(sum(b.live(600)), 0);
});
for (const target of [7, 1000000]) {
  test("60 monotone samples to " + target, () => {
    const r = new RollingCounter();
    r.set(target, 100);
    let prev = r.value(100);
    assert.equal(prev, 0);
    for (let i = 1; i <= 60; i++) {
      const val = r.value(100 + i * 10);
      assert.ok(Number.isInteger(val) && val >= prev && val <= target);
      prev = val;
    }
    assert.equal(prev, target);
  });
}
test("punch falls linearly", () => {
  const r = new RollingCounter(1);
  assert.equal(r.punch(10), 0);
  r.set(2, 10);
  for (const [t, value] of [[10, 1], [70, 0.5], [130, 0], [200, 0]]) {
    assert.equal(r.punch(t), value);
  }
});
test("retarget from the displayed value and move down", () => {
  const r = new RollingCounter(50);
  r.set(100, 10);
  const visible = r.value(310);
  r.set(0, 310);
  assert.equal(r.value(310), visible);
  assert.equal(r.punch(310), 0);
  let prev = visible;
  for (let t = 320; t <= 910; t += 10) {
    assert.ok(r.value(t) <= prev);
    prev = r.value(t);
  }
  assert.equal(prev, 0);
});
test("same target does not restart roll or punch", () => {
  const r = new RollingCounter();
  r.set(10, 0); r.set(10, 500);
  assert.equal(r.value(600), 10);
  assert.equal(r.punch(500), 0);
});
