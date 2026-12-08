"use strict";
const assert = require("node:assert/strict");
const {Sfx, noteHz, nextStreak} = require("./audio");
let checks = 0;
function test(label, fn) {
  fn();
  console.log("PASS", ++checks, label);
}
function near(actual, expected, tolerance) {
  assert.ok(Math.abs(actual - expected) <= tolerance, actual + " vs " + expected);
}
test("C5", () => near(noteHz(0), 523.25, 0.01));
test("C6", () => near(noteHz(5), 1046.5, 0.02));
test("third pentatonic octave", () => near(noteHz(14), noteHz(4) * 4, 0.05));
test("900 ms continues", () => assert.equal(nextStreak(3, 900), 4));
test("901 ms resets", () => assert.equal(nextStreak(3, 901), 0));
test("cap at 14", () => assert.equal(nextStreak(14, 10), 14));
test("same timestamp advances", () => assert.equal(nextStreak(0, 0), 1));
test("all calls safe before a context exists", () => {
  Sfx.coin(10, 0); Sfx.ruby(0); Sfx.thud(0); Sfx.setMuted(true);
  assert.equal(Sfx.isMuted(), false);
  Sfx.init();
});

const oscillators = [], gains = [], saved = new Map([["cm_mute", "true"]]);
globalThis.localStorage = {getItem: k => saved.get(k), setItem: (k,v) => saved.set(k,v)};
function param() {
  return {
    events: [],
    setValueAtTime(v,t) { this.events.push([v,t]); },
    linearRampToValueAtTime(v,t) { this.events.push([v,t]); },
    cancelAndHoldAtTime() {}
  };
}
function node(fields = {}) {
  return {connect(other) { this.output = other; }, disconnect() {}, ...fields};
}
let context;
globalThis.AudioContext = class {
  constructor() { this.currentTime = 10; this.destination = node(); context = this; }
  createDynamicsCompressor() { return node(); }
  createGain() {
    const gain = node({gain: param()});
    gains.push(gain);
    return gain;
  }
  createOscillator() {
    const osc = node({frequency: param(), start(t) { this.startAt = t; }, stop(t) { this.endAt = t; }});
    oscillators.push(osc);
    return osc;
  }
};
test("restores mute and ramps through compressor", () => {
  Sfx.init(); Sfx.init();
  assert.equal(gains.length, 1);
  assert.equal(gains[0].gain.value, 0);
  assert.equal(gains[0].output.output, context.destination);
  assert.equal(Sfx.isMuted(), true);
  Sfx.setMuted(false);
  assert.deepEqual(gains[0].gain.events.at(-1), [0.5, 10.03]);
  assert.equal(saved.get("cm_mute"), "false");
});
test("first coin uses audio time and two partials", () => {
  Sfx.coin(1, 500000);
  assert.deepEqual(oscillators.map(x => x.type), ["triangle","sine"]);
  assert.deepEqual(oscillators[0].frequency.events[0], [523.25, 10]);
  assert.deepEqual(oscillators[1].frequency.events[0], [1046.5, 10]);
  assert.equal(oscillators[1].output.gain.value, 0.3);
  assert.deepEqual(oscillators[0].output.output.gain.events, [[0,10],[0.12,10.005],[0,10.14]]);
});
test("suppressed call advances pitch, batch adds delayed fifth", () => {
  Sfx.coin(1, 500039);
  assert.equal(oscillators.length, 2);
  context.currentTime = 11;
  Sfx.coin(12, 500079);
  assert.equal(oscillators.length, 6);
  near(oscillators[2].frequency.events[0][0], noteHz(2), 0.001);
  near(oscillators[4].frequency.events[0][0], noteHz(2) * 2 ** (7/12), 0.001);
  assert.equal(oscillators[4].startAt, 11.03);
});
test("ruby notes, thud pitch slide and six-note ceiling", () => {
  Sfx.ruby(900000); Sfx.thud(900000);
  assert.equal(oscillators.length, 10);
  assert.deepEqual(oscillators.slice(6,9).map(o => o.startAt), [11,11.07,11.14]);
  assert.deepEqual(oscillators[9].frequency.events, [[90,11],[50,11.12]]);
  // At 11.08 two coin notes, two ruby notes, and a thud overlap.
  context.currentTime = 11.08;
  Sfx.thud(900001); Sfx.thud(900002);
  assert.equal(oscillators.length, 11);
});
test("ruby and thud preserve the streak", () => {
  context.currentTime = 13;
  Sfx.coin(1, 500150);
  near(oscillators.at(-2).frequency.events[0][0], noteHz(3), 0.001);
});
test("storage failure does not prevent muting", () => {
  globalThis.localStorage.setItem = () => { throw Error("storage disabled"); };
  Sfx.setMuted(true);
  assert.equal(Sfx.isMuted(), true);
});

