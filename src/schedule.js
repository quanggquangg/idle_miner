(() => {
  "use strict";
  const SCHEDULE_CONFIG = Object.freeze({
    dayMs: 240000, duskAt: 0.70, nightAt: 0.76, dawnAt: 0.96,
    staggerMs: 1500, startOffsetMs: 0, nightLight: 0.35
  });

  class Schedule {
    constructor(overrides = {}) {
      this.config = Object.freeze({...SCHEDULE_CONFIG, ...overrides});
    }
    dayIndex(tMs) {
      const {dayMs, startOffsetMs} = this.config;
      return Math.floor((tMs + startOffsetMs) / dayMs);
    }
    fraction(tMs) {
      const {dayMs, startOffsetMs} = this.config;
      return (tMs + startOffsetMs - this.dayIndex(tMs) * dayMs) / dayMs;
    }
    phaseAt(tMs) {
      const p = this.fraction(tMs);
      const {duskAt, nightAt, dawnAt} = this.config;
      if (p < duskAt) return "work";
      if (p < nightAt) return "dusk";
      if (p < dawnAt) return "night";
      return "dawn";
    }
    // Absolute game time. Workers beyond the available slots use the final slot together.
    workerTime(i, n, day, from, until) {
      if (!Number.isInteger(n) || !Number.isInteger(i) || i < 0 || i >= n) {
        throw new RangeError("Worker index must be in [0, n)");
      }
      const {dayMs, startOffsetMs, staggerMs} = this.config;
      return day * dayMs - startOffsetMs +
        Math.min(from * dayMs + i * staggerMs, until * dayMs - staggerMs);
    }
    leaveAt(i, n, day) {
      return this.workerTime(i, n, day, this.config.duskAt, this.config.nightAt);
    }
    returnAt(i, n, day) {
      return this.workerTime(i, n, day, this.config.dawnAt, 1);
    }
    wantsHome(i, n, tMs) {
      const day = this.dayIndex(tMs);
      return tMs >= this.leaveAt(i, n, day) && tMs < this.returnAt(i, n, day);
    }
    light(tMs) {
      const {duskAt, nightAt, dawnAt, nightLight} = this.config;
      const p = this.fraction(tMs);
      if (p < duskAt) return 1;
      if (p < nightAt) return 1 - (1 - nightLight) * (p - duskAt) / (nightAt - duskAt);
      if (p < dawnAt) return nightLight;
      return nightLight + (1 - nightLight) * (p - dawnAt) / (1 - dawnAt);
    }
  }
  const api = {Schedule, SCHEDULE_CONFIG};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.Schedule = api;
})();
