from paint import G,R,replace_section
g=G(54,48)
# ---- dome rows 2..10 (light upper-left)
# goi-viec-vat-ly: bỏ đế súng; nóc tròn kín (vai bo xuống ở hai đầu) với một van nhỏ ở đỉnh
g.put(27,0,'oooo')
g.put(27,1,'otso')
g.put(23,2,'ooo'+R('q,r,o,s,o,q,p')+'ooo')
g.put(20,3,'o'+R('p,q,r3,q2,p5,n3,m')+'o')
g.put(18,4,'o'+R('p,q,r2,q3,p7,n4,m2')+'o')
g.put(16,5,'o'+R('p2,q5,p9,n5,m3')+'o')
g.put(15,6,'o'+R('p,q4,p12,n6,m3')+'o')
g.put(14,7,'o'+R('p,q3,p14,n7,m3')+'o')
g.put(13,8,'o'+R('p2,q2,p15,n8,m3')+'o')
g.put(12,9,'o'+R('p2,q2,p16,n9,m3')+'o')
body=R('p,q2,r,q2,p15,n8,m3')
g.put(12,10,'o'+body+'o')
# band rows 11-12
g.put(12,11,'o'+R('q3,r,q17,p5,n4,m2')+'o')
g.put(12,12,'o'+'nn'+R('q,n4')*6+'o')
for y in range(13,41): g.put(12,y,'o'+body+'o')
# plate seam (vertical) rows 13..23 at col 24 with lit edge
for y in range(13,24): g.put(24,y,'nq')
# seam row 24 + rivets row 23
for x in (20,29,34,39): g.put(x,22,'r'); g.put(x,23,'r')
g.put(13,24,R('n29,m3'))
# gauge
# steam pipe down the shaded right side into the hopper, with a valve wheel
for y in range(13,23): g.put(39,y,'otso')
g.put(39,12,'otso'); g.put(38,11,'ottsoo'[:6])
g.block(37,16,['_ooo__','oHwto_','otsso_','_ooo__'][:0])
g.block(38,16,['oooooo','owwtto','osss33','oooooo'])
# fire door cols 21..36 rows 25..40
door=['____oooooooo____',
      '__ooqqrrqqnnoo__',
      '_oqqmmmmmmmnnno_',
      'oqppmmmmmmmmnnno']+['oqpmmmmmmmmmmnno']*9+[
      'oqpttssttssttnno',
      'oqnnnnnnnnnnnnmo',
      'onnnnnnnnnnnnnmo']
g.block(21,25,door)
# chimney cols 3..8 rows 0..27
g.put(2,0,R('o8'))
g.put(2,1,'ottwwsso')
g.put(2,2,'oo'+R('s2,32')+'oo')
for y in range(3,28): g.put(3,y,'otts3o')
for y0 in (8,20):
    g.put(3,y0,'oqqnno'); g.put(3,y0+1,'onnnno')
# pipe chimney -> body rows 17..21
g.put(9,17,'ooo'); g.put(8,18,'tttt'); g.put(8,19,'ssss'); g.put(8,20,'3333'); g.put(9,21,'ooo')

# gear housing cols 0..14 rows 28..40
# v2: wider gearbox (cols 0..19) so both meshing gears sit inside one housing
g.put(0,28,R('o20'))
g.put(0,29,'o'+R('418')+'o')
for y in range(30,41): g.put(0,y,'o4'+R('317')+'o')
for y in range(30,41): g.put(19,y,'o')

# hopper cols 45..53 rows 23..34
hop=['ooooooooo','otttttwwo','otsssssso','ots33333o','ots3ooooo']+['ots3ommmm']*4+['ots3ooooo','otsssss3o','ooooooooo']
g.block(45,23,hop)
for y in range(35,41): g.put(49,y,'oso')
# plinth rows 41..47 cols 0..51
g.put(0,41,R('o52'))
g.put(0,42,'o'+R('550')+'o'); g.put(13,42,R('432'))
for y in range(43,47): g.put(0,y,'o'+R('450')+'o')
for x in (11,24,37):
    for y in range(43,47): g.put(x,y,'3')
g.put(0,47,R('o52'))
replace_section('furnace', g.text(), opts='e=HI')
print(g.text())