if (process.argv.includes("--browser")) runBrowser();

function runBrowser() {
  const fs = require("node:fs");
  const path = require("node:path");
  const {pathToFileURL} = require("node:url");
  const {spawnSync} = require("node:child_process");
  const browser = process.env.CHROME_BIN || [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
  ].find(p => fs.existsSync(p));
  assert.ok(browser, "Set CHROME_BIN to a Chromium browser executable");
  const profile = fs.mkdtempSync(path.join(__dirname, "qa-audio-"));
  try {
    const html = fs.readFileSync(path.join(__dirname, "audio_test.html"), "utf8");
    const base = pathToFileURL(__dirname + path.sep).href;
    const monitor = `<base href="${base}"><script>
      const errors = [];
      window.addEventListener("error", e => errors.push(e.message || "resource error"), true);
      window.addEventListener("unhandledrejection", e => errors.push(String(e.reason)));
      console.error = (...args) => errors.push(args.join(" "));
    </script>`;
    const clicks = `<script>
      const calls = {coin: 0, ruby: 0, setMuted: 0};
      for (const key of Object.keys(calls)) {
        const original = Sfx[key];
        Sfx[key] = (...args) => { calls[key]++; return original(...args); };
      }
      let started = 0;
      const start = OscillatorNode.prototype.start;
      OscillatorNode.prototype.start = function(...args) { started++; return start.apply(this, args); };
      ['coin','chain','batch','ruby','mute'].forEach((id, i) =>
        setTimeout(() => document.getElementById(id).click(), i * 400));
      setTimeout(() => {
        const ok = calls.coin === 12 && calls.ruby === 1 && calls.setMuted === 1 &&
          started > 0 && Sfx.isMuted() && errors.length === 0;
        document.body.dataset.result = ok ? 'pass' : 'fail';
        document.body.dataset.details = JSON.stringify({calls, started, errors});
      }, 3000);
    </script>`;
    const probe = path.join(profile, "audio_probe.html");
    fs.writeFileSync(probe, html.replace('<script src="audio.js">', monitor + '<script src="audio.js">')
      .replace("</html>", clicks + "</html>"));
    const result = spawnSync(browser, ["--headless=new", "--in-process-gpu",
      ...(process.env.IDLE_MINE_TEST_NO_SANDBOX === "1" ? ["--no-sandbox"] : []),
      "--disable-features=AudioServiceOutOfProcess", "--disable-software-rasterizer",
      "--disable-gpu", "--disable-extensions", "--no-first-run", "--allow-file-access-from-files",
      "--autoplay-policy=no-user-gesture-required", "--virtual-time-budget=5000", "--dump-dom",
      "--user-data-dir=" + profile, pathToFileURL(probe).href],
      {encoding: "utf8", timeout: 30000, windowsHide: true});
    const body = (result.stdout || "").match(/<body[^>]*>/)?.[0] || "";
    assert.ok(body.includes('data-result="pass"'), body || result.error || String(result.status) + " " + result.stderr);
    console.log("PASS", path.basename(browser), "headless, 5 buttons, Web Audio scheduled, 0 page/console errors.");
  } finally {
    if (path.dirname(profile) === __dirname && path.basename(profile).startsWith("qa-audio-")) {
      fs.rmSync(profile, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
    }
  }
}
