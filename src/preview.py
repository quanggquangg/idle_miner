#!/usr/bin/env python3
"""Render sprites from sprites.txt to a preview sheet. usage: preview.py out.png [scale] [name-prefix...]"""
import json, sys, re
from PIL import Image
D='/home/claude/crystal-mine/src/'
pal={k:tuple(int(v[i:i+2],16) for i in (1,3,5)) for k,v in json.load(open(D+'pal.json')).items()}
def load():
    sprites={}; order=[]; cur=None; fr=None
    for line in open(D+'sprites.txt',encoding='utf-8').read().splitlines():
        if line.startswith('@'):
            parts=line[1:].split(); name=parts[0]; opts=dict(p.split('=') for p in parts[1:])
            cur={'opts':opts,'frames':[[]]}; sprites[name]=cur; order.append(name); continue
        if line.startswith('#frame'): cur['frames'].append([]); continue
        if line.startswith(';') or cur is None: continue
        if line.strip()=='' : continue
        cur['frames'][-1].append(line.rstrip())
    for n,s in sprites.items():
        for i,f in enumerate(s['frames']):
            w=len(f[0])
            for j,r in enumerate(f):
                if len(r)!=w: print(f'WIDTH ERR {n} frame{i} row{j}: {len(r)} vs {w}: {r!r}')
                for ch in r:
                    if ch!='.' and ch not in pal: print(f'BAD CODE {n} f{i} r{j}: {ch!r}')
    return sprites, order
def img(frame):
    h=len(frame); w=max(len(r) for r in frame)
    im=Image.new('RGBA',(w,h),(0,0,0,0)); px=im.load()
    for y,r in enumerate(frame):
        for x,ch in enumerate(r):
            if ch!='.' and ch in pal: px[x,y]=pal[ch]+(255,)
    return im
if __name__=='__main__':
    out=sys.argv[1]; sc=int(sys.argv[2]) if len(sys.argv)>2 else 8; pre=sys.argv[3:]
    sp,order=load()
    names=[n for n in order if not pre or any(n.startswith(p) for p in pre)]
    rows=[]
    for n in names:
        ims=[img(f) for f in sp[n]['frames']]
        rows.append(ims)
    W=max(sum((i.width*sc+sc*2) for i in r)+sc*2 for r in rows)*2
    H=sum(max(i.height for i in r)*sc+sc*3 for r in rows)
    bg=tuple(int(x) for x in __import__("os").environ.get("BG","10,11,20").split(","))
    sheet=Image.new('RGB',(W,H),(40,44,60)); y=0
    for r in rows:
        x=sc; hh=max(i.height for i in r)
        for i in r:
            big=i.resize((i.width*sc,i.height*sc),Image.NEAREST)
            box=Image.new('RGB',big.size,bg); box.paste(big,(0,0),big); sheet.paste(box,(x,y+sc))
            x+=i.width*sc+sc*2
        # 1x copies
        x+=sc*4
        for i in r:
            box=Image.new('RGB',(i.width*2,i.height*2),bg); b2=i.resize((i.width*2,i.height*2),Image.NEAREST); box.paste(b2,(0,0),b2); sheet.paste(box,(x,y+sc)); x+=i.width*2+4
        for i in r:
            box=Image.new('RGB',i.size,bg); box.paste(i,(0,0),i); sheet.paste(box,(x,y+sc)); x+=i.width+3
        y+=hh*sc+sc*3
    sheet.save(out); print('saved',out,sheet.size)
