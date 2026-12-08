from paint import replace_section
def gear(mask, rim, hub, light_fn, period, frames, direction):
    H=len(mask); W=len(mask[0]); out=[]
    for f in range(frames):
        g=[list(r) for r in mask]
        for y in range(H):
            for x in range(W):
                if g[y][x]=='#': g[y][x]= 't' if light_fn(x,y) else ('s' if (x+y)<=W+H-6 else '3')
        for i,(x,y) in enumerate(rim):
            k=(i - direction*f) % period
            on = k < period//2
            if on: g[y][x] = 't' if light_fn(x,y) else 's'
            else: g[y][x] = 'o'
        for (x,y),c in hub.items(): g[y][x]=c
        out.append('\n'.join(''.join(r) for r in g))
    return '\n#frame\n'.join(out)
m9=['...###...','.#######.','.#######.','#########','#########','#########','.#######.','.#######.','...###...']
rim9=[(3,0),(4,0),(5,0),(6,1),(7,1),(7,2),(8,3),(8,4),(8,5),(7,6),(7,7),(6,7),(5,8),(4,8),(3,8),(2,7),(1,7),(1,6),(0,5),(0,4),(0,3),(1,2),(1,1),(2,1)]
hub9={(3,3):'o',(4,3):'3',(5,3):'o',(3,4):'3',(4,4):'w',(5,4):'3',(3,5):'o',(4,5):'3',(5,5):'o'}
lf9=lambda x,y: (x+y)<=8
m7=['..###..','.#####.','#######','#######','#######','.#####.','..###..']
rim7=[(2,0),(3,0),(4,0),(5,1),(6,2),(6,3),(6,4),(5,5),(4,6),(3,6),(2,6),(1,5),(0,4),(0,3),(0,2),(1,1)]
hub7={(3,3):'w',(2,3):'3',(4,3):'3',(3,2):'3',(3,4):'3'}
lf7=lambda x,y: (x+y)<=6
replace_section('gear9', gear(m9,rim9,hub9,lf9,4,4,1))
replace_section('gear7', gear(m7,rim7,hub7,lf7,4,4,-1))
