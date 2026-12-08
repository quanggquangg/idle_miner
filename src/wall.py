from paint import G, replace_section
# ---------- crystal slab 20x144: big flat facets, hard diagonal cuts
cuts=[(17,0.5),(46,-0.5),(68,0.34),(99,-0.5),(119,0.5)]
regs=[('d','c','b',6,13),('e','d','c',5,12),('c','b','a',7,14),('d','c','b',6,12),('e','d','b',5,13),('c','b','a',6,14)]
g=G(20,144)
for y in range(144):
    for x in range(20):
        if x==0: g.put(x,y,'o'); continue
        if x==19: g.put(x,y,'c'); continue      # mép phải sáng (goi-viec-vach.md): phiến mỏng còn 1-4 cột vẫn đọc là pha lê, không phải viền tối
        k=sum(1 for (y0,s) in cuts if y > round(y0+s*x))
        L,C,Rr,r1,r2=regs[k]
        ch = L if x<r1 else (C if x<r2 else Rr)
        if x==r1: ch='e' if L in 'de' else 'd'     # sharp ridge highlight
        if x==r2: ch='a' if Rr in 'ab' else 'b'     # ridge shadow edge
        g.put(x,y,ch)
    for (y0,s) in cuts:
        pass
for (y0,s) in cuts:
    for x in range(1,20):
        yy=round(y0+s*x)
        g.put(x,yy,'e')          # chipped bright ledge
        g.put(x,yy+1,'a')        # its shadow
g.put(0,143,'o'*20)
replace_section('slab', g.text(), opts='e=de')
# ---------- rock 48x144: hand-drawn angular rock masses placed by hand
def pad(rows):
    w=max(len(r) for r in rows); return [r.ljust(w,'.') for r in rows]
B={
'P':pad(['......oooooooooo',
         '....oo5555555554o',
         '..oo555555555544oo',
         '.o4455555555544443oo',
         'o444444555544444433oo',
         'o4444444444444443333o',
         'o44444444444443333333o',
         'o4444444444444333333o',
         'o3444444444433333332o',
         '.o33444444433333332o',
         '..oo3333333333332oo',
         '....oooooooooooooo']),
'Q':pad(['...oooooooo',
         '..o55555554oo',
         '.o5555555444oo',
         'o455555544443o',
         'o4445544444333o',
         'o44444444433333o',
         'o3444444433333o',
         '.o3344443333332o',
         '..oo333333332oo',
         '....oooooooooo']),
'S':pad(['..ooooo',
         '.o55554oo',
         'o4555444o',
         'o44444433o',
         'o3444333o',
         '.o33332o',
         '..ooooo']),
}
r=G(48,144)
for y in range(144): r.put(0,y,'3'*48)
place=[('P',-6,-4),('Q',16,-3),('S',33,2),('P',28,6),('S',-3,8),('Q',6,10),
       ('P',18,18),('S',40,20),('Q',-6,21),('S',4,30),('P',26,30),('Q',10,34),
       ('S',-2,40),('P',30,42),('Q',2,46),('S',20,48),('P',10,56),('S',38,56),
       ('Q',-6,60),('Q',30,64),('S',4,70),('P',14,70),('S',40,76),('Q',-4,80),
       ('P',22,82),('S',8,90),('Q',34,92),('P',-8,94),('S',22,96),('Q',12,104),
       ('P',28,104),('S',-2,108),('Q',36,116),('P',2,116),('S',22,120),('Q',-6,128),
       ('P',14,128),('S',38,130),('Q',28,134),('S',4,138)]
def ledge(rows):
    # crevice only on top/left edge: lower and right outline merges into the rock mass
    out=[]
    for j,row in enumerate(rows):
        row=list(row); n=len(rows)
        for i,ch in enumerate(row):
            if ch=='o':
                left_edge = all(c in '.o' for c in row[:i])
                if j>=n-3 or (not left_edge and j>1): row[i]='3' if j<n-1 else '.'
        out.append(''.join(row))
    return out
for k,x,y in place: r.block(x,y,ledge(B[k]),skip='.')
r.put(0,142,'1'*48)
r.put(0,143,'o'*48)
rock=r.text()
V={'v1':pad(['................bc',
             '..............bcd',
             '.............cde',
             '............cdc',
             '...........bde',
             '..........cdc',
             '.........cde',
             '........bdd',
             '.......cde',
             '......cdc',
             '.....bdec',
             '....cdc.cdc',
             '...cde....cdb',
             '..cdc.......cc',
             '..cd',
             '.bdc',
             '.cd',
             'bd']),
   'v2':pad(['cd',
             '.cdd',
             '..cde',
             '...cdc',
             '....bdd',
             '.....cde',
             '......cdc',
             '......cdc',
             '.....cde',
             '.....cd',
             '....bdc',
             '....cd']),
   'v3':pad(['cdc',
             '.cddc',
             '...cdec',
             '.....cddc',
             '.......cdc',
             '........cd',
             '.........c']),
}
rg=G(48,144); rg.g=[list(l) for l in rock.split('\n')]
for k,x,y in [('v1',4,2),('v3',30,26),('v2',22,40),('v1',26,66),('v3',2,72),('v2',8,96),('v1',22,108),('v3',32,128)]:
    rg.block(x,y,V[k],skip='.')
# rock: nguồn hiện tại là v2_wall.py (68x144); bản 48x144 dưới đây chỉ còn để tham khảo, không ghi vào sprites.txt
# replace_section('rock', rg.text(), opts='e=cde')
