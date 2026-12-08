"""v2: scaffold (28x80) and lantern (9x26), placed by hand. Writes into sprites.txt."""
from paint import G, replace_section

# ---------------- scaffold 28x80, global x 288-315, y 64-143 (local y = global - 64)
W, H = 28, 80
g = G(W, H)
DECKS = [8, 32, 56]            # plank top rows (global 72, 96, 120)
LP, RP = 8, 24                  # left post wood cols 8-9, right post cols 24-25
# 1) bracing: one 2px dark diagonal per bay, alternating direction (recedes behind posts)
bays = [(0 + 2, 8), (10, 32), (34, 56), (58, 79)]
for k, (y0, y1) in enumerate(bays[1:]):
    xa, xb = LP + 2, RP - 1
    for y in range(y0 + 1, y1):
        t = (y - y0) / (y1 - y0)
        x = round(xa + (xb - xa) * (t if k % 2 == 0 else 1 - t))
        g.put(x - 1, y, 'og')
        g.put(x + 1, y, 'g')
# 2) posts: wood 2px (h lit, g shade) with 1px dark outline both sides, full height
for x0 in (LP, RP):
    for y in range(0, H):
        g.put(x0 - 1, y, 'ohgo')
    g.put(x0 - 1, 0, 'oooo')
# hand rail on the top deck (behind the miners' torsos)
g.put(LP + 2, 2, 'h' * (RP - LP - 2))
g.put(LP + 2, 3, 'o' * (RP - LP - 2))
# 3) planks: top row h (feet stand on it), second row g, dark underside line; board joints
for d in DECKS:
    g.put(7, d, 'o' + 'h' * 19 + 'o')
    g.put(7, d + 1, 'o' + 'g' * 19 + 'o')
    g.put(7, d + 2, 'o' * 21)
    for jx in (15, 21):              # board joint: short dark notch through the plank
        g.put(jx, d + 1, 'o')
# 4) ladder x 289-294 (local 1-6): rails at 1 and 6, rungs every 4 rows, from ground to above top deck
for y in range(4, H):
    g.put(0, y, 'o'); g.put(1, y, 'h'); g.put(6, y, 'g'); g.put(7, y, 'o')
g.put(0, 3, 'oo....oo')
for y in range(6, H, 4):
    g.put(2, y, 'hhhh')
scaffold = g.text()
replace_section('scaffold', scaffold)

# ---------------- lantern 9x26: post (cols 1-2 wood), arm, lamp 5x6 at cols 4-8 rows 3-8
L = G(9, 26)
for y in range(0, 26):
    L.put(0, y, 'ohgo')
L.put(0, 0, 'oooooooo')
L.put(3, 1, 'hhhhh'); L.put(0, 1, 'ohgh')       # arm (wood) joins the post
L.put(0, 2, 'ohgooooo')
L.put(6, 2, 'o')                                 # hook
L.block(4, 3, ['.ooo.',
               'ottto',
               'oHIHo',
               'oIIHo',
               'oHHHo',
               '.oso.'])
L.put(0, 25, 'oooo')
lantern = L.text()
replace_section('lantern', lantern, opts='e=HI')
print(scaffold); print(); print(lantern)
