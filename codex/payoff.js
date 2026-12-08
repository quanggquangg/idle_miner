(() => {
  "use strict";
  const PAYOFF_CONFIG = Object.freeze({
    mergeMs: 250, lifeMs: 600, maxLive: 3, rollMs: 600, punchMs: 120
  });
  const c = PAYOFF_CONFIG;

  class FloatBatcher {
    constructor() {
      this.items = [];
    }
    prune(tMs) {
      this.items = this.items.filter(item => tMs - item.bornMs < c.lifeMs);
    }
    add(value, tMs, isRuby = false) {
      this.prune(tMs);
      const ruby = Boolean(isRuby);
      const full = this.items.length === c.maxLive;
      const latest = this.items.slice().reverse().find(item => item.ruby === ruby);
      if (latest && (full || tMs - latest.bornMs <= c.mergeMs)) {
        latest.value += value;
        latest.bumpMs = tMs;
      } else {
        // With two possible types, no match means all existing items share one type.
        if (full) {
          const oldest = this.items.shift();
          this.items[0].value += oldest.value;
          this.items[0].bumpMs = tMs;
        }
        this.items.push({value, ruby, bornMs: tMs, bumpMs: tMs});
      }
      return this.live(tMs);
    }
    live(tMs) {
      this.prune(tMs);
      return this.items.map(item => ({...item}));
    }
  }

  class RollingCounter {
    constructor(initial = 0) {
      this.from = this.target = Math.round(initial);
      this.startMs = 0;
      this.punchStart = -Infinity;
    }
    set(target, tMs) {
      target = Math.round(target);
      if (target === this.target) return;
      this.from = this.value(tMs);
      this.punchStart = target > this.target ? tMs : -Infinity;
      this.startMs = tMs;
      this.target = target;
    }
    value(tMs) {
      const elapsed = tMs - this.startMs;
      if (elapsed <= 0) return this.from;
      if (elapsed >= c.rollMs) return this.target;
      return Math.round(this.from + (this.target - this.from) * (elapsed / c.rollMs));
    }
    punch(tMs) {
      const elapsed = tMs - this.punchStart;
      return elapsed < 0 ? 0 : Math.max(0, 1 - elapsed / c.punchMs);
    }
  }
  const api = {FloatBatcher, RollingCounter, PAYOFF_CONFIG};
  if (typeof window !== "undefined") window.Payoff = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
