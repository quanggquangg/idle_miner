"""v2: rock 68x144 as angular rock masses (Voronoi cells, 3 facets each in 2/3/4, seams in 1,
crystal veins c/d running along the seams). 68 wide (was 48) so that, drawn at x = 336 - shift with
shift up to 19 while the slab thins (goi-viec-vach.md 3.1), it still reaches the right screen edge.
The old crack layers are gone: the slab now thins pixel by pixel instead."""
import math, random
from paint import G, replace_section

W, H = 68, 144
rnd = random.Random(48144)
# ---- seeds: staggered rows so masses interlock like a quarried face
seeds = []
y = 4; row = 0
while y < H + 8:
    x = -4 + (7 if row % 2 else 0) + rnd.randint(-2, 2)
    while x < W + 10:
        seeds.append((x + rnd.uniform(-2.5, 2.5), y + rnd.uniform(-3, 3)))
        x += rnd.randint(11, 24)
    y += rnd.randint(9, 19); row += 1
AX = 0.8   # x distances count less -> masses wider than tall
def owner(x, y):
    best = None
    for i, (sx, sy) in enumerate(seeds):
        d = ((x - sx) * AX) ** 2 + (y - sy) ** 2
        if best is None or d < best[0]: best = (d, i)
    return best[1]
cid = [[owner(x, y) for x in range(W)] for y in range(H)]

# ---- merge masses smaller than 8x6 into their largest neighbour
def bbox(i):
    pts = [(x, y) for y in range(H) for x in range(W) if cid[y][x] == i]
    if not pts: return None
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    return min(xs), min(ys), max(xs), max(ys), pts
for _ in range(3):
    for i in range(len(seeds)):
        b = bbox(i)
        if not b: continue
        x0, y0, x1, y1, pts = b
        clipped = x0 == 0 or x1 == W - 1 or y0 == 0 or y1 == H - 1
        if (x1 - x0 + 1 >= 8 and y1 - y0 + 1 >= 6) or (clipped and len(pts) >= 30): continue
        cnt = {}
        for (x, y) in pts:
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                if 0 <= x + dx < W and 0 <= y + dy < H and cid[y + dy][x + dx] != i:
                    cnt[cid[y + dy][x + dx]] = cnt.get(cid[y + dy][x + dx], 0) + 1
        if cnt:
            j = max(cnt, key=cnt.get)
            for (x, y) in pts: cid[y][x] = j

# ---- seams: pixel whose right/bottom neighbour is another mass; then make them 4-connected
seam = [[False] * W for _ in range(H)]
for y in range(H):
    for x in range(W):
        if (x + 1 < W and cid[y][x + 1] != cid[y][x]) or (y + 1 < H and cid[y + 1][x] != cid[y][x]): seam[y][x] = True
for y in range(H - 1):
    for x in range(W):
        if not seam[y][x]: continue
        if x + 1 < W and seam[y + 1][x + 1] and not seam[y][x + 1] and not seam[y + 1][x]: seam[y][x + 1] = True
        if x - 1 >= 0 and seam[y + 1][x - 1] and not seam[y][x - 1] and not seam[y + 1][x]: seam[y + 1][x] = True

# ---- facets: three planes per mass, split by straight lines (light from upper left, angle jittered per mass)
grid = [['3'] * W for _ in range(H)]
for i in set(c for r in cid for c in r):
    pts = [(x, y) for y in range(H) for x in range(W) if cid[y][x] == i and not seam[y][x]]
    if not pts: continue
    cx = sum(p[0] for p in pts) / len(pts); cy = sum(p[1] for p in pts) / len(pts)
    a = math.radians(225 + rnd.uniform(-28, 28))     # towards upper left
    lx, ly = math.cos(a), math.sin(a)
    proj = sorted(((p[0] - cx) * lx + (p[1] - cy) * ly) for p in pts)
    hi = proj[int(len(proj) * rnd.uniform(0.62, 0.74))]   # top ~30% lit
    lo = proj[int(len(proj) * rnd.uniform(0.18, 0.28))]   # bottom ~23% shadow
    for (x, y) in pts:
        s = (x - cx) * lx + (y - cy) * ly
        grid[y][x] = '4' if s > hi else ('2' if s < lo else '3')
for y in range(H):
    for x in range(W):
        if seam[y][x]: grid[y][x] = '1'

# ---- veins: shortest seam paths between chosen points, c with short d runs
from collections import deque
def seam_path(a, b):
    def near(p):
        best = None
        for y in range(H):
            for x in range(W):
                if seam[y][x]:
                    d = (x - p[0]) ** 2 + (y - p[1]) ** 2
                    if best is None or d < best[0]: best = (d, (x, y))
        return best[1]
    a, b = near(a), near(b)
    prev = {a: None}; q = deque([a])
    while q:
        p = q.popleft()
        if p == b: break
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            n = (p[0] + dx, p[1] + dy)
            if 0 <= n[0] < W and 0 <= n[1] < H and seam[n[1]][n[0]] and n not in prev:
                prev[n] = p; q.append(n)
    out = []; p = b
    while p is not None: out.append(p); p = prev.get(p)
    return out[::-1]
VEINS = [((2, 4), (30, 40)), ((44, 30), (12, 70)), ((4, 78), (40, 118)), ((46, 96), (20, 140)),
         ((64, 6), (52, 52)), ((66, 66), (50, 126))]
for a, b in VEINS:
    path = seam_path(a, b)
    for k, (x, y) in enumerate(path):
        grid[y][x] = 'd' if (k % 7) in (2, 3) else 'c'

# ---- clean: lone pixels take the majority colour of their 4 neighbours (veins and seams kept)
def lone_pass():
    n = 0
    for y in range(H):
        for x in range(W):
            ch = grid[y][x]
            if ch in 'cd1': continue
            nb = [grid[y + dy][x + dx] for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)) if 0 <= x + dx < W and 0 <= y + dy < H]
            if ch not in nb:
                cand = [c for c in nb if c in '234']
                if cand: grid[y][x] = max(set(cand), key=cand.count); n += 1
    return n
while lone_pass(): pass
grid[H - 1] = ['o'] * W
rock = '\n'.join(''.join(r) for r in grid)
replace_section('rock', rock, opts='e=cd')
iso = sum(1 for y in range(H) for x in range(W) if not any(
    0 <= x + dx < W and 0 <= y + dy < H and grid[y + dy][x + dx] == grid[y][x] for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))))
print('rock lone %.2f%%' % (100 * iso / (W * H)))
