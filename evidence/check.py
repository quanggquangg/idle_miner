#!/usr/bin/env python3
"""Kiểm nghiệm thu "Mỏ pha lê": tiêu chí đợt 2 (goi-viec-2.md mục 5), 14–21 đợt 3 (goi-viec-3.md mục 7; tiêu chí 7 và 12 thay bằng 18)
và N1–N11 gói việc nhân vật 2 (goi-viec-nhan-vat-2.md mục 4, thay N1–N9 của goi-viec-nhan-vat.md; N12 = ghi bằng chứng).
In ĐẠT/KHÔNG ĐẠT kèm số đo từng dòng.
B1–B10: gói việc lò trả thưởng (goi-viec-lo.md mục 9; ảnh vào evidence/lo/; chạy riêng bằng --lo).
L1 cộng flow().injected (viên addBelt thêm) vào tổng phải có; tiêu chí 10 chấp nhận loại nguồn sáng rubyflash.
L1–L14: gói việc A dòng đá vật lý (goi-viec-vat-ly.md mục 9; thay V1–V8 và N6); ảnh vào evidence/vl/, file phụ evidence/vl/phu/.
Sửa theo gói A: tiêu chí 5 = sau 60 giây số pha lê > 60; 6 và 11 dùng 8 ô (A B C D E F G I); 10 bỏ kind bullet, muzzle; 2 ngưỡng 240 KB.
C1–C14: gói việc nhà thợ (goi-viec-nha-tho.md mục 10; ảnh vào evidence/nha/; chạy riêng bằng --nha). Sửa phép cũ theo mục 9 và 1b.14:
  6, 9, N7 tối đa 6 thợ đào / 6 thợ khuân (9 và N7 chạy thêm 15 s để thợ mới đi tới chỗ làm); L10 khởi đầu 1 thợ đào; L11 C cần B (mua B trước, cho đủ tiền);
  B6 phần mua: bộ đếm nhảy ngay về giá trị thật (8.1) thay cho chạy lùi; các phép có mốc vượt giây 168 (B1, B2, L1 t=330, L5, L6, L8, vach-5-muc,
  dong-4-muc, nhịp 300 s) chạy với sleep=0; tiêu chí 2 ngưỡng cỡ file 256 KB (thêm 23 sprite + schedule.js).
  buy_all cho 10.000.000 pha lê (giá mới); L4 dùng hit(143, 1) vì máu ô độ sâu 1 là 0,5 (1 máu = 2 ô như trước 2 máu = 2 ô).
Chạy: python3 /home/claude/crystal-mine/evidence/check.py
  (ảnh cảnh vào evidence/v3/, file phụ vào evidence/v3/phu/; bằng chứng nhân vật vào evidence/nv2/, file phụ evidence/nv2/phu/)"""
import base64, io, json, os, subprocess, sys
from collections import Counter
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = __import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
EV = ROOT + '/evidence'
OUT = EV + '/v3'
AUX = OUT + '/phu'
NVDIR = EV + '/nv'
HTML = ROOT + '/index.html'
URL = 'file://' + HTML
PXTOOL = '/root/.claude/skills/synced/5b367f43-4674-4c7a-ac19-74316ca9b323_615aad26-cd8c-45c7-838a-f1790338156a/pixel-art-sprites/scripts/pxtool.py'
PAL = json.load(open(ROOT + '/src/pal.json'))
PALETTE = [v.lower() for v in PAL.values()]
os.makedirs(AUX, exist_ok=True)
results = []

def report(n, ok, msg):
    results.append(ok)
    print(f"{n}. {'ĐẠT' if ok else 'KHÔNG ĐẠT'} — {msg}", flush=True)

COLORS_JS = """() => { const c = __demo.logicCanvas, d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, s = new Set();
  for (let i = 0; i < d.length; i += 4) s.add('#' + ((1 << 24) | (d[i] << 16) | (d[i+1] << 8) | d[i+2]).toString(16).slice(1));
  return [...s]; }"""

def new_page(b, q='paused=1'):
    pg = b.new_page(viewport={'width': 1180, 'height': 740})
    pg.msgs = []
    pg.on('console', lambda m: pg.msgs.append(f'{m.type}: {m.text}') if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: pg.msgs.append(f'pageerror: {e}'))
    pg.goto(URL + '?' + q)
    pg.wait_for_function('window.__demo !== undefined')
    return pg

def buy_all(pg):
    pg.evaluate('__demo.give(10000000, 100)')   # gói việc nhà thợ: giá mới (F gốc 2.400, ×2,2 mỗi cấp) cần ≈ 190.000 cho đủ 8 ô cấp 5
    for _ in range(10):
        for k in 'ABCDEFGI': pg.evaluate(f"__demo.buy('{k}')")

def png_of(pg, expr, path):
    url = pg.evaluate(expr)
    open(path, 'wb').write(base64.b64decode(url.split(',')[1]))
    return path


# ------------------------------------------------------------ B1–B10: gói việc lò trả thưởng (goi-viec-lo.md mục 9)
# Chạy riêng: python3 evidence/check.py --lo
LO = EV + '/lo'; LOAUX = LO + '/phu'
DTMS = 1000 / 60
# cô lập (mục 7): tắt đào, tắt nhận mẻ mới, bước tới khi không còn viên nào trên tay thợ khuân hay trên băng
ISO = """() => { __demo.setMining(false); __demo.setCarriers(false);
  for (let i = 0; i < 3000; i++) { const f = __demo.flow(); if (f.carried.n + f.carried.r + f.belt.n + f.belt.r === 0) return i; __demo.step(100); } return -1; }"""
# bước từng 1/60 s tới khi delivered (n hoặc r) tăng; trả số bước
UNTIL = """(k) => { const d0 = __demo.flow().delivered[k]; for (let i = 0; i < 1200; i++) { __demo.step(1000 / 60); if (__demo.flow().delivered[k] > d0) return i + 1; } return -1; }"""
F_Y, F_X = 96, 6

