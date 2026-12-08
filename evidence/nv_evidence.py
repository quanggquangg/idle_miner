#!/usr/bin/env python3
"""Bằng chứng gói việc nhân vật (goi-viec-nhan-vat.md mục 6) — ảnh tĩnh dựng từ dữ liệu sprite.
Dùng: from nv_evidence import make_static; make_static(rows_by_name)  (check.py gọi, rows lấy từ __demo.spriteRows)
Chạy riêng: python3 evidence/nv_evidence.py  (đọc thẳng src/sprites.txt)"""
import json, os, subprocess, sys
from PIL import Image, ImageDraw

ROOT = '/home/claude/crystal-mine'
OUT = ROOT + '/evidence/nv'
PXTOOL = '/root/.claude/skills/synced/5b367f43-4674-4c7a-ac19-74316ca9b323_615aad26-cd8c-45c7-838a-f1790338156a/pixel-art-sprites/scripts/pxtool.py'
PAL = json.load(open(ROOT + '/src/pal.json'))
BG = (0x12, 0x14, 0x2a)
ANIMS = ['carrier_idle', 'carrier_walk', 'carrier_carry', 'carrier_lift', 'carrier_lower', 'carrier_turn', 'miner_ready', 'miner_swing', 'miner_stagger']


def rgb(h): return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


def parse(path):
    S, cur = {}, None
    for l in open(path).read().split('\n'):
        if l.startswith(';') or not l.strip(): continue
        if l.startswith('@'): cur = l[1:].split()[0]; S[cur] = [[]]; continue
        if l.startswith('#frame'): S[cur].append([]); continue
        if cur: S[cur][-1].append(l)
    return S


def draw(im, rows, x, y, z):
    d = ImageDraw.Draw(im)
    for j, r in enumerate(rows):
        for i, c in enumerate(r):
            if c != '.' and 0 <= x + i * z < im.width: d.rectangle([x + i * z, y + j * z, x + i * z + z - 1, y + j * z + z - 1], fill=rgb(PAL[c]))


def with_tray(body, tray, tray_y, tray_x=0, top=4, behind=True):
    """ghép thân + khay lên lưới cao hơn top hàng; tray_y tính theo hệ toạ độ của thân.
    behind=True: khay vẽ trước, thân đè lên (như trong game mới)"""
    w = max(len(body[0]), tray_x + len(tray[0])); h = len(body) + top
    g = [['.'] * w for _ in range(h)]
    layers = [(tray, tray_x, top + tray_y), (body, 0, top)] if behind else [(body, 0, top), (tray, tray_x, top + tray_y)]
    for art, ox, oy in layers:
        for j, r in enumerate(art):
            for i, c in enumerate(r):
                if c != '.' and 0 <= j + oy < h: g[j + oy][i + ox] = c
    return [''.join(r) for r in g]


def top_row(f): return next(y for y, r in enumerate(f) if r.strip('.'))


def carry_frames(S):
    """thợ khuân bê đúng như trong game: khay trễ thân 1 khung"""
    tops = [top_row(f) for f in S['carrier_walk']]
    return [with_tray(f, S['tray'][1], tops[(k + 3) % 4] - len(S['tray'][1]) + 1) for k, f in enumerate(S['carrier_carry'])]


def write_txt(frames, path):
    open(path, 'w').write('\n#frame\n'.join('\n'.join(f) for f in frames) + '\n')


def pad_to(frames, w, h, bottom=True):
    out = []
    for f in frames:
        fw, fh = len(f[0]), len(f)
        rows = ['.' * w] * (h - fh) + [r + '.' * (w - fw) for r in f] if bottom else [r + '.' * (w - fw) for r in f] + ['.' * w] * (h - fh)
        out.append(rows)
    return out


