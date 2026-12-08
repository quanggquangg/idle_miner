"use strict";
const assert = require("node:assert/strict");
const {Schedule, SCHEDULE_CONFIG} = require("./schedule");
const s = new Schedule();
let count = 0;
function check(name, fn) { fn(); console.log("PASS", ++count, name); }
for (const [ms, phase] of [[0,"work"],[167999,"work"],[168000,"dusk"],[182400,"night"],
  [230400,"dawn"],[239999,"dawn"],[240000,"work"]]) {
  check("phase at " + ms, () => assert.equal(s.phaseAt(ms), phase));
}
for (const [idx, n, ms] of [[0,6,168000],[5,6,175500],[20,30,180900]]) {
  check("leave worker " + idx, () => assert.equal(s.leaveAt(idx,n,0),ms));
}
check("return slots and overflow", () => {
  assert.equal(s.returnAt(0,6,0),230400);
  assert.equal(s.returnAt(5,6,0),237900);
  assert.equal(s.returnAt(20,30,0),238500);
});
check("home at both individual boundaries and midnight", () => {
  for(const [ms,expected] of [[175499,false],[175500,true],[182400,true],[237899,true],[237900,false],[240000,false]]) {
    assert.equal(s.wantsHome(5,6,ms),expected);
  }
});
for (const [ms,light] of [[100000,1],[175200,0.675],[182400,0.35],[200000,0.35],[230400,0.35],[235200,0.675],[240000,1]]) {
  check("light at " + ms, () => assert.ok(Math.abs(s.light(ms)-light)<0.000001));
}
check("phases, home, light and absolute schedules across days", () => {
  const day = SCHEDULE_CONFIG.dayMs;
  for(let t=-day;t<2*day;t+=137) {
    assert.equal(s.dayIndex(t+day),s.dayIndex(t)+1);
    assert.equal(s.phaseAt(t),s.phaseAt(t+day));
    assert.equal(s.wantsHome(3,6,t),s.wantsHome(3,6,t+day));
    assert.equal(s.light(t),s.light(t+day));
    assert.ok(s.light(t)>=0 && s.light(t)<=1);
  }
  for(let i=0;i<30;i++) for(const method of ["returnAt","leaveAt"]) {
    assert.equal(s[method](i,30,10)-s[method](i,30,9),day);
  }
});
check("offset applies consistently to phases, dates, commute and light", () => {
  const offset=41000, shifted=new Schedule({startOffsetMs:offset});
  for(const t of [-42000,0,127000,158000,189400,199000]) {
    assert.equal(shifted.phaseAt(t),s.phaseAt(t+offset));
    assert.equal(shifted.dayIndex(t),s.dayIndex(t+offset));
    assert.equal(shifted.light(t),s.light(t+offset));
    assert.equal(shifted.wantsHome(0,4,t),s.wantsHome(0,4,t+offset));
  }
  assert.equal(shifted.leaveAt(0,4,2)+offset,s.leaveAt(0,4,2));
  assert.equal(shifted.returnAt(0,4,2)+offset,s.returnAt(0,4,2));
});
check("invalid worker index", () => assert.throws(()=>s.leaveAt(6,6,0),RangeError));
check("browser namespace", () => {
  const fs = require("node:fs"), vm = require("node:vm"), context = {window:{}};
  vm.runInNewContext(fs.readFileSync(require.resolve("./schedule"),"utf8"),context);
  assert.equal(new context.window.Schedule.Schedule().phaseAt(168000),"dusk");
  assert.equal(context.window.Schedule.SCHEDULE_CONFIG.nightLight,0.35);
});