def lo_checks(b):
    os.makedirs(LOAUX, exist_ok=True)
    def page(q='paused=1'):
        pg = new_page(b, q); return pg
    def logic(pgx):
        u = pgx.evaluate("__demo.logicCanvas.toDataURL('image/png')")
        return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB')
    def tot(f): return sum(f[k]['n'] + f[k]['r'] for k in ['wall', 'falling', 'heap', 'shovel', 'spoon', 'clump', 'pile', 'carried', 'belt', 'delivered'])

    # B1: băng từng viên + bảo toàn L1 (cộng injected)
    r1, ok = [], True
    for T in (5, 30, 120, 330):
        pv = page(f'paused=1&t={T}' + ('&sleep=0' if T > 168 else ''))
        f = pv.evaluate('__demo.flow()'); w = pv.evaluate('__demo.wall()'); items = pv.evaluate('__demo.beltItems()')
        exp = 120 + f['walls'] * w['total'] + f['injected']['n'] + f['injected']['r']
        nn = sum(1 for it in items if not it['ruby']); nr = sum(1 for it in items if it['ruby'])
        good = tot(f) == exp and (T != 120 or (f['belt']['n'] == nn and f['belt']['r'] == nr))
        ok &= good
        r1.append(f"t={T}: tổng {tot(f)} = {exp}" + (f"; belt.n {f['belt']['n']} = số vật thường {nn}, belt.r {f['belt']['r']} = ruby {nr}, u: {[round(it['u'], 1) for it in items]}" if T == 120 else ''))
        pv.close()
    report('B1', ok, ' | '.join(r1))

    # B2: tiền theo viên
    pv = page('paused=1&t=120&sleep=0')   # 1b.14: tới 300 s nên tắt giờ ngủ
    a = pv.evaluate("[__demo.state.crystals, __demo.flow().delivered.n]")
    pv.evaluate('__demo.step(180000)')
    c = pv.evaluate("[__demo.state.crystals, __demo.flow().delivered.n]"); pv.close()
    pv = page()
    pv.evaluate('__demo.give(100000, 10)')
    bought = pv.evaluate("['A', 'B', 'D', 'E', 'F', 'I'].map(k => [k, __demo.buy(k), __demo.state.crystals, __demo.state.rubies])")
    iso = pv.evaluate(ISO)
    r = pv.evaluate("""() => { const c0 = __demo.state.crystals, acc0 = __demo.payoff().valueAcc, v = __demo.caps().value, d0 = __demo.flow().delivered.n;
        __demo.addBelt(10, false); __demo.step(4000);
        return [c0, acc0, v, __demo.state.crystals, __demo.payoff().valueAcc, __demo.flow().delivered.n - d0, __demo.flow().belt.n]; }""")
    pv.close()
    want = int(10 * r[2] + r[1])
    ok2 = a[0] - 60 == a[1] and c[0] - 60 == c[1] and all(x[1] for x in bought) and iso >= 0 and r[3] - r[0] == want and 0 <= r[4] < 1 and r[5] == 10
    report('B2', ok2, f"không mua: t=120 pha lê−60 = {a[0] - 60}, delivered.n = {a[1]}; t=300: {c[0] - 60} = {c[1]}. Mua A,B,D,E,F,I (pha lê/ruby sau từng lần: "
           + ', '.join(f"{k}→{cc}/{rr}" for k, _, cc, rr in bought) + f"); cô lập {iso * 100} ms; addBelt(10) + step(4000): giao {r[5]}, "
           f"giá mỗi viên {r[2]}, valueAcc trước {r[1]}, pha lê {r[0]} → {r[3]} (+{r[3] - r[0]}, cần floor(10×{r[2]}+{r[1]}) = {want}), valueAcc sau {r[4]}")

    # B3: nhịp nhún + đế lò đứng yên
    pv = page('paused=1&t=0'); iso = pv.evaluate(ISO); pv.evaluate("__demo.setLightMode('off')")
    pv.evaluate('__demo.addBelt(1, false)'); n0 = pv.evaluate(UNTIL, 'n')
    seq = pv.evaluate(f"""() => {{ const out = [], rows = {{}}; const grab = () => {{ const d = __demo.logicCanvas.getContext('2d').getImageData({F_X}, {F_Y + 41}, 54, 7).data; return Array.from(d).join(','); }};
        for (let i = 0; i < 16; i++) {{ const s = __demo.payoff().squash; out.push(s); if (!(s in rows)) rows[s] = grab(); __demo.step(1000 / 60); }}
        return [out, rows]; }}""")
    pv.close()
    runs = []
    for s in seq[0]:
        if runs and runs[-1][0] == s: runs[-1][1] += 1
        else: runs.append([s, 1])
    rows = seq[1]
    same = len(rows) == 3 and rows['squash'] == rows['stretch'] == rows['none']
    ms = {k: v * DTMS for k, v in runs}
    ok3 = n0 > 0 and [k for k, _ in runs] == ['squash', 'stretch', 'none'] and abs(ms['squash'] - 60) <= DTMS + 0.01 and abs(ms['stretch'] - 60) <= DTMS + 0.01 and same
    report('B3', ok3, f"chuỗi sau lần giao: {[(k, n) for k, n in runs]} bước → squash {ms.get('squash', 0):.1f} ms, stretch {ms.get('stretch', 0):.1f} ms (60 ± 16,7); "
           f"'off', 7 hàng đáy lò y {F_Y + 41}–{F_Y + 47} x {F_X}–{F_X + 53} giống hệt ở 3 trạng thái: {same}")

    # B4 + B5 (phần đầu) + B6: cùng một mẻ 5 viên trên trang cô lập
    pv = page('paused=1&t=0'); iso = pv.evaluate(ISO)
    s = pv.evaluate("""() => { const p0 = __demo.payoff(), c0 = __demo.state.crystals, out = [];
        __demo.addBelt(5, false); const d0 = __demo.flow().delivered.n;
        for (let i = 0; i < 300; i++) { __demo.step(1000 / 60); const p = __demo.payoff(), f = __demo.flow();
          out.push({ t: i + 1, d: f.delivered.n - d0, puffs: p.puffs, floats: p.floats, shownC: p.shownC, c: __demo.state.crystals, punch: p.punchC, flies: p.flies }); }
        return [p0, __demo.payoff(), out, c0]; }""")
    p0, p1, smp, c0 = s
    dsq = p1['squashStarts'] - p0['squashStarts']; dth = p1['sfx']['thud'] - p0['sfx']['thud']; dco = p1['sfx']['coin'] - p0['sfx']['coin']
    mxp = max(x['puffs'] for x in smp)
    report('B4', dco == 5 and dsq in (2, 3) and dth == dsq and mxp <= 2,
           f"addBelt(5) + 5000 ms: sfx.coin +{dco} (= 5), squashStarts +{dsq} (2 hoặc 3), sfx.thud +{dth} (= squashStarts), puffs lớn nhất {mxp} (≤ 2), pha lê bay lớn nhất {max(x['flies'] for x in smp)}")
    seen = {}
    for x in smp:
        for fl in x['floats']:
            k = (fl['bornMs'], fl['ruby']); seen[k] = max(seen.get(k, 0), fl['value'])
    mxf = max(len(x['floats']) for x in smp)
    pv2 = page()
    mx120 = pv2.evaluate("() => { let m = 0, n = 0; for (let i = 0; i < 1200; i++) { __demo.step(100); const k = __demo.payoff().floats.length; m = Math.max(m, k); n += k > 0; } return [m, n]; }")
    pv2.close()
    report('B5', mxf <= 3 and sum(seen.values()) == 5 and mx120[0] <= 3,
           f"mẻ 5 viên (giá 1): tối đa {mxf} số bay cùng lúc (≤ 3); các số bay (giá trị lớn nhất) {sorted(seen.values(), reverse=True)} tổng {sum(seen.values())} (= 5); "
           f"chạy thường 120 s, mẫu 100 ms: tối đa {mx120[0]} số (≤ 3), {mx120[1]}/1200 mẫu có số bay")
    # B6: bộ đếm
    deliv = [x['t'] for i, x in enumerate(smp) if x['d'] > (smp[i - 1]['d'] if i else 0)]
    last = deliv[-1]
    mono = all(smp[i]['shownC'] >= smp[i - 1]['shownC'] for i in range(1, len(smp)))
    reach = next((x['t'] for x in smp if x['t'] >= last and x['shownC'] == x['c']), None)
    lag = (reach - last) * DTMS if reach else 1e9
    punch_after = [smp[t - 1]['punch'] for t in deliv]
    zero_at = next((x['t'] for x in smp if x['t'] > last and x['punch'] == 0), None)
    pz = (zero_at - last) * DTMS if zero_at else 1e9
    r6 = pv.evaluate("""() => { const c0 = __demo.state.crystals, ok = __demo.buy('A'), out = [];
        for (let i = 0; i < 60; i++) { __demo.step(1000 / 60); const p = __demo.payoff(); out.push([p.shownC, __demo.state.crystals]); } return [c0, ok, out]; }""")
    pv.close()
    sh = [x[0] for x in r6[2]]; tgt = r6[2][-1][1]
    down = all(sh[i] <= sh[i - 1] for i in range(1, len(sh)))
    reach2 = next((i + 1 for i, v in enumerate(sh) if v == tgt), None)
    mids = len(set(sh)) - 1
    # gói việc nhà thợ 8.1: mua làm số giảm thì bộ đếm nhảy ngay về giá trị thật (không chạy lùi): bằng state ngay bước đầu, không giá trị trung gian
    ok6 = mono and lag <= 600 + 2 * DTMS and min(punch_after) > 0.8 and abs(pz - 120) <= 2 * DTMS + 0.01 and r6[1] and down and reach2 == 1 and mids == 0
    report('B6', ok6, f"5 viên giao ở bước {deliv}: shownC không giảm {mono}; bằng state ({smp[-1]['c']}) sau viên cuối {lag:.0f} ms (≤ 600 + 2 bước); "
           f"punchC ngay sau mỗi lần giao {[round(v, 2) for v in punch_after]} (> 0,8), về 0 sau {pz:.0f} ms (120 ± 2 bước); "
           f"buy('A') {r6[0]} → {tgt}: shownC không tăng {down}, {mids} giá trị trung gian (= 0), bằng state ngay bước thứ {reach2} (= 1, nhảy ngay theo 8.1)")

    # B7: ruby
    pv = page('paused=1&t=0'); iso = pv.evaluate(ISO)
    r7 = pv.evaluate("""() => { const p0 = __demo.payoff(), r0 = __demo.state.rubies; __demo.addBelt(1, true);
        const d0 = __demo.flow().delivered.r; let n = 0; while (__demo.flow().delivered.r === d0 && n++ < 600) __demo.step(1000 / 60);
        const p1 = __demo.payoff(), rf = []; let burst = 0, fl = [];
        for (let i = 0; i < 40; i++) { const p = __demo.payoff(); if (p.burst) burst++; rf.push(__demo.lights().some(l => l.kind === 'rubyflash')); fl.push(p.floats.filter(f => f.ruby)); __demo.step(1000 / 60); }
        __demo.setLightMode('old'); __demo.addBelt(1, true); n = 0; const d1 = __demo.flow().delivered.r; while (__demo.flow().delivered.r === d1 && n++ < 600) __demo.step(1000 / 60);
        const old = __demo.lights().filter(l => l.kind === 'rubyflash'); __demo.setLightMode('new');
        return [p0, p1, r0, __demo.state.rubies, burst, rf, fl[0], old, p1.floats]; }""")
    pv.close()
    p0, p1 = r7[0], r7[1]
    rf = r7[5]; rf_n = next((i for i, v in enumerate(rf) if not v), len(rf))
    rubyfl = [f for f in r7[8] if f['ruby']]
    ok7 = (p1['sfx']['ruby'] - p0['sfx']['ruby'] == 1 and p1['sfx']['coin'] == p0['sfx']['coin'] and abs(r7[4] * DTMS - 280) <= DTMS + 0.01
           and len(rubyfl) == 1 and rubyfl[0]['value'] == 1 and r7[3] - r7[2] == 2 and all(rf[:rf_n]) and not any(rf[rf_n:]) and abs(rf_n * DTMS - 200) <= DTMS + 0.01
           and len(r7[7]) == 1 and p1['squash'] == 'squash')
    report('B7', ok7, f"addBelt(1, true): sfx.ruby +{p1['sfx']['ruby'] - p0['sfx']['ruby']}, sfx.coin +{p1['sfx']['coin'] - p0['sfx']['coin']}; burst {r7[4]} bước = {r7[4] * DTMS:.0f} ms (280 ± 1 bước); "
           f"số bay ruby {[(f['value'], f['ruby']) for f in rubyfl]}; rubies +{r7[3] - r7[2]} sau 2 ruby (lần 2 ở 'old'); rubyflash có trong {rf_n * DTMS:.0f} ms rồi hết ('new'), ở 'old' có {len(r7[7])} nguồn {[(l['r'], l['c']) for l in r7[7]]}; nhún ngay {p1['squash']}")

    # B8: tất định
    runs = []
    for _ in range(2):
        pv = page('paused=1&t=60'); runs.append(pv.evaluate("JSON.stringify([__demo.state, __demo.flow(), __demo.payoff()])")); pv.close()
    alt = []
    for js in ("__demo.step(60000)", "__demo.sfxInit(); Sfx.setMuted(true); __demo.setLightMode('off'); __demo.step(60000)"):
        pv = page('paused=1'); pv.evaluate(f"() => {{ {js}; }}"); alt.append(pv.evaluate("JSON.stringify([__demo.state, __demo.flow()])")); pv.close()
    sf = json.loads(runs[0]); base2 = json.dumps(json.loads(runs[0])[:2])
    ok8 = runs[0] == runs[1] and alt[0] == alt[1] and json.dumps(json.loads(alt[0])) == base2
    report('B8', ok8, f"hai lần ?paused=1&t=60 giống hệt (state + flow + payoff): {runs[0] == runs[1]}; step(60000) có sfxInit + setMuted(true) + ánh sáng 'off' ≡ không: {alt[0] == alt[1]}, ≡ ?t=60: {json.dumps(json.loads(alt[0])) == base2}; "
           f"pha lê {sf[0]['crystals']}, delivered {sf[1]['delivered']}, sfx {sf[2]['sfx']}")

    # B9: hiệu năng (như L12)
    pv = page(); buy_all(pv); pv.evaluate("__demo.setLightMode('new')"); pv.evaluate('__demo.step(3000)')
    npile = pv.evaluate('__demo.state.pile.amount'); npile = pv.evaluate(f'__demo.addPile({max(0, 1500 - npile)})')
    pv.evaluate('__demo.perf(60)'); tk, rd = pv.evaluate('__demo.perf(600)')
    nb = pv.evaluate('__demo.beltItems().length')
    pv.close()
    mt, mr = sum(tk) / len(tk), sum(rd) / len(rd)
    report('B9', mt + mr <= 6, f"đủ nâng cấp, đống {npile} hạt, 600 khung 'new': tick TB {mt:.3f} ms, vẽ TB {mr:.3f} ms, tổng {mt + mr:.3f} (≤ 6); vật trên băng lúc cuối {nb}")

    # B10: bằng chứng ảnh
    Z = 8; BOX = (0, 80, 110, 150)
    def crop(im, box=BOX): return im.crop(box)
    def strip(ims, path, z, cols=None, gap=2):
        cols = cols or len(ims); w, h = ims[0].size; rows = (len(ims) + cols - 1) // cols
        o = Image.new('RGB', (cols * w + gap * (cols - 1), rows * h + gap * (rows - 1)), (0, 0, 0))
        for i, im in enumerate(ims): o.paste(im, ((i % cols) * (w + gap), (i // cols) * (h + gap)))
        o.resize((o.width * z, o.height * z), Image.NEAREST).save(path)
    info = {}
    # 6 khung: trước giao, lún, bật, lửa bùng (fire_flash khung 1), khói đang bay, số bay
    pv = page('paused=1&t=0'); pv.evaluate(ISO); pv.evaluate("__demo.setLightMode('new')"); pv.evaluate('__demo.addBelt(1, false)')
    nd = pv.evaluate(UNTIL, 'n')   # số bước từ addBelt tới lần giao
    pv.close()
    pv = page('paused=1&t=0'); pv.evaluate(ISO); pv.evaluate("__demo.setLightMode('new')"); pv.evaluate('__demo.addBelt(1, false)')
    for _ in range(nd - 6): pv.evaluate('__demo.step(1000 / 60)')
    PH = "(() => { const p = __demo.payoff(); return ['t=' + Math.round(__demo.t), p.squash, 'khói ' + p.puffs, 'số ' + p.floats.length, 'bay ' + p.flies]; })()"
    frames = {'truoc': (crop(logic(pv)), pv.evaluate(PH))}   # 6 bước (100 ms) trước bước giao
    for _ in range(6): pv.evaluate('__demo.step(1000 / 60)')
    want6 = {1: 'lun', 4: 'lua', 6: 'bat', 13: 'khoi', 24: 'so'}   # k bước sau bước giao (bước giao: k = 0)
    for k in range(1, 25):
        pv.evaluate('__demo.step(1000 / 60)')
        if k in want6: frames[want6[k]] = (crop(logic(pv)), pv.evaluate(PH))
    pv.close()
    order = ['truoc', 'lun', 'lua', 'bat', 'khoi', 'so']
    tms = {'truoc': -6 * DTMS, 'lun': 1 * DTMS, 'lua': 4 * DTMS, 'bat': 6 * DTMS, 'khoi': 13 * DTMS, 'so': 24 * DTMS}
    strip([frames[k][0] for k in order], f'{LO}/lo-6-khung.png', Z, cols=3, gap=2)
    info['lo-6-khung'] = ', '.join(f"{k} ({tms[k]:+.0f} ms so với bước giao) {frames[k][1]}" for k in order)
    # ruby 4 khung
    pv = page('paused=1&t=0'); pv.evaluate(ISO); pv.evaluate("__demo.setLightMode('new')"); pv.evaluate('__demo.addBelt(1, true)'); pv.evaluate(UNTIL, 'r')
    rb = []
    for k in range(17):
        if k in (0, 5, 9, 13): rb.append(crop(logic(pv)))   # 0, 83, 150, 217 ms → khung 0, 1, 2, 3 (70 ms/khung)
        pv.evaluate('__demo.step(1000 / 60)')
    pv.close()
    strip(rb, f'{LO}/ruby-4-khung.png', Z, gap=2)
    # băng chuyền ≥ 5 viên rời nhau; pha lê bay giữa đường; bộ đếm thường/nảy; cảnh 3x lúc giao
    pv = page('paused=1&t=0'); pv.evaluate(ISO); pv.evaluate("__demo.setLightMode('new')")
    normal = logic(pv).crop((304, 170, 380, 214))
    pv.evaluate('__demo.addBelt(6, false)'); pv.evaluate('__demo.step(1300)')
    items = pv.evaluate('__demo.beltItems()')
    logic(pv).crop((52, 108, 104, 146)).resize((52 * Z, 38 * Z), Image.NEAREST).save(f'{LO}/bang-chuyen.png')
    info['bang-chuyen'] = f"{sum(1 for it in items if it['u'] >= 0)} viên đã hiện, u = {[round(it['u'], 1) for it in items]}"
    n = pv.evaluate(UNTIL, 'n')
    canh = logic(pv); canh.resize((canh.width * 3, canh.height * 3), Image.NEAREST).save(f'{LO}/canh-3x.png')
    punch = logic(pv).crop((304, 170, 380, 214)); pc = pv.evaluate('__demo.payoff().punchC')
    o = Image.new('RGB', (76 * 2 + 4, 44), (0, 0, 0)); o.paste(normal, (0, 0)); o.paste(punch, (80, 0))
    o.resize((o.width * Z, o.height * Z), Image.NEAREST).save(f'{LO}/bo-dem-nay.png')
    def top_row(im, x0, x1):   # hàng trên cùng có điểm khác nền khung (mã 1) trong cột x0..x1 của vùng bộ đếm, hàng 2–19 (hàng pha lê)
        bg = tuple(int(PAL['1'][k:k + 2], 16) for k in (1, 3, 5))
        return next(y for y in range(2, 20) if any(im.getpixel((x, y)) != bg for x in range(x0, x1)))
    lift = [top_row(normal, 6, 13) - top_row(punch, 6, 13), top_row(normal, 18, 30) - top_row(punch, 18, 30)]
    info['bo-dem-nay'] = f"trái: trước khi giao; phải: bước giao, punchC {pc:.2f}; biểu tượng / số pha lê nâng {lift} điểm"
    for _ in range(15): pv.evaluate('__demo.step(1000 / 60)')   # 250 ms: pha lê bay ở giữa đường
    fl = pv.evaluate('__demo.payoff().flies')
    im = logic(pv); im.resize((im.width * 3, im.height * 3), Image.NEAREST).save(f'{LO}/bay-ve-bo-dem.png')
    info['bay-ve-bo-dem'] = f"250 ms sau lần giao đầu, {fl} pha lê đang bay"
    pv.close()
    # lo.gif: 3 s, 20 khung/giây, vùng lò ×4; mẻ 5 viên rồi 1 ruby
    pv = page('paused=1&t=0'); pv.evaluate(ISO); pv.evaluate("__demo.setLightMode('new')")
    pv.evaluate('__demo.addBelt(5, false)'); pv.evaluate('__demo.step(1570)'); pv.evaluate('__demo.addBelt(1, true)'); pv.evaluate('__demo.step(230)')
    d0 = pv.evaluate('__demo.flow().delivered')
    gif = []
    for i in range(60):
        gif.append(crop(logic(pv)).resize((110 * 4, 70 * 4), Image.NEAREST)); pv.evaluate('__demo.step(50)')
    d1 = pv.evaluate('__demo.flow().delivered'); pv.close()
    # một bảng màu chung cho cả 60 khung (MAXCOVERAGE: sai số màu lớn nhất nhỏ, vùng đứng yên không nhấp nháy giữa các khung)
    mont = Image.new('RGB', (110, 70 * len(gif)))
    for i, g in enumerate(gif): mont.paste(g.resize((110, 70), Image.NEAREST), (0, 70 * i))
    gpal = mont.quantize(colors=255, method=Image.Quantize.MAXCOVERAGE, dither=Image.Dither.NONE)
    pal_frames = [g.quantize(palette=gpal, dither=Image.Dither.NONE) for g in gif]
    gerr = max(max(abs(x - y) for x, y in zip(g.resize((110, 70), Image.NEAREST).tobytes(), q.convert('RGB').resize((110, 70), Image.NEAREST).tobytes())) for g, q in zip(gif[::6], pal_frames[::6]))
    pal_frames[0].save(f'{LO}/lo.gif', save_all=True, append_images=pal_frames[1:], duration=50, loop=0, disposal=1)
    strip([g.resize((110, 70), Image.NEAREST) for g in gif], f'{LOAUX}/lo-gif-60-khung.png', 2, cols=10, gap=2)
    info['lo.gif'] = f"60 khung × 50 ms, sai số màu GIF lớn nhất {gerr}/255; trong GIF giao {d1['n'] - d0['n']} viên thường + {d1['r'] - d0['r']} ruby"
    names = ['lo-6-khung.png', 'bay-ve-bo-dem.png', 'ruby-4-khung.png', 'bang-chuyen.png', 'bo-dem-nay.png', 'canh-3x.png', 'lo.gif']
    have = [x for x in names if os.path.exists(f'{LO}/{x}')]
    ok10 = len(have) == 7 and lift == [1, 1] and d1['n'] - d0['n'] == 5 and d1['r'] - d0['r'] == 1 and sum(1 for it in items if it['u'] >= 0) >= 5
    report('B10', ok10, f"{LO}: {len(have)}/7 tệp; " + '; '.join(f"{k}: {v}" for k, v in info.items()))

# ------------------------------------------------------------ C1–C14: gói việc nhà thợ (goi-viec-nha-tho.md mục 10; ảnh vào evidence/nha/; chạy riêng bằng --nha)
NHA = EV + '/nha'
# kịch bản 1b.13: trước t = 150 s cho tiền rồi mua B ba lần và D hai lần (4 thợ đào ở giàn tầng 0–3, 3 thợ khuân)
SETUP = "() => { __demo.step(1000); __demo.give(100000, 0); for (const k of ['B', 'B', 'B', 'D', 'D']) __demo.buy(k); return __demo.workers().length; }"
TO = "(sec) => { const d = sec * 1000 - __demo.t; if (d > 0) __demo.step(d); return __demo.t; }"
ST10 = ['wall', 'falling', 'heap', 'shovel', 'spoon', 'clump', 'pile', 'carried', 'belt', 'delivered']

def nha_checks(b):
    os.makedirs(NHA, exist_ok=True)
    def page(q='paused=1'): return new_page(b, q)
    def logic(pgx):
        u = pgx.evaluate("__demo.logicCanvas.toDataURL('image/png')")
        return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB')
    def strip(ims, path, z, cols=None, gap=2):
        cols = cols or len(ims); w, h = ims[0].size; rows = (len(ims) + cols - 1) // cols
        o = Image.new('RGB', (cols * w + gap * (cols - 1), rows * h + gap * (rows - 1)), (0, 0, 0))
        for i, im in enumerate(ims): o.paste(im, ((i % cols) * (w + gap), (i // cols) * (h + gap)))
        o.resize((o.width * z, o.height * z), Image.NEAREST).save(path)
    def tot(f): return sum(f[k]['n'] + f[k]['r'] for k in ST10)
    info = {}

    # C1 khởi đầu
    pv = page('paused=1&t=0')
    w1 = pv.evaluate('__demo.workers()'); c1 = pv.evaluate('__demo.caps()')
    kinds = Counter(w['kind'] for w in w1)
    report('C1', len(w1) == 3 and kinds == Counter(miner=1, loader=1, carrier=1) and all(w['where'] == 'post' for w in w1) and c1['miners'] == 1 and c1['carriers'] == 1,
           f"?t=0: workers {[(w['kind'], w['where'], round(w['x'], 1)) for w in w1]}; caps miners {c1['miners']}, carriers {c1['carriers']}")
    # C2 giá và điều kiện mở
    cost0 = c1['cost']
    pv.evaluate('__demo.give(100000, 10)')
    r2 = pv.evaluate("""() => { const pre = ['C', 'E', 'F', 'G', 'I'].map(k => [k, __demo.buy(k)]), post = [];
        for (const k of ['B', 'C', 'G', 'D', 'E', 'F', 'I', 'A']) post.push([k, __demo.buy(k)]);
        return [pre, post, __demo.caps().cost]; }""")
    want2 = {'A': 30, 'B': 160, 'C': 1440, 'D': 80, 'E': 60, 'F': 2400, 'G': 960}
    ok2 = all(cost0[k] == v for k, v in want2.items()) and not any(x[1] for x in r2[0]) and all(x[1] for x in r2[1]) and r2[2]['B'] == 256 and r2[2]['D'] == 128 and r2[2]['A'] == 66
    report('C2', ok2, f"giá đầu {cost0}; khi chưa có ô điều kiện: {r2[0]}; mua lần lượt (B, C, G, D, E, F, I, A): {r2[1]}; giá cấp kế B {r2[2]['B']} (256), D {r2[2]['D']} (128), A {r2[2]['A']} (66)")
    pv.close()
    # C3 máu và giá trị
    pv = page('paused=1&t=0')
    c3a = pv.evaluate('__demo.caps()')
    pv.close()
    pv = page('paused=1&sleep=0')
    r3 = pv.evaluate("""() => { __demo.give(100000, 0); for (let i = 0; i < 5; i++) { __demo.buy('A'); __demo.buy('B'); }
        let n = 0; while (__demo.flow().walls < 2 && n++ < 2000) __demo.step(1000);
        const c = __demo.caps(); return [__demo.t, c.hpCell, c.valueMul, __demo.state.depth, c.hpTable]; }""")
    pv.close()
    hp = [0.375, 7.85835, 14.07365, 17.05956, 18.75644]   # bảng V4 × 0,75 (game thật chậm hơn mô hình vì thợ đi bộ)
    ok3 = all(abs(a - b_) <= 1e-5 for a, b_ in zip(c3a['hpTable'], hp)) and len(c3a['hpTable']) == 5 and abs(c3a['hpCell'] - 0.375) < 1e-9 and abs(r3[1] - 7.85835) < 1e-9 and abs(r3[2] - 2.25) < 1e-9
    report('C3', ok3, f"hpTable {c3a['hpTable']}; độ sâu 1: hpCell {c3a['hpCell']}, valueMul {c3a['valueMul']}; sleep=0 + A, B cấp 5: vách đầu vỡ lúc ≈ {r3[0] / 1000:.0f} s, độ sâu {r3[3]}: hpCell {r3[1]}, valueMul {r3[2]}")
    # C4 mua thợ ban ngày
    pv = page('paused=1&t=5')
    r4 = pv.evaluate("""() => { __demo.give(100000, 0); __demo.buy('B'); const w0 = __demo.workers()[1], t0 = __demo.t, xs = []; let hitsBad = 0, n = 0, w = w0;
        while (w.where !== 'post' && n++ < 3000) { __demo.step(1000 / 60); w = __demo.workers()[1]; if (w.where === 'out') xs.push(w.x); if (w.where !== 'post' && w.hits !== 0) hitsBad++; }
        return [w0, (__demo.t - t0) / 1000, xs, hitsBad, w, __demo.workers()[1].hits]; }""")
    xs = r4[2]; mono = all(xs[i] >= xs[i - 1] - 1e-9 for i in range(1, len(xs)))
    lim4 = (abs(291 - 114) + abs(309 - 291)) / 26 + (143 - 119) / 20 + 1
    ok4 = r4[0]['where'] in ('home', 'out') and 113 <= r4[0]['x'] <= 115 and mono and r4[4]['where'] == 'post' and r4[1] <= lim4 and r4[3] == 0
    report('C4', ok4, f"t=5 mua B: thợ đào 2 ngay sau đó {r4[0]['where']} x {r4[0]['x']}; x khi 'out' tăng đơn điệu {mono} ({xs[0]:.1f} → {xs[-1]:.1f}); thành 'post' sau {r4[1]:.2f} s (≤ 195/26 + 24/20 + 1 = {lim4:.2f}) tại x {r4[4]['x']}, y {r4[4]['y']}; nhát cuốc trước khi tới nơi ≠ 0: {r4[3]} mẫu")
    pv.close()

    # C5 + C9 + C6 + C7 + C10 (chuông, cửa): một trang theo kịch bản 1b.13
    pv = page('paused=1'); nW = pv.evaluate(SETUP); pv.evaluate(TO, 160)
    lv = pv.evaluate(f"() => Array.from({{ length: {nW} }}, (_, i) => [__demo.leaveAt(i, {nW}, 0), __demo.returnAt(i, {nW}, 0)])")
    r5 = pv.evaluate("""() => { const W0 = __demo.workers(), left = W0.map(() => -1), prev = W0.map(w => w.x), bad = [], bell = []; let c9 = 0;
        const kinds = W0.map(w => w.kind), D = 114;
        while (__demo.t < 200000 - 1) { __demo.step(1000 / 60); const W = __demo.workers(), t = __demo.t;
          W.forEach((w, i) => { if (left[i] < 0 && w.where !== 'post') left[i] = t;
            if (w.where === 'back' && w.y === 143) { const ok = w.kind === 'carrier' ? Math.abs(w.x - D) <= Math.abs(prev[i] - D) + 1e-9 : w.x <= prev[i] + 1e-9; if (!ok) bad.push([i, t, prev[i], w.x]); }
            prev[i] = w.x; });
          const cw = W.filter(w => w.kind === 'carrier'); if (cw.every(w => w.where === 'home') && (__demo.flow().carried.n + __demo.flow().carried.r) > 0) c9++;
          bell.push([t, __demo.gate().bell]); }
        return [left, __demo.workers().map(w => w.where), bad, c9, bell.filter(b => b[1] !== 0).map(b => b[0]), kinds]; }""")
    lft, wh200, bad5, c9, bellOn, kinds5 = r5
    dl = [(lft[i] - lv[i][0]) / 1000 for i in range(nW)]
    ok5 = all(0 <= d <= 8 for d in dl) and all(x == 'home' for x in wh200) and not bad5
    report('C5', ok5, f"{nW} thợ ({''.join(k[0] for k in kinds5)}): rời 'post' trễ so với leaveAt (s) {[round(d, 2) for d in dl]} (0–8, 1b.12); lúc 200 s: {Counter(wh200)}; "
           f"x thợ 'back' trên mặt đất: thợ đào, xúc giảm đơn điệu, thợ khuân tiến đơn điệu về cửa (đi từ băng chuyền ở bên trái cửa) — vi phạm {bad5[:3]}")
    report('C9', c9 == 0, f"trong C5 (160–200 s, từng bước): số bước carried > 0 khi mọi thợ khuân đã 'home' = {c9}")
    bell1 = [t for t in bellOn if t >= 168000]
    bd1 = (max(bell1) - min(bell1) + DTMS) if bell1 else 0
    # C6 đêm
    r6 = pv.evaluate("""() => { const tot = () => { const w = __demo.wall(), f = __demo.flow(); return (f.walls - 1) * w.total + w.removed; };
        const out = [], f0 = __demo.flow(); let cat = 0, clump0 = f0.clump.n + f0.clump.r;
        for (let s = 200; s <= 228; s++) { while (__demo.t < s * 1000 - 1) { __demo.step(1000 / 60); const a = __demo.actors().catapult; if (a === 'draw' || a === 'fire') cat++; }
          const f = __demo.flow(), g = __demo.gate(); out.push([s, __demo.workers().every(w => w.where === 'home'), tot(), f.delivered.n + f.delivered.r, f.clump.n + f.clump.r, g.name, g.zs]); }
        return [out, cat, clump0]; }""")
    s6, cat6, cl0 = r6
    ok6 = (all(x[1] for x in s6) and len({x[2] for x in s6}) == 1 and len({x[3] for x in s6}) == 1 and cat6 == 0 and all(x[4] == 0 for x in s6)
           and all(x[5] == 'night_dark' for x in s6 if x[0] >= 206) and any(x[6] >= 1 for x in s6))
    report('C6', ok6, f"200–228 s ({len(s6)} mẫu): mọi thợ home {all(x[1] for x in s6)}; wall removed (cộng dồn) {sorted({x[2] for x in s6})}; delivered {sorted({x[3] for x in s6})}; "
           f"bước máy bắn ở draw/fire {cat6}, bọc đang bay {sorted({x[4] for x in s6})}; gate từ 206 s {sorted({x[5] for x in s6 if x[0] >= 206})}, trước đó {[x[5] for x in s6 if x[0] < 206]}; zs lớn nhất {max(x[6] for x in s6)}")
    # C7 sáng + C10 chuỗi cửa
    r7 = pv.evaluate("""() => { const tot = () => { const w = __demo.wall(), f = __demo.flow(); return (f.walls - 1) * w.total + w.removed; };
        const W0 = __demo.workers(), outAt = W0.map(() => -1), names = [], bell = [], rem0 = tot();
        while (__demo.t < 256000 - 1) { __demo.step(1000 / 60); const t = __demo.t;
          __demo.workers().forEach((w, i) => { if (outAt[i] < 0 && w.where === 'out') outAt[i] = t; });
          if (t >= 230000 && t < 233000) names.push(__demo.gate().name); bell.push([t, __demo.gate().bell]); }
        return [outAt, __demo.workers().map(w => w.where), rem0, tot(), names, bell.filter(b => b[1] !== 0).map(b => b[0])]; }""")
    outAt, wh256, rm0, rm1, names10, bell2 = r7
    dr = [(outAt[i] - lv[i][1]) for i in range(nW)]
    ok7 = all(0 <= d <= 100 for d in dr) and all(x == 'post' for x in wh256) and rm1 > rm0
    report('C7', ok7, f"thành 'out' trễ so với returnAt (ms) {[round(d, 1) for d in dr]} (0–100); lúc 256 s: {Counter(wh256)}; ô vách đã gỡ (cộng dồn) {rm0} → {rm1}")
    runs = []
    for nm in names10:
        if runs and runs[-1][0] == nm: runs[-1][1] += 1
        else: runs.append([nm, 1])
    seq = [r for r in runs if r[0] != 'night_dark']
    first = next((i for i, r in enumerate(runs) if r[0] == 'half'), None)
    seq_ok = first is not None and [r[0] for r in runs[first:first + 4]] == ['half', 'open', 'half', 'closed'] and 5 <= runs[first][1] <= 9 and 5 <= runs[first + 2][1] <= 9
    pd = page('paused=1&t=100'); g100 = pd.evaluate('__demo.gate()'); pd.close()
    bd2 = (max(bell2) - min(bell2) + DTMS) if bell2 else 0
    ok10 = seq_ok and g100['name'] == 'closed' and g100['bell'] == 0 and abs(bd1 - 900) <= 2 * DTMS + 0.01 and abs(bd2 - 900) <= 2 * DTMS + 0.01 and abs(min(bell1) - 168000) <= DTMS + 0.01 and abs(min(bell2) - 230400) <= DTMS + 0.01
    report('C10', ok10, f"cửa 230–233 s (bước, số bước): {runs[:6]}; t=100 s không ai gần cửa: {g100['name']}, chuông {g100['bell']}; chuông lắc từ {min(bell1) / 1000:.3f} s trong {bd1:.0f} ms và từ {min(bell2) / 1000:.3f} s trong {bd2:.0f} ms (900 ± 2 bước)")
    pv.close()
    # C8 bảo toàn qua đêm: 30 mốc từ 150 tới 270 s
    pv = page('paused=1'); pv.evaluate(SETUP); pv.evaluate(TO, 150)
    r8 = pv.evaluate("""() => { const S = ['wall','falling','heap','shovel','spoon','clump','pile','carried','belt','delivered'], out = [];
        for (let k = 0; k < 30; k++) { const s = 150 + k * 120 / 29; const d = s * 1000 - __demo.t; if (d > 0) __demo.step(d); const f = __demo.flow();
          out.push([Math.round(s * 10) / 10, S.reduce((a, q) => a + f[q].n + f[q].r, 0), 120 + 2880 * f.walls]); } return out; }""")
    bad8 = [x for x in r8 if x[1] != x[2]]
    report('C8', not bad8, f"30 mốc 150–270 s: tổng mọi chặng = 120 + 2880 × số vách ở mọi mốc: {not bad8} (vd {r8[0]}, {r8[15]}, {r8[-1]}); lệch {bad8[:3]}")
    pv.close()
    # C11 tất định
    js11 = []
    for _ in range(2):
        pv = page('paused=1&t=250'); js11.append(pv.evaluate("JSON.stringify([__demo.state, __demo.flow(), __demo.workers()])")); pv.close()
    rem = []
    for q in ('paused=1&t=250', 'paused=1&t=250&sleep=0'):
        pv = page(q); rem.append(pv.evaluate("(() => { const w = __demo.wall(), f = __demo.flow(); return [(f.walls - 1) * w.total + w.removed, w.removed, f.walls]; })()")); pv.close()
    report('C11', js11[0] == js11[1] and rem[1][0] > rem[0][0], f"hai lần ?paused=1&t=250 giống hệt (state + flow + workers): {js11[0] == js11[1]}; ô vách đã gỡ lúc 250 s (cộng dồn, removed, số vách): có ngủ {rem[0]}, sleep=0 {rem[1]}")

    # C12 sửa nhỏ
    pa = b.new_page(viewport={'width': 1180, 'height': 740}); pa.msgs = []
    pa.add_init_script("""window.__ac = 0; for (const k of ['AudioContext', 'webkitAudioContext']) { const O = window[k]; if (!O) continue;
        window[k] = class extends O { constructor(...a) { super(...a); window.__ac++; } }; }""")
    pa.goto(URL); pa.wait_for_function('window.__demo !== undefined')
    nm = pa.locator('#bMute').count()
    pa.locator('#view').click(position={'x': 300, 'y': 200}); pa.keyboard.press('Space'); pa.wait_for_timeout(300)
    ac = pa.evaluate('window.__ac'); pa.close()
    pv = page('paused=1&t=0'); pv.evaluate(ISO)   # 1b.15: phần bộ đếm ở trạng thái cô lập
    r12a = pv.evaluate("""() => { __demo.give(500, 0); __demo.step(200); const before = __demo.payoff().shownC; __demo.buy('A'); __demo.step(1000 / 60);
        return [before, __demo.payoff().shownC, __demo.state.crystals]; }""")
    r12b = pv.evaluate("""() => { const seen = {}; let worst = 0, at = null;
        for (let i = 0; i < 360; i++) { if (i === 0 || i === 18 || i === 36) __demo.addBelt(5, false);
          const p = __demo.payoff(); const cur = {}; p.floats.forEach((f, j) => { cur[f.bornMs + (f.ruby ? 'r' : 'c')] = p.floatY[j]; });
          for (const k in cur) if (k in seen) { const d = Math.abs(cur[k] - seen[k]); if (d > worst) { worst = d; at = [i, k]; } }
          Object.assign(seen, cur); for (const k in seen) if (!(k in cur)) delete seen[k];
          __demo.step(1000 / 60); }
        return [worst, at]; }""")
    names12 = ['ruby_tumble', 'shard3_b', 'shard3_c', 'shard4_b', 'shard4_c', 'shard5_b', 'shard5_c', 'cat_sleep']
    hs12 = pv.evaluate(f"{json.dumps(names12)}.map(n => __demo.hasSprite(n))")
    pv.close()
    pv = page('paused=1&t=0')
    np12 = pv.evaluate('__demo.addPile(1080)'); sk = pv.evaluate('__demo.shardKinds()')
    pv.evaluate("__demo.setLightMode('new')")
    logic(pv).crop((135, 80, 245, 150)).resize((110 * 6, 70 * 6), Image.NEAREST).save(f'{NHA}/dong-bien-the.png')
    pv.close()
    ok12 = nm == 0 and ac == 0 and r12a[1] == r12a[2] and r12b[0] <= 2 and all(hs12) and sk >= 7
    report('C12', ok12, f"#bMute: {nm} phần tử; AudioContext tạo sau khi bấm canvas + gõ phím: {ac}; buy('A'): shownC {r12a[0]} → bước sau {r12a[1]} = state {r12a[2]}; "
           f"3 mẻ addBelt(5) cách 300 ms (cô lập): floatY đổi lớn nhất giữa hai bước {r12b[0]} điểm (≤ 2) {r12b[1]}; hasSprite {dict(zip(names12, hs12))}; đống {np12} viên: {sk} loại sprite mảnh đang vẽ (≥ 7)")

    # C13 hiệu năng (như L12 / B9)
    pv = page(); buy_all(pv); pv.evaluate("__demo.setLightMode('new')"); pv.evaluate('__demo.step(15000)')
    npile = pv.evaluate('__demo.state.pile.amount'); npile = pv.evaluate(f'__demo.addPile({max(0, 1500 - npile)})')
    pv.evaluate('__demo.perf(60)'); tk, rd = pv.evaluate('__demo.perf(600)'); nwk = len(pv.evaluate('__demo.workers()'))
    pv.close()
    mt, mr = sum(tk) / len(tk), sum(rd) / len(rd)
    report('C13', mt + mr <= 6, f"đủ nâng cấp ({nwk} thợ), đống {npile} hạt, 600 khung 'new': tick TB {mt:.3f} ms, vẽ TB {mr:.3f} ms, tổng {mt + mr:.3f} (≤ 6); L12 và B9 in riêng ở trên")

    # C14 bằng chứng ảnh, ánh sáng 'new'
    BOXG = (92, 96, 141, 147); BOXV = (90, 60, 331, 151)
    pv = page('paused=1'); pv.evaluate("__demo.setLightMode('new')"); pv.evaluate(SETUP)
    gate_ims = {}
    pv.evaluate(TO, 100); gate_ims['closed'] = logic(pv).crop(BOXG)
    vh = []
    for s in (168.3, 170.8, 172.4, 174.6, 176.05, 181.5):
        pv.evaluate(TO, s); vh.append((logic(pv).crop(BOXV), pv.evaluate("__demo.workers().map(w => w.where[0]).join('')")))
    pv.evaluate(TO, 187); gate_ims['night_lit'] = logic(pv).crop(BOXG); g187 = pv.evaluate('__demo.gate().name')
    pv.evaluate(TO, 210)
    dem = logic(pv); dem.resize((384 * 3, 216 * 3), Image.NEAREST).save(f'{NHA}/dem.png')
    zz = pv.evaluate("() => { for (let i = 0; i < 400; i++) { const g = __demo.gate(); if (g.name === 'night_dark' && g.zs >= 1) { __demo.step(600); return [__demo.gate().name, __demo.gate().zs]; } __demo.step(1000 / 60); } return null; }")
    gate_ims['night_dark'] = logic(pv).crop(BOXG)
    pv.evaluate(TO, 230.2)
    seen = {}
    for _ in range(40):
        pv.evaluate('__demo.step(1000 / 60)'); nm_ = pv.evaluate('__demo.gate().name')
        if nm_ == 'half' and 'half' not in seen: seen['half'] = 1; gate_ims['half'] = logic(pv).crop(BOXG)
        if nm_ == 'open' and pv.evaluate("__demo.workers()[0].x") > 115 and 'open' not in seen: seen['open'] = 1; gate_ims['open'] = logic(pv).crop(BOXG)
    rl = []
    for s in (230.65, 234.0, 237.5, 243.0):
        pv.evaluate(TO, s); rl.append(logic(pv).crop(BOXV))
    pv.close()
    order_g = ['closed', 'half', 'open', 'night_lit', 'night_dark']
    strip([gate_ims[k] for k in order_g], f'{NHA}/cong-5-trang-thai.png', 8, gap=2)
    strip([x[0] for x in vh], f'{NHA}/ve-nha-6-khung.png', 4, cols=2, gap=2)
    strip(rl, f'{NHA}/ra-lam-4-khung.png', 4, cols=2, gap=2)
    info['cong-5-trang-thai'] = f"{order_g}; t=187: {g187}; chữ z: {zz}"
    info['ve-nha-6-khung'] = ', '.join(f"{s}s:{x[1]}" for s, x in zip((168.3, 170.8, 172.4, 174.6, 176.05, 181.5), vh))
    pv = page('paused=1'); pv.evaluate("__demo.setLightMode('new')"); pv.evaluate(SETUP); pv.evaluate(TO, 100)
    ng = logic(pv); ng.resize((384 * 3, 216 * 3), Image.NEAREST).save(f'{NHA}/ngay.png'); pv.close()
    # mua thợ: ba thời điểm sau khi mua thợ đào thứ hai lúc t = 5 s
    pv = page('paused=1&t=5'); pv.evaluate("__demo.setLightMode('new')"); pv.evaluate("__demo.give(100000, 0); __demo.buy('B')")
    mt_ims = []
    for d in (0.35, 4.0, 9.5):
        pv.evaluate(TO, 5 + d); mt_ims.append(logic(pv).crop(BOXV))
    w_ = pv.evaluate('__demo.workers()[1]'); pv.close()
    strip(mt_ims, f'{NHA}/mua-tho.png', 3, cols=1, gap=2)
    info['mua-tho'] = f"5,35 s / 9 s / 14,5 s sau t=5; cuối: {w_['where']} x {w_['x']}"
    # đồng hồ ngày và đêm với 999.9K
    pans = []
    for T in (100, 210):
        pv = page(f'paused=1&t={T}'); pv.evaluate("__demo.setLightMode('new')")
        pv.evaluate("() => { __demo.give(999900 - __demo.state.crystals, 0); __demo.step(800); }")
        pans.append(logic(pv).crop((304, 170, 380, 214))); pv.close()
    strip(pans, f'{NHA}/dong-ho.png', 8, gap=4)
    # số bay: ba khung cách 60 ms lúc số cũ đang dời lên
    pv = page('paused=1&t=0'); pv.evaluate(ISO); pv.evaluate("__demo.setLightMode('new')")
    pv.evaluate("() => { __demo.addBelt(1, false); __demo.step(350); __demo.addBelt(1, false); }")   # hai lần giao cách 350 ms: số thứ hai sinh khi số đầu còn sống
    pv.evaluate("() => { for (let i = 0; i < 400; i++) { const p = __demo.payoff(); if (p.floats.length >= 2 && p.floats[p.floats.length - 1].bornMs === __demo.t) return i; __demo.step(1000 / 60); } return -1; }")
    sb, fy = [], []
    for k in range(3):
        sb.append(logic(pv).crop((50, 88, 100, 126))); fy.append(pv.evaluate('__demo.payoff().floatY'))
        pv.evaluate('__demo.step(60)')
    pv.close()
    strip(sb, f'{NHA}/so-bay.png', 8, gap=2)
    info['so-bay'] = f"floatY ba khung: {fy}"
    # cây nâng cấp, khởi đầu
    pv = page('paused=1&t=1'); pv.evaluate("__demo.setLightMode('new')")
    im = logic(pv); im.crop((4, 170, 300, 214)).resize((296 * 8, 44 * 8), Image.NEAREST).save(f'{NHA}/cay-nang-cap.png')
    im.resize((384 * 3, 216 * 3), Image.NEAREST).save(f'{NHA}/khoi-dau.png')
    # mèo: hai khung cạnh nhau
    cats = []
    for k in range(2):
        pv.evaluate(f"(() => {{ const d = (Math.floor(__demo.t / 1200) + 1) * 1200 + 20 - __demo.t; __demo.step(d); }})()") if k else None
        cats.append(logic(pv).crop((0, 90, 110, 150)))
    strip(cats, f'{NHA}/meo.png', 8, gap=4); pv.close()
    # nha.gif: 48 s game (160–208 s) trong 12 s, 10 khung/giây
    pv = page('paused=1'); pv.evaluate("__demo.setLightMode('new')"); pv.evaluate(SETUP); pv.evaluate(TO, 160)
    gif = []
    for i in range(120):
        gif.append(logic(pv).crop(BOXV)); pv.evaluate('__demo.step(400)')
    pv.close()
    # một bảng màu chung (FASTOCTREE trên 24 khung): đo trên 6 khung, sai số TB 2,2 (MAXCOVERAGE 4,2: vòng bậc quanh đèn; MEDIANCUT 1,5 nhưng mất màu ấm, sai số lớn nhất 107)
    mont = Image.new('RGB', (241, 91 * 24))
    for i, g in enumerate(gif[::5]): mont.paste(g, (0, 91 * i))
    gpal = mont.quantize(colors=255, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    fr = [g.resize((241 * 3, 91 * 3), Image.NEAREST).quantize(palette=gpal, dither=Image.Dither.NONE) for g in gif]
    fr[0].save(f'{NHA}/nha.gif', save_all=True, append_images=fr[1:], duration=100, loop=0, disposal=1)
    names = ['cong-5-trang-thai.png', 've-nha-6-khung.png', 'dem.png', 'ngay.png', 'ra-lam-4-khung.png', 'mua-tho.png', 'dong-ho.png', 'so-bay.png', 'dong-bien-the.png', 'cay-nang-cap.png', 'khoi-dau.png', 'nha.gif', 'meo.png']
    have = [x for x in names if os.path.exists(f'{NHA}/{x}')]
    # nhịp (mục 13, chỉ đo, không có ngưỡng): có giờ ngủ như game thật
    NH = """(order) => { let k = 0, first = -1; const buys = [];
        for (let i = 0; i < 2400; i++) { while (k < order.length && __demo.buy(order[k])) { buys.push([order[k], Math.round(__demo.t / 100) / 10]); if (first < 0) first = __demo.t; k++; }
          if (__demo.flow().walls > 1) return [__demo.t / 1000, first / 1000, buys]; __demo.step(500); } return [-1, first / 1000, buys]; }"""
    nh = {}
    for key, order in (('khong-mua', []), ('DEDEA', ['D', 'E', 'D', 'E', 'A'])):
        pv = page('paused=1'); nh[key] = pv.evaluate(NH, order); pv.close()
    pv = page('paused=1&t=60'); c60 = pv.evaluate('__demo.state.crystals'); pv.evaluate('__demo.step(240000)'); c300 = pv.evaluate('__demo.state.crystals'); pv.close()
    print(f"Nhịp có giờ ngủ: lớp đầu vỡ khi không mua gì ≈ {nh['khong-mua'][0]:.1f} s; mua D, E, D, E, A ngay khi đủ tiền: vỡ ≈ {nh['DEDEA'][0]:.1f} s, các lần mua (ô, giây) {nh['DEDEA'][2]}; "
          f"món đầu tiên mua được ở {nh['DEDEA'][1]:.1f} s; pha lê không mua gì sau 60 s = {c60}, sau 300 s = {c300}")
    report('C14', len(have) == len(names) and len(gate_ims) == 5, f"{NHA}: {len(have)}/{len(names)} tệp; " + '; '.join(f"{k}: {v}" for k, v in info.items()))

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=__import__('os').environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
    if '--lo' in sys.argv:   # chỉ chạy B1–B10
        lo_checks(b); b.close(); print(f"TỔNG: {sum(results)}/{len(results)} ĐẠT"); sys.exit(0 if all(results) else 1)
    if '--nha' in sys.argv:   # chỉ chạy C1–C14 (gói việc nhà thợ)
        nha_checks(b); b.close(); print(f"TỔNG: {sum(results)}/{len(results)} ĐẠT"); sys.exit(0 if all(results) else 1)

    # 1 + 5: 60 s of simulation, no console errors/warnings, progress without buying
    pg = new_page(b)
    for _ in range(60): pg.evaluate('__demo.step(1000)')
    st = pg.evaluate('JSON.parse(JSON.stringify(__demo.state))')
    report(1, not pg.msgs, f'console sau 60 s mô phỏng: {len(pg.msgs)} lỗi/cảnh báo {pg.msgs[:3]}')
    ok5 = st['crystals'] > 60
    report(5, ok5, f"sau 60 s: pha lê={st['crystals']}, độ sâu={st['depth']}, máu vách={st['wallHp']}/{st['wallHpMax']}, đống={st['pile']}")

    # 2: forbidden API grep (the official command) + size + head
    r = subprocess.run(['grep', '-c', '-E', r'createRadialGradient|createLinearGradient|shadowBlur|ctx\.filter|filter:|fillText|strokeText|\.rotate\(|\.arc\(|\.scale\(', HTML], capture_output=True, text=True)
    n2 = int(r.stdout.strip() or '0')
    size = os.path.getsize(HTML)
    txt = open(HTML, encoding='utf-8').read()
    ok2 = n2 == 0 and size < 256 * 1024 and txt.startswith('<!DOCTYPE html>') and '<title>Mỏ pha lê — demo micro pixel</title>' in txt
    report(2, ok2, f'grep cấm = {n2}; cỡ file = {size} byte (< 262144 = 256 KB); DOCTYPE và title đúng = {ok2 or n2 != 0}')

    # 3: chế độ 'off' -> mọi điểm ảnh thuộc bảng màu (pal.json, tối đa 38 màu)
    pg.evaluate("__demo.setLightMode('off')")
    cols = pg.evaluate(COLORS_JS)
    bad = [c for c in cols if c not in PALETTE]
    report(3, not bad and len(cols) <= 38 and len(PALETTE) <= 38, f"'off': {len(cols)} màu trên canvas, bảng màu {len(PALETTE)} màu, ngoài bảng màu: {len(bad)} {bad[:5]}")

    # 4: chế độ 'old' -> <= 2500 màu (đo ở nhiều thời điểm)
    pg.evaluate("__demo.setLightMode('old')")
    worst = 0
    for _ in range(6):
        pg.evaluate('__demo.step(1700)')
        worst = max(worst, len(pg.evaluate(COLORS_JS)))
    report(4, worst <= 2500, f"'old': tối đa {worst} màu qua 6 thời điểm (≤ 2500)")

    # 6 + 9: give + buy every node to level 5; miners on 4 tiers, 2 per tier
    pg2 = new_page(b)
    pg2.evaluate('__demo.give(100000, 100)')
    bad_false = pg2.evaluate("[__demo.buy('Z'), __demo.buy('I'), __demo.buy(5), __demo.give(-5, 'x')]")
    buy_all(pg2)
    st2 = pg2.evaluate('JSON.parse(JSON.stringify(__demo.state))')
    over = pg2.evaluate("__demo.buy('A')")
    pg2.evaluate('__demo.step(5000)')
    pg2.evaluate('__demo.step(15000)')   # gói việc nhà thợ: thợ mới bước ra từ cổng nhà, cần ≈ 12 s để tới chỗ làm
    lv_ok = all(v == 5 for v in st2['levels'].values())
    ok6 = lv_ok and sorted(st2['levels']) == list('ABCDEFGI') and st2['minerCount'] == 6 and st2['carrierCount'] == 6 and not pg2.msgs and bad_false[:3] == [False, False, False] and over is False
    report(6, ok6, f"cấp={st2['levels']}; thợ đào={st2['minerCount']}, thợ khuân={st2['carrierCount']}; id lạ/khóa trả false={bad_false[:3]}, mua quá cấp 5 trả {over}; lỗi={len(pg2.msgs)}")
    act = pg2.evaluate('__demo.actors()')
    feet = Counter(m['feetY'] for m in act['miners'])
    ok9 = len(act['miners']) == 6 and dict(feet) == {143: 2, 119: 2, 95: 1, 71: 1}   # tối đa 6 thợ đào: chỗ trước tầng 0–3, chỗ sau tầng 0–1
    report(9, ok9, f"actors().miners: {len(act['miners'])} thợ; feetY → số thợ: {dict(sorted(feet.items()))}; x: {sorted(set(m['x'] for m in act['miners']))}")

    # 18: hiệu năng ở 'new' sau khi mua đủ nâng cấp (thay 7 và 12)
    ms18 = pg2.evaluate("""() => { __demo.setLightMode('new'); for (let i = 0; i < 60; i++) __demo.step(1000/60);
       const t0 = performance.now(); for (let i = 0; i < 600; i++) __demo.step(1000/60); return (performance.now() - t0) / 600; }""")
    report(18, ms18 <= 6, f"'new', đủ nâng cấp: trung bình {ms18:.3f} ms/khung (cập nhật + vẽ) qua 600 khung, Chrome headless (≤ 6)")

    pg3 = new_page(b, 'paused=1&t=20')
    # 8: sprite PNGs + pxtool analyze (furnace < 3 % lone, rock < 1.5 % lone)
    rows = []; ok8 = True; px = {}
    for name in ('carrier', 'miner', 'furnace', 'rock'):
        path = png_of(pg3, f"__demo.spritePNG('{name}')", f'{AUX}/sprite-{name}.png')
        out = subprocess.run([sys.executable, PXTOOL, 'analyze', path], capture_output=True, text=True).stdout
        line = [l for l in out.splitlines() if l.startswith('sprite-')][0]
        parts = [x.strip() for x in line.split('|')]
        px[name] = parts
        rows.append(f'{name} {parts[1]}: {parts[2]} màu, {parts[4]}% điểm lẻ')
        if name == 'furnace' and float(parts[4]) >= 3: ok8 = False
        if name == 'rock' and float(parts[4]) >= 1.5: ok8 = False
    report(8, ok8, '; '.join(rows))

    # 10: lights() at ?t=20
    pg10 = new_page(b, 'paused=1&t=20')
    lights = [l for l in pg10.evaluate('__demo.lights()') if l['kind'] != 'firefly']
    kinds = Counter(l['kind'] for l in lights)
    mc = pg10.evaluate('__demo.state.minerCount')
    actor_right = [l for l in lights if l['kind'] == 'actor' and l['x'] > 280]
    allowed = {'fire', 'wall', 'pile', 'ruby', 'carry', 'impact', 'actor', 'headlamp', 'lantern', 'bgcrystal', 'rubyflash', 'sign'}   # rubyflash: gói việc lò 4.8
    ok10 = kinds['lantern'] == 2 and kinds['bgcrystal'] == 5 and kinds['headlamp'] == mc and not actor_right and set(kinds) <= allowed
    report(10, ok10, f"lights() ở 'new' lúc ?t=20 (không tính firefly): {dict(kinds)}; minerCount={mc}; nguồn actor ở x>280: {len(actor_right)}")

    # 11: uiLayout geometry (checked on the start state and after every node is unlocked)
    def check_ui(pgx):
        u = pgx.evaluate('__demo.uiLayout()'); errs = []
        for n in u['nodes']:
            bx, by, bw, bh = n['box']; ix, iy, iw, ih = n['icon']
            gaps = (ix - bx, iy - by, bx + bw - (ix + iw), by + bh - (iy + ih))
            if gaps != (2, 2, 2, 2): errs.append(f"{n['id']} icon gaps {gaps}")
            if n['cost']:
                cx, cy, cw, ch = n['cost']
                d = abs((cx + (cw - 1) / 2) - (bx + (bw - 1) / 2))
                if d > 0.5: errs.append(f"{n['id']} cost off {d}")
        worst_cost = max((abs((n['cost'][0] + (n['cost'][2] - 1) / 2) - (n['box'][0] + (n['box'][2] - 1) / 2)) for n in u['nodes'] if n['cost']), default=0)
        worst_res = 0
        for r in u['res']:
            d = abs((r['icon'][1] + (r['icon'][3] - 1) / 2) - (r['text'][1] + (r['text'][3] - 1) / 2))
            worst_res = max(worst_res, d)
            if d > 0.5: errs.append(f'res row off {d}')
        return errs, worst_cost, worst_res, len(u['nodes'])
    e1, c1, r1, n1 = check_ui(pg10)
    pg10.evaluate("__demo.give(5000, 10)")
    for k in 'ABDEFCG': pg10.evaluate(f"__demo.buy('{k}')")
    e2, c2, r2, _ = check_ui(pg10)
    report(11, not e1 and not e2 and n1 == 8, f'{n1} ô: icon cách mép đúng 2 điểm cả 4 phía; lệch tâm x số giá lớn nhất {max(c1, c2)}; lệch tâm y icon/số tài nguyên lớn nhất {max(r1, r2)}; lỗi: {(e1 + e2)[:4]}')

    # 13: background layer: share of code 2, most common colour is code 1, flat areas
    path = png_of(pg10, "__demo.spritePNG('background')", f'{AUX}/sprite-background.png')
    im = Image.open(path).convert('RGB'); w, h = im.size
    cnt = Counter('#%02x%02x%02x' % c for c in im.get_flattened_data())
    share2 = cnt[PAL['2']] / (w * h) * 100
    top = cnt.most_common(1)[0][0]
    # largest all-code-1 rectangle (needs >= 40x20)
    c1 = PAL['1']; data = ['#%02x%02x%02x' % c for c in im.get_flattened_data()]
    hist = [0] * w; best = (0, 0, 0)
    for y in range(h):
        for x in range(w): hist[x] = hist[x] + 1 if data[y * w + x] == c1 else 0
        for x in range(w):
            if hist[x] < 20: continue
            run = 0
            for xx in range(x, w):
                if hist[xx] < 20: break
                run += 1
            if run > best[0]: best = (run, x, y)
    ok13 = (w, h) == (384, 144) and 6 <= share2 <= 12 and top == c1 and best[0] >= 40
    report(13, ok13, f'nền {w}x{h}: mã 2 chiếm {share2:.2f}% (6–12); màu nhiều nhất {top} (mã 1 = {c1}); vùng phẳng mã 1 cao 20 rộng nhất {best[0]} điểm tại x={best[1]}, đáy y={best[2]}')

    # ------------------------------------------------------------ 14–21: đợt 3 (ánh sáng mới)
    MEAN_JS = """() => { const d = __demo.logicCanvas.getContext('2d').getImageData(0, 0, 384, 168).data; let s = 0;
      for (let i = 0; i < d.length; i += 4) s += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; return s / (384 * 168); }"""
    pgL = new_page(b, 'paused=1&t=20')
    pgL.evaluate("__demo.setLightMode('new')")
    # 14 không vòng bậc
    d14 = pgL.evaluate("""() => { let mx = 0, at = 0, p = __demo.lightProbe(20, 52);
      for (let x = 21; x <= 110; x++) { const q = __demo.lightProbe(x, 52); for (let j = 0; j < 3; j++) { const d = Math.abs(q[j] - p[j]); if (d > mx) { mx = d; at = x; } } p = q; } return [mx, at]; }""")
    report(14, d14[0] <= 0.04, f"'new' ?t=20: lightProbe(x, 52), x 20–110: chênh lớn nhất giữa hai điểm kề = {d14[0]:.4f} tại x={d14[1]} (≤ 0,04)")
    # 15 lửa mượt
    f15 = pgL.evaluate("""() => { const v = [], r = new Set(); for (let i = 0; i < 600; i++) { __demo.step(1000/60); const f = __demo.lights().find(l => l.kind === 'fire'); v.push(f.base); r.add(f.r); }
      let mx = 0; for (let i = 1; i < v.length; i++) mx = Math.max(mx, Math.abs(v[i] - v[i - 1])); return [mx, Math.max(...v) - Math.min(...v), [...r]]; }""")
    report(15, f15[0] <= 0.02 and f15[1] >= 0.03 and len(f15[2]) == 1, f"600 bước: base lửa đổi tối đa {f15[0]:.4f}/bước (≤ 0,02), biên độ {f15[1]:.4f} (≥ 0,03), bán kính {f15[2]}")
    # 16 vòng ngày đêm
    pgL.evaluate('__demo.setSky(60)'); p60 = pgL.evaluate('__demo.lightProbe(188, 140)')
    pgL.evaluate('__demo.setSky(215)'); p180 = pgL.evaluate('__demo.lightProbe(188, 140)')   # mốc đêm theo lịch làm việc mới (197–235)
    ok16 = p60[0] > p180[0] and p180[2] / p180[0] > p60[2] / p60[0]
    report(16, ok16, f"P60 = {[round(v, 3) for v in p60]}, P180 = {[round(v, 3) for v in p180]}; đỏ {p60[0]:.3f} > {p180[0]:.3f}; lam/đỏ {p180[2] / p180[0]:.2f} > {p60[2] / p60[0]:.2f}")
    # 17 sự kiện
    pg17 = new_page(b, 'paused=1&t=20')
    names = pg17.evaluate("['drip', 'bat', 'embers', 'glint', 'sấm', 42].map(n => __demo.fireEvent(n))")
    for n in ('drip', 'bat', 'embers', 'glint'):
        pg17.evaluate(f"__demo.fireEvent('{n}')")
        for _ in range(5): pg17.evaluate('__demo.step(1000)')
    for mo in ('old', 'off'):
        pg17.evaluate(f"__demo.setLightMode('{mo}')"); pg17.evaluate("['drip', 'bat', 'embers', 'glint'].forEach(n => __demo.fireEvent(n))"); pg17.evaluate('__demo.step(5000)')
    report(17, names == [True] * 4 + [False, False] and not pg17.msgs, f"fireEvent drip/bat/embers/glint/lạ/số → {names}; 5 s sau mỗi sự kiện (cả 3 chế độ): {len(pg17.msgs)} lỗi console {pg17.msgs[:2]}")
    # 19 êm mắt
    pg19 = new_page(b); buy_all(pg19); pg19.evaluate("__demo.setLightMode('new')"); pg19.evaluate('__demo.step(20000)')
    pg19.locator('#view').screenshot(path=f'{OUT}/06-day-nang-cap.png')   # ảnh 06: đủ 9 ô cấp 5, chạy thêm 20 s
    r19 = pg19.evaluate("""() => { const mean = """ + MEAN_JS + """; const m = [], dep = []; let pick = 0;
      for (let i = 0; i < 300; i++) { __demo.step(1000/60); m.push(mean()); dep.push(__demo.state.depth);
        pick += __demo.lights().filter(l => l.kind === 'impact' && (l.y === 137 || l.y === 113)).length; }
      let skip = -1, worst = 0, at = -1, excl = 0, avg = m.reduce((a, b) => a + b, 0) / m.length;
      for (let i = 1; i < m.length; i++) { if (dep[i] !== dep[i - 1]) skip = i + 24; if (i <= skip) { excl++; continue; }
        const d = Math.abs(m[i] - m[i - 1]) / avg * 100; if (d > worst) { worst = d; at = i; } }
      return [worst, at, avg, excl, pick]; }""")
    nimp = pg19.evaluate("__demo.lights().filter(l => l.kind === 'impact').length")
    report(19, r19[0] <= 1.5 and r19[4] == 0, f"'new', đủ nâng cấp +20 s, 300 khung: chênh độ sáng TB giữa hai khung kề lớn nhất {r19[0]:.3f}% (≤ 1,5%) ở khung {r19[1]}, TB {r19[2]:.1f}; khung bỏ qua sau vỡ vách {r19[3]}; nguồn impact ở hàng chạm cuốc (y 137/113) qua 300 khung: {r19[4]}; impact lúc cuối (đạn): {nimp}")
    # 20 độ sáng chung
    pgL2 = new_page(b, 'paused=1&t=20'); pgL2.evaluate("__demo.setLightMode('new')"); pgL2.evaluate('__demo.setSky(60)')
    m20 = pgL2.evaluate(MEAN_JS)
    report(20, 24 <= m20 <= 70, f"'new' ?t=20 setSky(60): độ sáng TB vùng y 0–167 = {m20:.1f}/255 (24–70)")
    # 21 khối: pháp tuyến tại mép trái/phải thân lò hàng y=118, và một điểm nền
    fpath = png_of(pgL2, "__demo.spritePNG('furnace')", f'{AUX}/sprite-furnace-ghep.png')
    fim = Image.open(fpath).convert('RGBA'); fy = 118 - 96
    xs = [x for x in range(fim.width) if fim.getpixel((x, fy))[3] > 0]
    xl, xr = 6 + min(xs), 6 + max(xs)
    nl, nr, nb = pgL2.evaluate(f'[__demo.normalProbe({xl}, 118), __demo.normalProbe({xr}, 118), __demo.normalProbe(200, 60)]')
    ok21 = nl[0] < -0.3 and nr[0] > 0.3 and nb == [0, 0]
    report(21, ok21, f"lò rèn hàng y=118: trái x={xl} n={[round(v, 3) for v in nl]} (nx < −0,3), phải x={xr} n={[round(v, 3) for v in nr]} (nx > 0,3); nền (200,60) = {nb}")

    # ảnh bằng chứng evidence/v3 (?t=20, ×3)
    pgS = new_page(b, 'paused=1&t=20'); view = pgS.locator('#view')
    sz = pgS.evaluate('[document.getElementById("view").width, document.getElementById("view").height]')
    pgS.evaluate("__demo.setLightMode('new')"); pgS.evaluate('__demo.setSky(60)'); view.screenshot(path=f'{OUT}/01-moi-ngay.png')
    png_of(pgS, "__demo.logicCanvas.toDataURL('image/png')", f'{OUT}/07-1x.png')
    pgS.evaluate("__demo.setLightMode('old')"); view.screenshot(path=f'{OUT}/02-cu.png')
    pgS.evaluate("__demo.setLightMode('new')")
    for sec, name in ((0, '03-binh-minh'), (120, '04-hoang-hon'), (180, '05-trang')):
        pgS.evaluate(f'__demo.setSky({sec})'); view.screenshot(path=f'{OUT}/{name}.png')
    a = Image.open(f'{OUT}/02-cu.png').convert('RGB'); c = Image.open(f'{OUT}/01-moi-ngay.png').convert('RGB')
    cmp_ = Image.new('RGB', (max(a.width, c.width), a.height + c.height + 6), (10, 11, 20))
    cmp_.paste(a, (0, 0)); cmp_.paste(c, (0, a.height + 6)); cmp_.save(f'{OUT}/so-sanh.png')
    print(f'Ảnh: {OUT}/ 01-moi-ngay, 02-cu, 03-binh-minh, 04-hoang-hon, 05-trang, 06-day-nang-cap ({sz[0]}x{sz[1]}), 07-1x (384x216), so-sanh; lỗi console lúc chụp: {len(pgS.msgs) + len(pg19.msgs)}')
    print('pxtool: ' + '; '.join(f"{k} {v[1]} {v[2]} màu, viền {v[3]}%, điểm lẻ {v[4]}%" for k, v in px.items()))

    # ------------------------------------------------------------ N1–N11: gói việc nhân vật 2 (tỉ lệ lùn v1; bằng chứng vào evidence/nv2/)
    sys.path.insert(0, EV)
    import nv2_evidence as NV
    CARR = ['carrier_idle', 'carrier_walk', 'carrier_carry', 'carrier_lift', 'carrier_lower', 'carrier_turn']
    MIN = ['miner_ready', 'miner_swing', 'miner_stagger']
    V1 = NV.parse(ROOT + '/src/v1_chars.txt')
    CW_, CH_, MW_, MOX, MOY = 7, 10, 14, 3, 3          # thợ khuân 7x10; thợ đào 14x14, v1 (0,0) -> canvas (3,3)
    pgn = new_page(b)
    S = {n: pgn.evaluate(f"__demo.spriteRows('{n}')") for n in CARR + MIN + ['tray']}
    missing = [n for n, v in S.items() if not v]
    old = [n for n in ('carrier_walk_h', 'carrier_idle_s', 'miner_r', 'miner_b') if pgn.evaluate(f"!!__demo.spriteRows('{n}')")]

    # N1 cỡ khung
    bad1 = []
    for n in CARR:
        for i, f in enumerate(S[n] or []):
            if (len(f[0]), len(f)) != (CW_, CH_): bad1.append(f'{n}[{i}] {len(f[0])}x{len(f)}')
    for n in MIN:
        for i, f in enumerate(S[n] or []):
            if (len(f[0]), len(f)) != (MW_, MW_): bad1.append(f'{n}[{i}] {len(f[0])}x{len(f)}')
    report('N1', not bad1 and not missing, f'thợ khuân {sum(len(S[n]) for n in CARR)} khung đều 7x10; thợ đào {sum(len(S[n]) for n in MIN)} khung đều 14x14; lỗi: {bad1[:4]}; thiếu: {missing}; sprite đợt 2 còn: {old}')

    # N2 giữ mũ: khối mũ lấy từ v1 (carrier_walk[0] hàng đầu tới cằm; miner[0] + điểm đèn H), dời tối đa 2 điểm mỗi trục, đo trên biến thể A
    def head_rows(f):   # các hàng từ đỉnh tới cằm (4 hàng đầu có điểm)
        t = next(y for y, r in enumerate(f) if r.strip('.')); return range(t, t + 4)
    v1c, v1m = V1['carrier_walk'][0], V1['miner'][0]
    hc = {(x, y): v1c[y][x] for y in head_rows(v1c) for x in range(len(v1c[0])) if v1c[y][x] in 'uv'}
    hm = {(x + MOX, y + MOY): v1m[y][x] for y in head_rows(v1m) for x in range(7) if v1m[y][x] in 'xy'}
    hm[(5 + MOX, 3 + MOY)] = 'H'   # đèn mũ ở vành mũ phía mặt (thay điểm viền o của v1)
    def keeps(f, blk):
        for dy in range(-2, 3):
            for dx in range(-2, 3):
                if all(0 <= y + dy < len(f) and 0 <= x + dx < len(f[0]) and f[y + dy][x + dx] == c for (x, y), c in blk.items()): return (dx, dy)
        return None
    bad2, shifts = [], {}
    for n in CARR + MIN:
        if n == 'carrier_turn': continue
        blk = hm if n.startswith('miner') else hc
        for i, f in enumerate(S[n]):
            d = keeps(f, blk)
            if d is None: bad2.append(f'{n}[{i}]')
            else: shifts.setdefault(n, []).append(d)
    report('N2', not bad2 and len(hc) > 5 and len(hm) > 5, f'khối mũ v1: thợ khuân {len(hc)} điểm, thợ đào {len(hm)} điểm (có đèn H); khung giữ đúng mũ: {sum(len(v) for v in shifts.values())}, sai: {bad2}; dời lớn nhất {max(max(abs(a), abs(c)) for v in shifts.values() for a, c in v)} điểm')

    # N3 người bê không to hơn người đi
    def bbox(f):
        pts = [(x, y) for y in range(len(f)) for x in range(len(f[0])) if f[y][x] != '.']
        return max(p[0] for p in pts) - min(p[0] for p in pts) + 1, max(p[1] for p in pts) - min(p[1] for p in pts) + 1
    rows3, ok3 = [], True
    for k in range(4):
        a, c = S['carrier_walk'][k], S['carrier_carry'][k]
        d = sum(1 for y in range(CH_) for x in range(CW_) if a[y][x] != c[y][x]); ba, bc = bbox(a), bbox(c)
        ok3 &= d <= 8 and ba[0] == bc[0] and abs(ba[1] - bc[1]) <= 1
        rows3.append(f'k{k}: khác {d} điểm, hộp đi {ba[0]}x{ba[1]} / bê {bc[0]}x{bc[1]}')
    report('N3', ok3, '; '.join(rows3))

    # N4 số màu thân người + viền một màu o
    cc = set(''.join(''.join(f) for n in CARR for f in S[n])) - {'.'}
    mc = set(''.join(''.join(f) for n in MIN for f in S[n])) - {'.', 't', 'w'}
    def edge_codes(names):
        cnt = Counter()
        for n in names:
            for f in S[n]:
                H_, W_ = len(f), len(f[0])
                for y in range(H_):
                    for x in range(W_):
                        if f[y][x] == '.': continue
                        if any(not (0 <= x + dx < W_ and 0 <= y + dy < H_) or f[y + dy][x + dx] == '.' for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))): cnt[f[y][x]] += 1
        return cnt
    ec, em = edge_codes(CARR), edge_codes(MIN)
    dark = lambda cnt: [k for k in cnt if k in 'o12']
    ok4 = len(cc) <= 8 and len(mc) <= 8 and dark(ec) == ['o'] and dark(em) == ['o']
    report('N4', ok4, f"thợ khuân {len(cc)} màu {''.join(sorted(cc))}; thợ đào {len(mc)} màu {''.join(sorted(mc))} (không tính cuốc t,w; h vừa là quần vừa là cán nên được tính); viền tối chỉ mã o; điểm mép hình là o: thợ khuân {ec['o'] * 100 // sum(ec.values())}%, thợ đào {em['o'] * 100 // sum(em.values())}% (phần còn lại là tay, bàn tay, đèn, cuốc nhô ra không viền)")

    # N5 nhún khi đi
    tops = [next(y for y, r in enumerate(f) if r.strip('.')) for f in S['carrier_walk']]
    ground = [S['carrier_walk'][k][CH_ - 1].strip('.') != '' for k in (0, 2)]
    ok5 = len(set(tops)) == 2 and max(tops) - min(tops) == 1 and all(ground)
    report('N5', ok5, f'đỉnh đầu carrier_walk theo khung: {tops} (2 mức, lệch {max(tops) - min(tops)}); chân chạm hàng dưới cùng ở khung chạm 0 và 2: {ground}')

    # N6 thay bằng L9 (gói A: baseline mô phỏng cũ không còn áp dụng)

    # N7 thợ sau khác thợ trước
    pg7 = new_page(b); buy_all(pg7); pg7.evaluate('__demo.step(20000)')
    ms_ = pg7.evaluate('__demo.actors().miners')
    fr = sorted((m['x'], m['tier']) for m in ms_ if m['variant'] == 'A' and m['slot'] == 'front')
    bk = sorted((m['x'], m['tier']) for m in ms_ if m['variant'] == 'B' and m['slot'] == 'back')
    ok7 = len(ms_) == 6 and [x for x, _ in fr] == [306] * 4 and [x for x, _ in bk] == [298] * 2 and sorted(t for _, t in fr) == [0, 1, 2, 3] and sorted(t for _, t in bk) == [0, 1]
    report('N7', ok7, f'chỗ trước A: {fr}; chỗ sau B: {bk}')

    # N8 pxtool motion trên sprite sheet xuất từ spriteRows (file phụ vào evidence/nv2/phu/)
    NV2AUX = NV.OUT + '/phu'; os.makedirs(NV2AUX, exist_ok=True)
    def sheet_png(frames, path):
        h, w = len(frames[0]), len(frames[0][0]); im = Image.new('RGBA', (w * len(frames), h), (0, 0, 0, 0))
        for i, f in enumerate(frames):
            for y, r in enumerate(f):
                for x, c in enumerate(r):
                    if c != '.': im.putpixel((i * w + x, y), tuple(int(PAL[c][k:k + 2], 16) for k in (1, 3, 5)) + (255,))
        im.save(path); return path, f'{w}x{h}'
    mot = {}
    for n in ('carrier_walk', 'miner_swing'):
        path, grid = sheet_png(S[n], f'{NV2AUX}/sheet-{n}.png')
        mot[n] = subprocess.run([sys.executable, PXTOOL, 'motion', path, '--grid', grid], capture_output=True, text=True).stdout.strip()
        open(f'{NV2AUX}/motion-{n}.txt', 'w').write(mot[n] + '\n')
    an = subprocess.run([sys.executable, PXTOOL, 'analyze', f'{AUX}/sprite-carrier.png', f'{AUX}/sprite-miner.png'], capture_output=True, text=True).stdout.strip()
    open(f'{NV2AUX}/analyze-nhan-vat.txt', 'w').write(an + '\n')
    report('N8', all(mot.values()), 'pxtool motion: ' + ' || '.join(f"{n}: " + ' | '.join(l.strip() for l in v.splitlines() if l.strip()) for n, v in mot.items()))

    # N9 trang bảng sprite phát động kể cả khi ?paused=1
    pg9 = new_page(b)
    pg9.evaluate('__demo.showSheet(true)'); pg9.wait_for_timeout(150)
    rect = pg9.evaluate('__demo.sheetAnimRect()')
    sh = pg9.locator('#sheet')
    sh.screenshot(path=f'{NV.OUT}/bang-sprite-dong.png'); pg9.wait_for_timeout(400); sh.screenshot(path=f'{NV2AUX}/bang-sprite-dong-2.png')
    a9 = Image.open(f'{NV.OUT}/bang-sprite-dong.png').convert('RGB').crop(tuple(rect)); c9 = Image.open(f'{NV2AUX}/bang-sprite-dong-2.png').convert('RGB').crop(tuple(rect))
    from PIL import ImageChops
    diff9 = ImageChops.difference(a9, c9); nd = sum(1 for p in diff9.get_flattened_data() if p != (0, 0, 0))
    pg9.evaluate('(() => { __demo.showSheet(false); return true; })()')
    report('N9', nd > 0 and not pg9.msgs, f'vùng hàng hoạt cảnh {rect[2]}x{rect[3]}: {nd} điểm ảnh khác nhau giữa hai ảnh cách 400 ms; lỗi console {len(pg9.msgs)}')
    os.remove(f'{NV2AUX}/bang-sprite-dong-2.png')

    # N10 thân v1 giữ nguyên: carrier_walk khác v1 <= 3 điểm mỗi khung; thân chuẩn thợ đào (bỏ t, w và cán h ngoài cột thân) khác v1 <= 2
    d10c = [sum(1 for y in range(CH_) for x in range(CW_) if S['carrier_walk'][k][y][x] != V1['carrier_walk'][k][y][x]) for k in range(4)]
    def body_only(c, x_rel): return '.' if c in 'tw' or (c == 'h' and x_rel > 6) else c
    mr = S['miner_ready'][0]
    d10m = [(x, y) for y in range(11) for x in range(7)
            if body_only(mr[y + MOY][x + MOX], x) != body_only(v1m[y][x], x)]
    extra = [(x, y) for y in range(MW_) for x in range(MW_) if not (MOX <= x < MOX + 7 and y >= MOY) and mr[y][x] not in '.twh']
    report('N10', max(d10c) <= 3 and len(d10m) <= 2 and not extra, f'carrier_walk khác v1 theo khung: {d10c} điểm (≤ 3); thân chuẩn thợ đào (miner_ready[0], không kể t/w/cán) khác miner v1[0]: {len(d10m)} điểm {[(x + MOX, y + MOY) for x, y in d10m]} (≤ 2; đèn H); điểm thân ngoài hộp v1: {len(extra)}')

    # N11 người đứng lùn: thợ khuân carrier_idle[0] cao <= 9; thân thợ đào (không kể cuốc) cao <= 10
    hi_c = bbox(S['carrier_idle'][0])[1]
    ys = [y for y in range(MW_) for x in range(MW_) if mr[y][x] != '.' and body_only(mr[y][x], x - MOX) != '.' and MOX <= x < MOX + 7]
    hi_m = max(ys) - min(ys) + 1
    report('N11', hi_c <= 9 and hi_m <= 10, f'thợ khuân đứng (carrier_idle[0]) cao {hi_c} điểm (≤ 9); thân thợ đào (miner_ready[0], không kể cuốc) cao {hi_m} điểm (≤ 10)')

    # bằng chứng nhân vật 2: ảnh tĩnh từ spriteRows + cảnh ?t=20 sau khi mua đủ nâng cấp, tắt sáng
    NV.make_static(S)
    pgc = new_page(b, 'paused=1&t=20'); buy_all(pgc); pgc.evaluate("__demo.setLightMode('off')")
    one = png_of(pgc, "__demo.logicCanvas.toDataURL('image/png')", f'{NV2AUX}/canh-1x.png')
    im1 = Image.open(one).convert('RGB')
    im1.resize((im1.width * 3, im1.height * 3), Image.NEAREST).save(f'{NV.OUT}/canh-3x.png')
    acts = pgc.evaluate('__demo.actors().carriers')
    xs_ = [c['x'] for c in acts if c['sprite'] in ('carrier_walk', 'carrier_carry')] or [c['x'] for c in acts]
    cx0 = max(0, min(xs_) - 6); cx1 = min(im1.width, max(xs_) + 14)
    im1.crop((cx0, 124, cx1, 146)).resize(((cx1 - cx0) * 12, 22 * 12), Image.NEAREST).save(f'{NV.OUT}/canh-nhan-vat-12x.png')
    report('N12', not pgc.msgs, f"bằng chứng nhân vật 2 ghi vào {NV.OUT}: so-sanh-nhan-vat, bang-khung, onion-walk/carry/swing, 7 GIF, canh-3x, canh-nhan-vat-12x (x {cx0}–{cx1}, thợ khuân: {sorted(set(c['sprite'] for c in acts))}), bang-sprite-dong; lỗi console {len(pgc.msgs)}")

    # ------------------------------------------------------------ L1–L14: gói việc A, dòng đá vật lý (goi-viec-vat-ly.md mục 9)
    VL = EV + '/vl'; VLAUX = VL + '/phu'; os.makedirs(VLAUX, exist_ok=True)
    def logic_img(pgx):
        u = pgx.evaluate("__demo.logicCanvas.toDataURL('image/png')")
        return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB')
    def strip(ims, path, z, cols=None, gap=2):
        cols = cols or len(ims); w, h = ims[0].size; rows = (len(ims) + cols - 1) // cols
        o = Image.new('RGB', (cols * w + gap * (cols - 1), rows * h + gap * (rows - 1)), (0, 0, 0))
        for i, im in enumerate(ims): o.paste(im, ((i % cols) * (w + gap), (i // cols) * (h + gap)))
        o.resize((o.width * z, o.height * z), Image.NEAREST).save(path)
    STAGES = ['wall', 'falling', 'heap', 'shovel', 'spoon', 'clump', 'pile', 'carried', 'belt', 'delivered']
    def tot(f): return sum(f[k]['n'] + f[k]['r'] for k in STAGES)
    def grains_floating(rows):
        return sum(1 for y in range(len(rows) - 1) for x in range(len(rows[0])) if rows[y][x] != '.' and rows[y + 1][x] == '.')

    TIMES = (5, 30, 120, 330)
    r1, r2, r3, r5, ok1, ok2, ok3, ok5 = [], [], [], [], True, True, True, True
    for T in TIMES:
        pv = new_page(b, f'paused=1&t={T}' + ('&sleep=0' if T > 168 else ''))
        f = pv.evaluate('__demo.flow()'); w = pv.evaluate('__demo.wall()'); st = pv.evaluate('JSON.parse(JSON.stringify(__demo.state))')
        gp = pv.evaluate("__demo.grid('pile')")
        exp = 120 + f['walls'] * w['total'] + f.get('injected', {}).get('n', 0) + f.get('injected', {}).get('r', 0); nh = sum(r.count('#') for r in gp); nr = sum(r.count('R') for r in gp)
        good = tot(f) == exp and nh == st['pile']['amount'] and nr == st['pile']['rubies']
        ok1 &= good
        r1.append(f"t={T}: tổng {tot(f)} = 120 + {f['walls']}×{w['total']} = {exp}; lưới đống #{nh}/R{nr} vs state {st['pile']['amount']}/{st['pile']['rubies']}; "
                  + ' '.join(f"{k}={f[k]['n']}+{f[k]['r']}r" for k in STAGES if f[k]['n'] + f[k]['r']))
        ok2 &= w['removed'] == w['target'] and w['total'] - w['remaining'] == w['removed']
        r2.append(f"t={T}: removed {w['removed']}, target {w['target']}, total−remaining {w['total'] - w['remaining']}")
        ok3 &= w['floating'] <= 40; r3.append(f"t={T}: floating {w['floating']}")
        ok5 &= w['shift'] == w['cMin'] and w['slabDrawX'] == 316 - w['shift']
        r5.append(f"t={T}: cMin {w['cMin']}, shift {w['shift']}, slabDrawX {w['slabDrawX']}")
        if T == 120:   # L4 phần 1 + đo khoảng hở giữa đầu cuốc (x=316) và mặt phiến ở hàng bổ của từng thợ (thông tin cho báo cáo)
            fb = (w['fallback'], w['removed'])
            m120 = pv.evaluate('__demo.wallMask()')
            gaps = {137 - 24 * k: next((c - w['shift'] for c, ch in enumerate(m120[137 - 24 * k]) if ch == '#'), None) for k in range(3)}
            # L3 phần 2 và L4 phần 2 trên cùng trang
            pv.evaluate('__demo.setMining(false)'); pv.evaluate('__demo.step(3000)')
            w3 = pv.evaluate('__demo.wall()'); f3 = pv.evaluate('__demo.flow()')
            # hạt đang rơi sau khi thợ khuân lấy hạt bên dưới là hợp lệ (đo: tối đa 5 khung); không hạt nào được treo quá 10 khung
            fl3 = 99
            for _ in range(10):
                fl3 = min(fl3, grains_floating(pv.evaluate("__demo.grid('pile')")) + grains_floating(pv.evaluate("__demo.grid('heap')")))
                if fl3 == 0: break
                pv.evaluate('__demo.step(1000 / 60)')
            mask0 = pv.evaluate('__demo.wallMask()'); rem0 = pv.evaluate('__demo.wall().removed')
            pv.evaluate('__demo.hit(143, 0.75)'); last = pv.evaluate('__demo.wall().last')[-2:]   # máu ô độ sâu 1 = 0,5 (gói việc nhà thợ): 1 máu = 2 ô
            pv.evaluate('__demo.step(500)'); mask1 = pv.evaluate('__demo.wallMask()'); rem1 = pv.evaluate('__demo.wall().removed')
            cnt = lambda m: sum(r.count('#') for r in m)
            cols = {c for c, y in last}
            changed = sorted({c for y in range(144) for c in range(20) if mask0[y][c] != mask1[y][c]})
            ok4b = rem1 - rem0 == 2 and cnt(mask0) - cnt(mask1) == 2 and all(125 <= y <= 143 for c, y in last) and set(changed) <= cols
        pv.close()
    report('L1', ok1, ' | '.join(r1))
    report('L2', ok2, '; '.join(r2))
    ok3b = w3['floating'] == 0 and f3['falling']['n'] + f3['falling']['r'] == 0 and fl3 == 0
    report('L3', ok3 and ok3b, '; '.join(r3) + f"; ?t=120 + setMining(false) + step(3000): floating {w3['floating']}, đang rơi {f3['falling']['n'] + f3['falling']['r']}, hạt có ô dưới trống (đống + bãi) {fl3}")
    report('L4', fb[0] <= 0.05 * fb[1] and ok4b, f"?t=120: fallback {fb[0]} ≤ 5% × removed {fb[1]} = {0.05 * fb[1]:.0f}; hit(143, 1): removed +{rem1 - rem0}, ô mất {cnt(mask0) - cnt(mask1)}, 2 ô gỡ (cột, hàng trước khi rơi) {last}, cột thay đổi {changed}")
    # L5: lấy mẫu mỗi 1 s trong lớp đầu (sleep=0: vượt giây 168)
    pv = new_page(b, 'paused=1&sleep=0')
    seq = pv.evaluate("""() => { const out = []; for (let i = 0; i < 900; i++) { const w = __demo.wall(), f = __demo.flow(); if (f.walls > 1) break;
        out.push([i, w.remaining, w.shift]); __demo.step(1000); } return out; }""")
    bad5 = [(a[0], c[0]) for a, c in zip(seq, seq[1:]) if c[1] > a[1] or c[2] < a[2]]
    t_break = len(seq)
    report('L5', ok5 and not bad5, '; '.join(r5) + f"; lớp đầu {len(seq)} mẫu/1 s: remaining {seq[0][1]} → {seq[-1][1]}, shift {seq[0][2]} → {seq[-1][2]}, vi phạm {bad5[:3]}")
    pv.close()
    # L6: tới mẫu đầu tiên có walls == 2 (bước thô 1 s tới gần, rồi từng bước mô phỏng)
    pv = new_page(b, f'paused=1&sleep=0&t={max(0, t_break - 3)}')
    r6 = pv.evaluate("""() => { for (let i = 0; i < 600; i++) { const f = __demo.flow(); if (f.walls === 2) { const w = __demo.wall(); return [i, w.remaining, w.total, w.shift, w.rubyCells]; } __demo.step(1000 / 60); } return null; }""")
    report('L6', r6 is not None and r6[1] >= r6[2] - 20 and r6[3] <= 1 and r6[4] >= 1, f"lớp đầu vỡ sau ≈ {t_break - 3 + (r6[0] if r6 else 0) / 60:.2f} s; tại mẫu đầu tiên walls=2: remaining {r6[1] if r6 else '?'}/{r6[2] if r6 else '?'}, shift {r6[3] if r6 else '?'}, rubyCells {r6[4] if r6 else '?'}")
    t_first = t_break - 3 + (r6[0] if r6 else 0) / 60
    pv.close()
    # L7: thợ xúc
    CLEAR = """() => { for (let i = 0; i < 300; i++) { const f = __demo.flow(); if (f.heap.n + f.heap.r + f.falling.n + f.falling.r + f.shovel.n + f.shovel.r + f.spoon.n + f.spoon.r + f.clump.n + f.clump.r === 0) return i; __demo.step(100); } return -1; }"""
    pv = new_page(b, 'paused=1&t=40'); pv.evaluate('__demo.setMining(false)'); c7 = pv.evaluate(CLEAR)
    S4 = lambda f: f['pile']['n'] + f['carried']['n'] + f['belt']['n'] + f['delivered']['n']
    f0 = pv.evaluate('__demo.flow()'); pv.evaluate('__demo.addHeap(60, 0)'); pv.evaluate('__demo.step(10000)'); f1 = pv.evaluate('__demo.flow()')
    report('L7', c7 >= 0 and f1['heap']['n'] + f1['heap']['r'] == 0 and f1['spoon']['n'] + f1['spoon']['r'] == 0 and S4(f1) - S4(f0) == 60,
           f"chờ trống {c7 * 100} ms; addHeap(60,0) + step(10000): bãi {f1['heap']['n']}, thìa {f1['spoon']['n']}, pile+carried+belt+delivered tăng {S4(f1) - S4(f0)} (= 60)")
    pv.close()
    # L8: ruby không mất và nhìn thấy; chụp ảnh ruby trên đống
    # đống lớn (≈ 1.300 hạt). Viên rơi trúng sườn thì lăn xuống chân đống (đúng luật hạt) và thợ khuân lấy ngay;
    # thử vài thời điểm để có trường hợp ruby nằm lại trên mặt đống ≥ 3 s mà kiểm được "không bị đè"
    for T8 in (200, 215, 230, 245, 260):
        pv = new_page(b, f'paused=1&sleep=0&t={T8}'); pv.evaluate('__demo.setMining(false)'); pv.evaluate(CLEAR)
        r8 = pv.evaluate("""() => { const totR = f => ['wall','falling','heap','shovel','spoon','clump','pile','carried','belt','delivered'].reduce((a, k) => a + f[k].r, 0);
        __demo.addHeap(0, 1); const r0 = totR(__demo.flow()); let bad = 0, badR = 0, since = -1, checked = 0, seen = { heap: 0, shovel: 0, spoon: 0, clump: 0, pile: 0, carried: 0, belt: 0, delivered: 0 }, shotAt = -1;
        for (let i = 0; i < 300; i++) { __demo.step(100); const f = __demo.flow(); if (totR(f) !== r0) badR++;
          for (const k in seen) if (f[k].r) seen[k]++;
          const g = __demo.grid('pile'); let any = false, buried = 0;
          for (let y = 0; y < g.length; y++) for (let x = 0; x < g[0].length; x++) if (g[y][x] === 'R') { any = true; for (let yy = 0; yy < y; yy++) if (g[yy][x] !== '.') { buried++; break; } }
          if (any) { if (since < 0) since = i; } else since = -1;
          if (since >= 0 && i - since >= 30) { checked++; if (buried) bad++; }
          if (since >= 0 && i - since === 3 && shotAt < 0) { shotAt = i; window.__rubyShot = __demo.logicCanvas.toDataURL('image/png'); const p = []; g.forEach((r, y) => { const x = r.indexOf('R'); if (x >= 0) p.push([x, y]); }); window.__rubyPos = p; } }
        return [r0, badR, checked, bad, seen, shotAt]; }""")
        if r8[2] > 0 or T8 == 260: break
        pv.close()

    if r8[5] >= 0:
        rp = pv.evaluate('window.__rubyPos')[0]; im = Image.open(io.BytesIO(base64.b64decode(pv.evaluate('window.__rubyShot').split(',')[1]))).convert('RGB')
        cx, cy = 140 + rp[0], 84 + rp[1]; im.crop((cx - 30, cy - 14, cx + 30, min(168, cy + 16))).resize((360, (min(168, cy + 16) - cy + 14) * 6), Image.NEAREST).save(f'{VL}/ruby-tren-dong.png')
    report('L8', r8[1] == 0 and r8[3] == 0, f"?t={T8}: tổng ruby {r8[0]} không đổi qua 300 mẫu (lệch {r8[1]} mẫu); số mẫu ruby đã ở đống ≥ 3 s: {r8[2]}, bị hạt đè: {r8[3]}; số mẫu thấy ruby ở từng chặng {r8[4]}")
    pv.close()
    # L9: tất định + baseline
    runs = []
    for _ in range(2):
        pv = new_page(b, 'paused=1&t=60'); runs.append(pv.evaluate("JSON.stringify([__demo.state, __demo.flow(), __demo.grid('pile')])")); pv.close()
    json.dump(json.loads(runs[0]), open(f'{VL}/baseline.json', 'w'), ensure_ascii=False)
    sp = []   # step giữ phần dư: 100 lần step(10) phải bằng đúng step(1000) (60 bước)
    for js_ in ("for (let i = 0; i < 100; i++) __demo.step(10)", "__demo.step(1000)"):
        pv = new_page(b, 'paused=1&t=30'); pv.evaluate(f"() => {{ {js_}; }}"); sp.append(pv.evaluate("JSON.stringify([__demo.state, __demo.flow(), __demo.grid('pile'), __demo.wall()])")); pv.close()
    runs_ok = runs[0] == runs[1] and sp[0] == sp[1]
    st9 = json.loads(runs[0])[0]
    report('L9', runs_ok, f"hai lần ?paused=1&t=60 giống hệt (state + flow + grid pile): {runs[0] == runs[1]}; 100×step(10) ≡ step(1000): {sp[0] == sp[1]}; pha lê {st9['crystals']}, ruby {st9['rubies']}, độ sâu {st9['depth']}, đống {st9['pile']}; lưu {VL}/baseline.json")
    # L10: tắc chân vách
    pv = new_page(b)
    pv.evaluate('__demo.addHeap(280, 0)'); pv.evaluate('__demo.step(100)')
    wt = pv.evaluate('__demo.actors().miners.map(m => m.waiting)')
    s10 = pv.evaluate("""() => { const out = []; for (let i = 0; i < 60; i++) { const f = __demo.flow(); out.push([__demo.wall().removed, f.heap.n + f.heap.r + f.falling.n + f.falling.r]); __demo.step(1000 / 60); } return out; }""")
    bad10 = [i for i in range(1, len(s10)) if s10[i - 1][1] >= 260 and s10[i][0] > s10[i - 1][0]]
    report('L10', all(wt) and len(wt) == 1 and not bad10, f"addHeap(280,0) + step(100): waiting {wt}; 60 mẫu tiếp: bãi+đang rơi {s10[0][1]} → {s10[-1][1]}, removed {s10[0][0]} → {s10[-1][0]}, mẫu tăng khi ≥260: {bad10[:3]}")
    pv.close()
    # L11: không còn súng
    pv = new_page(b, 'paused=1&t=20')
    k11 = sorted({l['kind'] for l in pv.evaluate('__demo.lights()')})
    hs = pv.evaluate("[__demo.hasSprite('turret'), __demo.hasSprite('muzzle'), 'H' in __demo.state.levels]")
    pv.evaluate('__demo.give(10000, 0)'); pv.evaluate("['A', 'B', 'C', 'G'].map(k => __demo.buy(k))"); cap11 = pv.evaluate('__demo.caps()')   # C cần B (gói việc nhà thợ)
    report('L11', 'bullet' not in k11 and 'muzzle' not in k11 and hs == [False, False, False] and cap11['spoonCap'] == 45,
           f"kind ánh sáng {k11}; hasSprite turret/muzzle, khoá H: {hs}; sau 1 cấp G: thìa {cap11['spoonCap']}, xẻng {cap11['scoop']}")
    pv.close()
    # L12: hiệu năng tách tick / vẽ, đủ nâng cấp, đống 1.500 hạt
    pv = new_page(b); buy_all(pv); pv.evaluate("__demo.setLightMode('new')"); pv.evaluate('__demo.step(3000)')
    npile = pv.evaluate('__demo.state.pile.amount'); npile = pv.evaluate(f'__demo.addPile({max(0, 1500 - npile)})')
    pv.evaluate('__demo.perf(60)')
    tk, rd = pv.evaluate('__demo.perf(600)')
    def stats(a): a = sorted(a); return sum(a) / len(a), a[int(0.95 * len(a)) - 1], a[-1]
    st_t, st_r = stats(tk), stats(rd)
    report('L12', st_t[0] + st_r[0] <= 6, f"đủ nâng cấp, đống {npile} hạt, 600 khung 'new': tick TB {st_t[0]:.3f} / p95 {st_t[1]:.3f} / max {st_t[2]:.3f} ms; vẽ TB {st_r[0]:.3f} / p95 {st_r[1]:.3f} / max {st_r[2]:.3f} ms; tổng TB {st_t[0] + st_r[0]:.3f} (≤ 6), Chrome headless")
    pv.close()
    # L13: bảng màu (tiêu chí 3) + lúc đang có đá rơi, đá trong thìa
    pv = new_page(b, 'paused=1&t=20'); pv.evaluate("__demo.setLightMode('off')")
    st13 = pv.evaluate("() => { for (let i = 0; i < 600; i++) { const f = __demo.flow(); if (f.falling.n > 0 && f.spoon.n > 0) return [i, f.falling.n, f.spoon.n]; __demo.step(1000 / 60); } return null; }")
    c13 = pv.evaluate(COLORS_JS); bad13 = [c for c in c13 if c not in PALETTE]
    report('L13', st13 is not None and not bad13, f"'off' (đang có {st13[1] if st13 else 0} viên rơi, {st13[2] if st13 else 0} viên trong thìa): {len(c13)} màu, ngoài bảng màu {len(bad13)} {bad13[:3]}; tiêu chí 3 ở trên")
    pv.close()
    # L14: thợ xúc đúng thân
    LS = {n: pgn.evaluate(f"__demo.spriteRows('{n}')") for n in ('loader_idle', 'loader_scoop')}
    hm_l = {k: v for k, v in hm.items() if v != 'H'}
    hm_m = {(2 * MOX + 6 - x, y): v for (x, y), v in hm_l.items()}   # khối mũ lật trong 7 cột thân (khung hất quay mặt trái)
    bad14, sh14 = [], []
    for n, frs in LS.items():
        for i, f in enumerate(frs or []):
            if (len(f[0]), len(f)) != (14, 14): bad14.append(f'{n}[{i}] cỡ {len(f[0])}x{len(f)}'); continue
            d = keeps(f, hm_l) or keeps(f, hm_m)
            if d is None: bad14.append(f'{n}[{i}] mũ'); continue
            sh14.append(d)
            if 'H' in ''.join(f): bad14.append(f'{n}[{i}] có đèn H')
    report('L14', LS['loader_idle'] and len(LS['loader_idle']) == 2 and len(LS['loader_scoop']) == 4 and not bad14,
           f"loader_idle {len(LS['loader_idle'] or [])} khung, loader_scoop {len(LS['loader_scoop'] or [])} khung, đều 14x14; khối mũ v1 ({len(hm_l)} điểm, không đèn) giữ ở mọi khung, dời {sh14}; lỗi {bad14}")

    # ------------------------------------------------------------ ảnh bằng chứng evidence/vl/
    # bảng khung thợ xúc ×8
    frs = [f for n in ('loader_idle', 'loader_scoop') for f in LS[n]]
    ims = []
    for f in frs:
        im = Image.new('RGB', (14, 14), tuple(int(PAL['1'][k:k + 2], 16) for k in (1, 3, 5)))
        for y, r in enumerate(f):
            for x, c in enumerate(r):
                if c != '.': im.putpixel((x, y), tuple(int(PAL[c][k:k + 2], 16) for k in (1, 3, 5)))
        ims.append(im)
    strip(ims, f'{VL}/bang-khung-tho-xuc.png', 8, gap=2)
    # vách 5 mức của lớp đầu, 'new'
    pv = new_page(b, 'paused=1&sleep=0'); pv.evaluate("__demo.setLightMode('new')"); crops, info5 = [], []
    for lvl in (0.995, 0.75, 0.5, 0.25, 0.05):
        pv.evaluate(f"() => {{ let n = 0; while (__demo.flow().walls === 1 && __demo.wall().remaining / __demo.wall().total > {lvl} && n++ < 20000) __demo.step(50); }}")
        w = pv.evaluate('__demo.wall()'); crops.append(logic_img(pv).crop((270, 0, 384, 168))); info5.append(f"{w['remaining'] * 100 / w['total']:.0f}% (còn {w['remaining']}, shift {w['shift']})")
    strip(crops, f'{VL}/vach-5-muc.png', 4, gap=4); pv.close()
    # xúc, hất, thìa đầy, kéo căng, bật, bọc đang bay
    pv = new_page(b, 'paused=1&t=20')
    want = ['xuc', 'hat', 'day', 'keo', 'bat', 'bay']; got = {}; n_bay = 0
    for _ in range(1200):
        a = pv.evaluate("(() => { const a = __demo.actors(), f = __demo.flow(); return [a.loader.sprite, a.loader.frame, a.catapult, f.spoon.n + f.spoon.r, __demo.caps().spoonCap, f.clump.n + f.clump.r, f.shovel.n + f.shovel.r]; })()")
        key = None
        if 'xuc' not in got and a[0] == 'loader_scoop' and a[1] == 0 and a[3] >= 8: key = 'xuc'
        elif 'hat' not in got and 'xuc' in got and a[0] == 'loader_scoop' and a[1] == 2 and a[6] > 0: key = 'hat'
        elif 'day' not in got and a[2] == 'load' and a[3] >= a[4] - 2 * a[6] and a[3] > 0 and a[6] > 0 and a[1] == 3: key = 'day'   # mẻ xẻng cuối đang rơi vào thìa (thìa đầy là máy chuyển sang kéo căng ngay trong bước đó)
        elif 'keo' not in got and 'day' in got and a[2] == 'draw': key = 'keo'
        elif 'bat' not in got and 'keo' in got and a[2] == 'fire': key = 'bat'
        elif 'bay' not in got and 'bat' in got and a[5] > 0:   # bọc đã bay được 9 bước (150 ms), còn trong khung cắt
            n_bay += 1
            if n_bay >= 9: key = 'bay'
        if key: got[key] = logic_img(pv).crop((250, 100, 320, 150))
        if len(got) == 6: break
        pv.evaluate('__demo.step(1000 / 60)')
    strip([got[k] for k in want if k in got], f'{VL}/xuc-ban-6-khung.png', 6, cols=3, gap=2); pv.close()
    # đống 120, 500, 1200, 2000 viên
    pv = new_page(b, 'paused=1&sleep=0'); dong, info_d = [], []
    for thr in (120, 500, 1200, 1990):
        n = pv.evaluate(f"() => {{ let k = 0, best = 0; while (__demo.state.pile.amount + __demo.state.pile.rubies < {thr} && k++ < 600) __demo.step(1000); return __demo.state.pile.amount + __demo.state.pile.rubies; }}")
        dong.append(logic_img(pv).crop((135, 80, 245, 150))); info_d.append(n)
    strip(dong, f'{VL}/dong-4-muc.png', 4, cols=2, gap=2); pv.close()
    # toàn cảnh ?t=20 'new' ×3 + trước/sau
    pv = new_page(b, 'paused=1&t=20'); pv.evaluate("__demo.setLightMode('new')")
    im20 = logic_img(pv); im20.resize((im20.width * 3, im20.height * 3), Image.NEAREST).save(f'{VL}/canh-3x.png'); pv.close()
    a_, c_ = Image.open(EV + '/vach/canh-3x.png').convert('RGB'), Image.open(f'{VL}/canh-3x.png').convert('RGB')
    ts = Image.new('RGB', (max(a_.width, c_.width), a_.height + c_.height + 6), (10, 11, 20)); ts.paste(a_, (0, 0)); ts.paste(c_, (0, a_.height + 6)); ts.save(f'{VL}/truoc-sau.png')
    # nhịp: pha lê sau 60 s, 300 s (không mua gì)
    pv = new_page(b, 'paused=1&t=60&sleep=0'); c60 = pv.evaluate('__demo.state.crystals'); pv.evaluate('__demo.step(240000)'); c300 = pv.evaluate('__demo.state.crystals'); pv.close()
    pv = new_page(b, 'paused=1&t=300'); c300s = pv.evaluate('__demo.state.crystals'); pv.close()
    print(f"Nhịp (không mua gì, sleep=0): lớp đầu vỡ ở ≈ {t_first:.1f} s; pha lê sau 60 s = {c60}, sau 300 s = {c300}; có giờ ngủ sau 300 s = {c300s}")
    print(f"Khoảng hở đầu cuốc (x=316) tới mặt phiến lúc ?t=120 theo hàng bổ (điểm ảnh): {gaps}")
    lo_checks(b)
    nha_checks(b)
    print(f"Ảnh: {VL}/ vach-5-muc.png [{'; '.join(info5)}], xuc-ban-6-khung.png [{', '.join(k for k in want if k in got)}], dong-4-muc.png {info_d}, ruby-tren-dong.png, bang-khung-tho-xuc.png, canh-3x.png, truoc-sau.png")
    b.close()

print(f"TỔNG: {sum(results)}/{len(results)} ĐẠT")