def make_static(S, v1_path=ROOT + '/src/v1_chars.txt', v2_path=OUT + '/v2_chars.txt'):
    os.makedirs(OUT, exist_ok=True)
    pal = OUT + '/pal.json'; json.dump(PAL, open(pal, 'w'))
    V1, V2 = parse(v1_path), parse(v2_path)
    # 1) so-sanh-nhan-vat.png: cột v1 | đợt 2 | mới ; hàng đi 0, bê 0 kèm khay, thợ đào đứng ; ×12 trên #12142a
    z = 12
    def v_carry(V, name):   # v1/v2: khay đặt như code cũ (y-4, +1 ở khung chẵn)
        return with_tray(V[name][0], V['tray'][1], -4 + 1, behind=False)
    grid = [
        [V1['carrier_walk'][0], V2['carrier_walk_h'][0], S['carrier_walk'][0]],
        [v_carry(V1, 'carrier_carry'), v_carry(V2, 'carrier_carry_h'), carry_frames(S)[0]],
        [V1['miner'][0], V2['miner_r'][0], S['miner_ready'][0]],
    ]
    cw, gap = 16 * z, 24
    rh = [max(len(c) for c in row) * z for row in grid]
    im = Image.new('RGB', (3 * cw + 4 * gap, sum(rh) + 4 * gap + 20), BG)
    d = ImageDraw.Draw(im)
    for i, t in enumerate(['v1', 'dot 2', 'moi']): d.text((gap + i * (cw + gap) + 4, 6), t, fill=(160, 168, 200))
    y = 20 + gap
    for r, row in enumerate(grid):
        for c, f in enumerate(row):
            x = gap + c * (cw + gap) + (cw - len(f[0]) * z) // 2
            draw(im, f, x, y + rh[r] - len(f) * z, z)
        y += rh[r] + gap
    im.save(OUT + '/so-sanh-nhan-vat.png')
    # 2) bang-khung.png: mọi khung của 9 hoạt cảnh ×8, mỗi hoạt cảnh một hàng (thợ khuân bê kèm khay)
    z = 8; rows = []
    for n in ANIMS:
        frs = carry_frames(S) if n == 'carrier_carry' else S[n]
        rows.append((n, frs))
    W = max(sum(len(f[0]) * z + 12 for f in frs) for _, frs in rows) + 24
    H = sum(max(len(f) for f in frs) * z + 26 for _, frs in rows) + 12
    im = Image.new('RGB', (W, H), (0x1d, 0x21, 0x40)); d = ImageDraw.Draw(im); y = 8
    for n, frs in rows:
        d.text((12, y), n, fill=(160, 168, 200)); y += 14; x = 12; hh = max(len(f) for f in frs) * z
        for f in frs:
            d.rectangle([x, y, x + len(f[0]) * z - 1, y + hh - 1], fill=BG)
            draw(im, f, x, y + hh - len(f) * z, z); x += len(f[0]) * z + 12
        y += hh + 12
    im.save(OUT + '/bang-khung.png')
    # 3) onion + GIF qua pxtool (file chữ tạm trong evidence/nv/txt)
    T = OUT + '/txt'; os.makedirs(T, exist_ok=True)
    A = json.load(open(ROOT + '/evidence/nv/anim_ms.json')) if os.path.exists(ROOT + '/evidence/nv/anim_ms.json') else {}
    src = {'walk': S['carrier_walk'], 'carry': pad_to(carry_frames(S), 8, 16), 'swing': S['miner_swing']}
    for k, frs in src.items():
        write_txt(frs, f'{T}/{k}.txt')
        subprocess.run([sys.executable, PXTOOL, 'strip', f'{T}/{k}.txt', pal, '-o', f'{OUT}/onion-{k}.png', '--onion', '--scale', '8'], check=True, capture_output=True)
    gifs = {'carrier_idle': S['carrier_idle'], 'carrier_walk': S['carrier_walk'], 'carrier_carry': pad_to(carry_frames(S), 8, 16),
            'carrier_lift': S['carrier_lift'], 'miner_ready': S['miner_ready'], 'miner_swing': S['miner_swing'], 'miner_stagger': S['miner_stagger']}
    for n, frs in gifs.items():
        seq, ms = A.get(n, (list(range(len(frs))), [120] * len(frs)))
        write_txt([frs[i] for i in seq], f'{T}/{n}.txt')
        subprocess.run([sys.executable, PXTOOL, 'anim', f'{T}/{n}.txt', pal, '-o', f'{OUT}/{n}.gif', '--ms', ','.join(str(int(round(m))) for m in ms), '--scale', '8'], check=True, capture_output=True)
    import shutil; shutil.rmtree(T, ignore_errors=True); os.remove(pal)
    return OUT


if __name__ == '__main__':
    S = parse(ROOT + '/src/sprites.txt')
    print(make_static(S))
