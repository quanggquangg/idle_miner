import re
def R(spec):
    """RLE: 'q3,r2,p' -> 'qqqrrp'; '34' -> '3333' (count optional, default 1)"""
    out=''
    for t in spec.split(','):
        t=t.strip()
        if t: out+=t[0]*(int(t[1:]) if len(t)>1 else 1)
    return out
class G:
    def __init__(s,w,h): s.w,s.h=w,h; s.g=[['.']*w for _ in range(h)]
    def put(s,x,y,txt,skip='_'):
        for i,ch in enumerate(txt):
            if ch==skip: continue
            if 0<=x+i<s.w and 0<=y<s.h: s.g[y][x+i]=ch
    def block(s,x,y,rows,skip='_'):
        for j,r in enumerate(rows): s.put(x,y+j,r,skip)
    def text(s): return '\n'.join(''.join(r) for r in s.g)
def replace_section(name, body, path='/home/claude/crystal-mine/src/sprites.txt', opts=''):
    txt=open(path).read()
    head='@'+name+((' '+opts) if opts else '')
    lines=txt.split('\n'); out=[]; skipping=False
    for ln in lines:
        if ln.startswith('@'):
            skipping = ln.split()[0]=='@'+name
            if skipping: continue
        if skipping and not ln.startswith('@'): continue
        out.append(ln)
    txt='\n'.join(out).rstrip('\n')+'\n'+head+'\n'+body.rstrip('\n')+'\n'
    open(path,'w').write(txt)
