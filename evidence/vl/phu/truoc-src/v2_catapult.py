"""v2 catapult 22x16, throws to the LEFT (towards the pile). Frames: 0 load, 1 tension, 2 release, 3 empty.
Arm drawn by hand per frame (2px thick: h top, g underside); one dark outline added around the whole shape."""
from paint import replace_section

W, H = 22, 16
def new(): return [['.'] * W for _ in range(H)]
def put(c, x, y, ch):
    if 0 <= x < W and 0 <= y < H: c[y][x] = ch
def puts(c, x, y, s):
    for i, ch in enumerate(s):
        if ch != '_': put(c, x + i, y, ch)
def outline(c):
    o = [r[:] for r in c]
    for y in range(H):
        for x in range(W):
            if c[y][x] != '.': continue
            if any(0 <= x + dx < W and 0 <= y + dy < H and c[y + dy][x + dx] not in '.o' for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                o[y][x] = 'o'
    return o

def base(c):
    # front A-frame (the arm stops against its padded crossbar)
    for y, (a, b) in zip(range(4, 12), [(8, 9), (8, 9), (7, 8), (7, 8), (6, 7), (6, 7), (5, 6), (5, 6)]):
        put(c, a, y, 'h'); put(c, b, y, 'g')
    for y, (a, b) in zip(range(4, 12), [(10, 11), (10, 11), (11, 12), (11, 12), (12, 13), (12, 13), (13, 14), (13, 14)]):
        put(c, a, y, 'h'); put(c, b, y, 'g')
    puts(c, 7, 3, 'yyyy')          # padded crossbar (red cushion)
    puts(c, 7, 4, 'xxxx')
    # sled beam
    puts(c, 1, 11, 'h' * 20)
    puts(c, 1, 12, 'g' * 20)
    # wheels (steel hub) in front of the beam
    for x0 in (2, 15):
        puts(c, x0, 12, '_tt_'); puts(c, x0, 13, 'tsst'); puts(c, x0, 14, '_ss_')
        put(c, x0 + 1, 13, 'w')
    # pivot axle (drawn after the arm)
def axle(c):
    puts(c, 14, 9, 'tw'); puts(c, 14, 10, 'st')

def arm(c, pts):
    """pts: the arm's top-edge pixels, from the pivot outwards; the underside (g) is drawn one row below"""
    for (x, y) in pts: put(c, x, y + 1, 'g')
    for (x, y) in pts: put(c, x, y, 'h')

def bucket(c, x, y, load, tilt=0):
    """cup 4 wide x 3 tall, top-left at (x, y); load: crystal rows or None"""
    puts(c, x, y + 1, 's__s'); puts(c, x, y + 2, 'stts')
    if load: puts(c, x + 1, y, load[0]); puts(c, x + 1, y + 1, load[1])

CRY = ('dc', 'ce')
frames = []
# 0 load: arm cocked back towards the rear, bucket holds crystal
c = new(); base(c)
arm(c, [(15, 9), (16, 8), (17, 8), (18, 7), (19, 7)])
bucket(c, 17, 4, CRY); axle(c); frames.append(outline(c))
# 1 tension: arm winched lower, rope to the rear post is taut
c = new(); base(c)
arm(c, [(15, 9), (16, 9), (17, 9), (18, 8), (19, 8)])
bucket(c, 17, 5, CRY)
for (x, y) in [(20, 9), (20, 10)]: put(c, x, y, 'h')
axle(c); frames.append(outline(c))
# 2 release: arm swung up and forward against the crossbar, bucket empty at the top left
c = new(); base(c)
arm(c, [(13, 8), (12, 7), (12, 6), (11, 5), (10, 4), (10, 3), (9, 2)])
puts(c, 6, 1, 'stts'); puts(c, 6, 0, 's__s')
puts(c, 7, 0, 'w'); axle(c); frames.append(outline(c))
# 3 empty: back to the rest angle, empty bucket
c = new(); base(c)
arm(c, [(15, 9), (16, 8), (17, 8), (18, 7), (19, 7)])
bucket(c, 17, 4, None); axle(c); frames.append(outline(c))

txt = '\n#frame\n'.join('\n'.join(''.join(r) for r in f) for f in frames)
replace_section('catapult', txt, opts='e=de')
for row in zip(*['\n'.join(''.join(r) for r in f).split('\n') for f in frames]): print('   '.join(row))
