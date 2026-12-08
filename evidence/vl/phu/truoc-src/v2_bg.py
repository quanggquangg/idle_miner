"""v2: static cave background 384x144 (@bg e=d), drawn far -> near:
back wall (1) with strata (2), ceiling (o) + stalactites, timbered tunnel mouth, far niche,
5 crystal clusters (b c, tips d emissive), low ridges (o with a 2 top edge)."""
import random
from paint import G, replace_section

W, H = 384, 144
g = G(W, H)
for y in range(H): g.put(0, y, '1' * W)

# ---------------------------------------------------------------- strata (code 2)
# calm zones: kept free of strata so the eye can rest (each >= 40x20)
CALM = [(150, 62, 214, 98), (18, 50, 66, 88), (232, 84, 286, 118), (60, 14, 120, 34)]
def calm(x, y): return any(x0 <= x <= x1 and y0 <= y <= y1 for x0, y0, x1, y1 in CALM)
rnd = random.Random(2026)
# bedding planes: (y at x=0, slope px per px, x range); each plane is broken into lenses 20-60 long
BEDS = [  # (y0, slope, planes spacing list, x from, x to)
    (22, 0.030, [0, 4, 9], 0, 384),
    (46, -0.020, [0, 4, 9], 0, 384),
    (76, 0.025, [0, 5], 0, 384),
    (104, -0.015, [0, 4, 9], 0, 384),
    (130, 0.010, [0, 5], 0, 384),
]
def lens(x0, y0, slope, n):
    """a lens: 1px thick ends, 2px thick middle; follows the bedding slope in clean steps"""
    end = max(3, n // 6)
    for i in range(n):
        x = x0 + i; y = round(y0 + slope * i)
        if not (0 <= x < W) or calm(x, y): continue
        g.put(x, y, '2')
        if end <= i < n - end and not calm(x, y + 1): g.put(x, y + 1, '2')
for y0, slope, offs, xa, xb in BEDS:
    for k, off in enumerate(offs):
        x = xa + rnd.randint(-20, 10) + k * 7
        while x < xb:
            n = rnd.randint(20, 60)
            yy = y0 + off + slope * x + rnd.choice([0, 0, 1, -1])
            lens(x, yy, slope, n)
            x += n + rnd.randint(10, 30)

# ---------------------------------------------------------------- ceiling (o), rows 0-13, ragged lower edge
prof = []; y = 9; x = 0
while x < W:
    run = rnd.randint(4, 12)
    y = max(5, min(13, y + rnd.choice([-2, -1, 1, 2])))
    prof += [y] * run; x += run
prof = prof[:W]
for x in range(W):
    for yy in range(0, prof[x] + 1): g.put(x, yy, 'o')
STAL = [  # hand shapes, hung from the ceiling edge (tapering in clean 3-2-1 steps)
    ['ooooooooooo', '.ooooooooo.', '.oooooooo..', '..oooooo...', '..ooooo....', '...oooo....', '...ooo.....', '...ooo.....', '....oo.....', '....oo.....', '....o......', '....o......'],
    ['oooooooo', '.oooooo.', '..oooo..', '..oooo..', '..ooo...', '...oo...', '...o....', '...o....'],
    ['ooooooooooooo', '.ooooooooooo.', '..ooooooooo..', '..ooooo.ooo..', '...oooo..oo..', '...ooo...oo..', '....oo...o...', '....oo.......', '....o........', '....o........'],
    ['oooooo', '.oooo.', '.ooo..', '..oo..', '..o...'],
]
for k, sx in [(0, 18), (3, 40), (2, 92), (1, 128), (3, 150), (0, 176), (1, 204), (2, 250), (3, 280), (1, 298)]:
    s_ = STAL[k]; top = max(prof[sx:sx + len(s_[0])])
    g.block(sx, top, s_, skip='.')

# ---------------------------------------------------------------- far niche (o, rounded, no frame) x 214-232, y 60-80
NICHE = ['......ooooooo......',
         '...ooooooooooooo...',
         '.ooooooooooooooooo.',
         '.ooooooooooooooooo.',
         'ooooooooooooooooooo'] + ['ooooooooooooooooooo'] * 11 + [
         '.ooooooooooooooooo.',
         '.ooooooooooooooooo.',
         '..ooooooooooooooo..',
         '...2ooooooooooo2...',
         '.....222222222.....']
g.block(214, 60, NICHE, skip='.')

# ---------------------------------------------------------------- tunnel mouth: arch hole x 104-124, y 112-143, timber frame 2px
ARCH = {112: (110, 118), 113: (108, 120), 114: (106, 122), 115: (105, 123)}
inside = set()
for yy in range(112, 144):
    x0, x1 = ARCH.get(yy, (104, 124))
    for xx in range(x0, x1 + 1): inside.add((xx, yy))
def depth(p):  # distance (chebyshev) to the outside of the arch
    for d in range(1, 4):
        if any((p[0] + dx, p[1] + dy) not in inside for dx in range(-d, d + 1) for dy in range(-d, d + 1) if p[1] + dy <= 143): return d
    return 9
for (xx, yy) in inside:
    d = depth((xx, yy))
    g.put(xx, yy, 'h' if d == 1 else ('g' if d == 2 else 'o'))
for jx, jy in [(106, 116), (107, 116), (121, 116), (122, 116)]: g.put(jx, jy, 'o')   # joints where posts meet the arch

# ---------------------------------------------------------------- crystal clusters (b, c; tips d)
CLUSTERS = {
    'k1': ['..d...', '..cd..', 'd.cb..', 'cbcb.d', 'cbcbcb'],
    'k2': ['...d.', '.d.c.', '.cdcd', 'cbcbc', 'bcbcb'],
    'k3': ['.d..', '.cd.', 'dcb.', 'cbcd', 'cbcb'],
}
def mirror(s): return [r[::-1] for r in s]
for (cx, cy), shp in zip([(70, 40), (160, 24), (120, 72), (236, 50), (270, 30)],
                         [CLUSTERS['k1'], CLUSTERS['k3'], CLUSTERS['k2'], mirror(CLUSTERS['k1']), mirror(CLUSTERS['k3'])]):
    w, h = len(shp[0]), len(shp)
    # clear a 1px halo of plain wall so the cluster never sits on a stratum line
    for yy in range(cy - h // 2 - 1, cy - h // 2 + h + 1): g.put(cx - w // 2 - 1, yy, '1' * (w + 2))
    g.block(cx - w // 2, cy - h // 2, shp, skip='.')

# ---------------------------------------------------------------- low ridges at the foot of the wall: o with a 2 top edge
RIDGE = ['...........................ooooo.............................',
         '.....................oooooooooooooooo.........................',
         '..............ooooooooooooooooooooooooooo....................',
         '.........oooooooooooooooooooooooooooooooooooooo..............',
         '.....ooooooooooooooooooooooooooooooooooooooooooooooooo........',
         '..oooooooooooooooooooooooooooooooooooooooooooooooooooooooo....',
         'ooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo']
RIDGE2 = ['.............oooooo.................',
          '........oooooooooooooooo............',
          '.....oooooooooooooooooooooooo.........',
          '..oooooooooooooooooooooooooooooo.....',
          'oooooooooooooooooooooooooooooooooooo']
def topedge(rows):
    rows = [list(r) for r in rows]
    for x in range(len(rows[0])):
        for y in range(len(rows)):
            if rows[y][x] == 'o': rows[y][x] = '2'; break
    return [''.join(r) for r in rows]
for shp, x, y in [(RIDGE, 132, 137), (RIDGE2[::1], 200, 139), ([r[::-1] for r in RIDGE2], 250, 139), (RIDGE2, 60, 139)]:
    g.block(x, y, topedge(shp), skip='.')

txt = g.text()
n2 = txt.count('2'); tot = W * H
print('code 2: %d px = %.2f%%' % (n2, 100 * n2 / tot))
replace_section('bg', txt, opts='e=d')
