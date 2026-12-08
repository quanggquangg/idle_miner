import json,re
import os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
pal=json.load(open(D+'src/pal.json'))
src=open(D+'src/sprites.txt').read()
src='\n'.join(l for l in src.split('\n') if not l.startswith(';') and l.strip()!='')
glyphs=open(D+'src/glyph_order.txt').read()
js=open(D+'src/game.js').read()
# goi-viec-lo: audio.js (Sfx) và payoff.js (FloatBatcher, RollingCounter) chép nguyên từ codex/, chèn trước mã game
libs=open(D+'src/audio.js').read()+'\n'+open(D+'src/payoff.js').read()
# goi-viec-nha-tho mục 3: schedule.js (Schedule, SCHEDULE_CONFIG) chép nguyên từ codex/, chèn trước mã game
libs+='\n'+open(D+'src/schedule.js').read()
js=js.replace('/*PALETTE*/',json.dumps(pal)).replace('/*SPRITES*/',src).replace('/*GLYPHS*/',glyphs)
html='''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mỏ pha lê — demo micro pixel</title>
<style>
html,body{margin:0;background:#0a0b14;color:#6670a0;font:12px/1.4 system-ui,sans-serif}
#wrap{display:flex;flex-direction:column;align-items:center;padding-top:8px}
canvas{display:block;image-rendering:pixelated}
#sheet{display:none;max-width:100%}
#ctrl{display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;margin:8px 0}
button{font:12px system-ui,sans-serif;color:#6670a0;background:#12142a;border:1px solid #434a78;padding:3px 10px;cursor:pointer}
button:hover{color:#dfe8ec}
</style>
</head>
<body>
<div id="wrap">
<canvas id="view" width="384" height="216"></canvas>
<canvas id="sheet" width="0" height="0"></canvas>
<div id="ctrl"><button id="bLight">Ánh sáng: mới</button><button id="bSheet">Xem bảng sprite</button><span>Bấm vào ô nâng cấp để mua</span></div>
</div>
<script>
'''+libs+'''
</script>
<script>
'''+js+'''
</script>
</body>
</html>
'''
open(D+'index.html','w').write(html)
print(len(html.encode()),'bytes')
