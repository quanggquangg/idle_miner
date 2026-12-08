# Gói việc A: Dòng đá vật lý từ vách tới đống (1 điểm ảnh = 1 viên đá), bỏ súng ở lò

Loại: Logic (kèm phần Hình-Cảm giác, tiêu chí ở mục 9)

## 1. Mục đích và nguồn

Chủ studio xem bản "vách vơi từng điểm ảnh" và yêu cầu:
1. "Vách vỡ theo đúng từng pixel bằng số đá rớt ra": mỗi điểm ảnh rời khỏi vách là đúng một viên đá rơi ra.
2. "Làm nó vật lý hơn": phần trên của phiến không ai đục mà vẫn vơi đi. Chỉ chỗ bị đục mới mất; phần phía trên mất chỗ tựa thì phải thấy nó rơi xuống.
3. "Bỏ súng ở lò, lò chỉ đóng vai trò cộng tiền."
4. Máy bắn đá vô lý: "tự dưng đá nhảy lên rồi tự bắn vào chồng"; và "đá đỏ lúc bắn vào chồng thì bị mất, hoà vào chồng xanh".
5. "Phần chồng tôi muốn đúng là số pixel đá: có bao nhiêu viên đá thì chồng có đúng bằng đấy", vì hiện ít đá mà chồng vẫn cao.

Quyết định: cả game dùng một đơn vị, 1 viên đá = 1 điểm ảnh = 1 pha lê, với số lượng nhỏ và thật. Gói A làm chặng từ vách tới đống giữa hang. Chặng từ đống tới lò (khay, băng chuyền, lò) thuộc gói B sau; ở gói A thợ khuân vẫn dùng hình khay và băng chuyền hiện có, chỉ đổi cách lấy đá từ đống. Đây là thay đổi luật có chủ đích: baseline mô phỏng cũ không còn áp dụng.

Thư mục dự án `D` = `/home/claude/crystal-mine`. Đọc trước khi sửa:
- `D/src/game.js`: `CONFIG` (start, wall, erode, ore, turret, catapult, carrier, pile, wallBreak, upgrades, eff, lights, light2, ambience), hàm gây sát thương lên tường và `spawnOre`, các hàm `erode*` và `redrawSlab`, `breakWall`, cập nhật `sim.ores`, máy bắn đá (`sim.catT`, `sim.proj`, `projPos`), thợ khuân (`carrierPose`, đoạn lấy hàng ở trạng thái `load`), vẽ đống và ruby (`pileShape`, `mound`, `rubyX`, `rubyY`), súng (`sim.turretT`, `sim.bullets`, sprite `turret`), `collectLights`, UI cây nâng cấp, `window.__demo`.
- `D/src/sprites.txt`, `D/src/nv_chars.py` (nguồn vẽ nhân vật; thân thợ đào v1 trong canvas 14×14), `D/src/build.py`, `D/evidence/check.py` (39 tiêu chí).
- `D/goi-viec-vach.md` (đợt vách trước) và `D/goi-viec-nhan-vat-2.md` mục 2.2: còn hiệu lực trừ chỗ file này ghi đè.
- Skill (thư mục `B` = `/root/.claude/skills/synced/5b367f43-4674-4c7a-ac19-74316ca9b323_615aad26-cd8c-45c7-838a-f1790338156a`): `B/pixel-art-sprites/SKILL.md`, `B/pixel-art-sprites/references/animation.md`, `B/game-feel/SKILL.md`.

Cách làm việc: sửa trong `D/src/`, dựng bằng `python3 D/src/build.py`; `D/index.html` dưới 240 KB (sửa ngưỡng ở tiêu chí 2). Mọi con số nằm trong `CONFIG`. Hai dòng RNG: RNG mô phỏng `R` chỉ dùng cho thứ ảnh hưởng tới số đá và vị trí đá; mọi lần rút ngẫu nhiên thuần hình ảnh (tia lửa, mảnh văng, splash, nhấp nháy lửa lò ở chế độ cũ, hạt môi trường) dùng `PR`. Hiện tia lửa, mảnh văng, splash và nhấp nháy lửa đang gọi `R` (bản soát của Codex ở `D/codex-REVIEW.md`): chuyển hết sang `PR`. Bỏ dòng RNG 131 của đợt trước. Sửa `__demo.step(ms)` để giữ phần dư thời gian giữa các lần gọi (100 lần `step(10)` phải chạy đúng 60 bước).

## 2. Đơn vị và con số

- `N` = số ô của phiến lúc đầy (hiện 2.880). 1 ô = 1 viên đá = 1 pha lê.
- Máu tường: `máuMỗiÔ = 1,35^(độ sâu − 1)`; `máuTốiĐa = N × máuMỗiÔ` (thay `wall.hpBase`). Nhát cuốc vẫn gây `miner.dmg` = 2 máu (+1 mỗi cấp ô A), tức 2 ô mỗi nhát ở độ sâu 1.
- Giữ nguyên: `start.crystals` 60, `start.pile` 120, `carrier.cap` 5, `eff.capAdd` 2, giá các ô A, B, C, D, E, F, I, tốc độ thợ, chu kỳ đào, ngưỡng chọn sprite khay và băng chuyền (`n > 3`).
- Ô G đổi nghĩa (xem mục 7): mỗi cấp `loader.scoop` +4 và `catapult.spoonCap` +15.
- Bỏ: `ore.hpPerOre`, `ore.rubyChance`, `wallBreak.bonusOre` (đá chỉ sinh ra từ ô của vách), `pile.full`, `pile.slots`.
- Mới: `wall.rubyCells = 2`; `heap = { x0: 294, cols: 22, maxH: 14, cap: 280, resume: 260 }`; `loader = { x: 286, scoop: 8, cycleMs: 500 }`; `catapult.spoonCap = 30` (thay `take`), `catapult.x = 264`, `catapult = { …, drawMs: 300, fireMs: 300, resetMs: 400 }` (thay `period`, `firedMs`); `pile = { x0: 140, cols: 100, maxH: 60, cap: 2000, dropX: 190, dropSpread: 4 }`.
- Nhịp dự kiến: lớp đầu 2.880 viên với 3 thợ mất khoảng 5 phút.

## 3. Khối vách có trọng lực (thay các quy tắc gỡ của đợt trước)

Khối là lưới 20×144 (cột c = 0..19 từ trái, hàng y = 0..143 từ trên); mỗi ô giữ mã màu của nó và mang theo khi rơi.

1. Khi khối đầy lại, chọn `wall.rubyCells` ô ngẫu nhiên (RNG `R`) làm ô ruby: vẽ mã `T`, tự phát sáng.
2. Số ô phải gỡ: `mụcTiêu = min(N, floor((máuTốiĐa − máu) / máuMỗiÔ))`.
3. Mỗi nhát cuốc ở độ cao `hy` (chân thợ − 6) chỉ trừ máu tương ứng với số ô bãi còn nhận được: số ô tối đa của nhát = `heap.cap` − (hạt của bãi + viên đang rơi), không âm; phần sát thương vượt quá bị bỏ. Sau đó gỡ ô cho tới khi số ô đã gỡ bằng `mụcTiêu`. Với mỗi ô cần gỡ:
   - "Điểm bổ" `P = (cf, hy)`: `cf` là cột nhỏ nhất (trong mọi cột 0..19) có ô còn ở hàng `hy`. Cả hàng `hy` hết ô thì lấy hàng gần `hy` nhất trong khoảng ±3 hàng còn ô.
   - Ứng viên: ô còn cách `P` không quá 4 (khoảng cách Euclid). Gỡ ô gần `P` nhất; hoà thì chọn bằng `R`.
   - Không có ứng viên: gỡ ô còn gần điểm (cMin, hy) nhất và tăng bộ đếm `fallback` (bộ đếm đặt lại về 0 mỗi lần khối đầy lại).
4. Trọng lực: mỗi bước mô phỏng, duyệt từng cột từ dưới lên; ô còn mà ô ngay dưới trống (và y < 143) thì rơi xuống 1 hàng.
5. `cMin` = cột nhỏ nhất còn ô; `shift = cMin`; phiến và đá vách vẽ lệch trái `shift` như hiện có (bỏ cách tính `shift` theo hàng của thợ).
6. Ô đầu tiên (cột nhỏ nhất) của mỗi hàng vẽ mã `e` tự phát sáng, trừ ô ruby.
7. Khi số ô đã gỡ bằng `N`, máu bằng 0 và chuỗi vỡ vách chạy như hiện có (không còn mưa thưởng); khối đầy lại ngay khi máu được đặt lại.
8. Bỏ: bụi `erode.dust*`, mép vừa cắt 120 ms, cú đánh lớn, mảng rời, `sim.ores` và giới hạn vẽ 14 mảnh, `spawnOre`, `sim.dmgAcc`, `erode.window`, `colWeight`, `jitter`.
9. Canvas phiến (màu, bản sáng, lớp tự phát sáng) vẽ lại ở mọi khung có ô thay đổi; ảnh pháp tuyến của phiến vẽ lại cách nhau ít nhất 100 ms theo `sim.t`.

## 4. Viên đá rơi và bãi đá chân vách

- Mỗi ô bị gỡ sinh đúng một viên đá tại vị trí màn hình của ô, mang màu của ô; viên ruby mang mã `T`. Vận tốc đầu (RNG `R`): ngang −5 đến −25 điểm/giây, dọc −10 đến −30; trọng lực 300 điểm/giây². Vẽ 1 điểm ảnh mỗi viên, vẽ mọi viên.
- Bãi là lưới hạt 22 cột tại x = 294..315, đáy y = 143, cao tối đa 14 (thợ đào tầng đất đứng giữa bãi, vẽ đè lên bãi). Viên đá đang rơi chạm mặt bãi (hoặc mặt đất) tại cột x của nó (kẹp vào 294..315) thì thành một hạt của bãi.
- Luật hạt (dùng chung cho bãi và đống): mỗi bước mô phỏng, duyệt từ dưới lên; hạt có ô dưới trống thì rơi 1 ô; nếu không, hạt có ô chéo dưới-trái hoặc chéo dưới-phải trống (và ô bên cạnh cùng phía cũng trống) thì trượt sang đó, hai phía đều được thì chọn bằng `R`; hạt không ra khỏi lưới.
- Cột của bãi đã cao 14 thì hạt mới vào cột thấp hơn gần nhất. Bãi không bao giờ hết chỗ vì luật tắc ngay dưới dừng thợ đào trước đó.
- Tắc chân vách: khi số hạt của bãi cộng số viên đang rơi đạt `heap.cap` (280), mọi thợ đào ngừng bổ và đứng `miner_ready`; khi số đó xuống dưới `heap.resume` (260) thì bổ tiếp. Đồng hồ chu kỳ của thợ dừng trong lúc chờ.
- Bãi vẽ từng hạt theo luật tô ở mục 6.3, vẽ sau giàn giáo và trước thợ đào.

## 5. Thợ xúc và máy bắn đá

- Dời máy bắn đá sang x 264–285 (đáy y = 143). Cột đèn B giữ nguyên.
- Thợ xúc: 1 nhân vật mới, mép trái thân tại x = `loader.x` (286), chân y = 143, đứng giữa thìa (bên trái) và bãi (bên phải). Thân lấy đúng thân chuẩn thợ đào v1 (canvas 14×14), áo mã `p`, `q`, không đèn mũ; cầm xẻng (cán mã `h`, lưỡi mã `t`, `w`). Thêm vào `D/src/nv_chars.py`:
  - `loader_idle`: 2 khung, đổi theo đồng hồ chung 320 ms như `miner_ready`.
  - `loader_scoop`: 4 khung: cúi xúc về phía bãi 150 ms, nâng 100 ms, hất về phía thìa 100 ms, thu về 150 ms. Khối mũ giữ nguyên, dời tối đa 2 điểm. Khung cúi xúc mặt quay phải, khung hất mặt quay trái.
- Máy bắn đá chạy theo máy trạng thái (thay bộ đếm `sim.catT` cố định): `load` (vẽ khung "nạp") → `draw` (khung "kéo căng", `drawMs` 300) → `fire` (khung "bật", `fireMs` 300; bọc đá rời thìa ngay lúc vào trạng thái này) → `reset` (khung "rỗng", `resetMs` 400) → `load`.
- Luật xúc: ở trạng thái `load`, khi bãi có ít nhất 1 hạt, thìa chưa đầy và đống chưa đầy, thợ xúc chạy vòng `loader_scoop`. Đúng lúc bắt đầu khung "hất", lấy tối đa `loader.scoop` (8) hạt của bãi gần thợ xúc nhất, nhưng không quá chỗ còn trống của thìa (lấy hạt ruby trước nếu nó nằm trong 12 hạt gần nhất), và cho chúng bay cung 250 ms từ lưỡi xẻng tới thìa, mỗi viên 1 điểm ảnh. Hết 250 ms chúng vào thìa. Công suất khi không tắc: 30 viên mỗi 3 giây.
- Vẽ lại 4 khung `catapult` với thìa rỗng (bỏ pha lê vẽ sẵn trong sprite). Thìa chứa tối đa `catapult.spoonCap` viên, vẽ đúng từng viên bằng code: xếp từ dưới lên theo các hàng 6, 6, 6, 5, 4, 3 viên (đủ 30), căn giữa trên thìa; thìa lớn hơn 30 nhờ nâng cấp thì thêm các hàng 6 viên ở dưới. Tô theo luật mục 6.3. Toạ độ thìa ở khung "nạp" và khung "bật" tự đo từ sprite, ghi vào `CONFIG.catapult.spoon`.
- Luật bắn: máy rời `load` sang `draw` khi số hạt của đống cộng số viên trong thìa và trong các bọc đang bay không vượt `pile.cap`, và (thìa đầy, hoặc thìa có ít nhất 1 viên và bãi đã hết hạt được 600 ms). Thợ xúc đứng `loader_idle` khi không được xúc.
- Bọc đá bay: đúng số viên trong thìa, mỗi viên 1 điểm ảnh, giữ đội hình cụm, bay cung 900 ms từ vị trí thìa ở khung "bật" tới điểm rơi x = `pile.dropX` ± `pile.dropSpread` (mỗi viên lệch ngẫu nhiên bằng `R`). Tới nơi, mỗi viên thành một hạt của đống, thả từ hàng trên cùng còn trống của cột đó; cột đã cao `pile.maxH` thì vào cột gần nhất còn chỗ. Mỗi viên đá tại mỗi thời điểm thuộc đúng một chặng.
- "Đống đầy" = đống có từ `pile.cap` (2.000) viên.

## 6. Đống giữa hang là hạt thật

### 6.1 Lưới
Đống là lưới hạt 100 cột tại x = 140..239, đáy y = 143, cao tối đa 60, theo luật hạt ở mục 4. Lúc bắt đầu game thả 120 hạt tại `pile.dropX` rồi chạy luật hạt tới khi yên trước khung đầu tiên. `state.pile.amount` và `state.pile.rubies` là số hạt thường và hạt ruby đang ở trong lưới, đếm trực tiếp. Bỏ hình đống cũ (`mound`, `pileShape`, các vị trí mảnh tính sẵn).

### 6.2 Ruby nổi và lăn
Hạt ruby mỗi 10 bước mô phỏng đổi chỗ với hạt thường ngay trên nó (nếu có), nên luôn nổi lên mặt đống. Khi trượt chéo, hạt ruby ưu tiên phía trái.

### 6.3 Tô màu hạt (dùng cho đống và bãi)
Không dùng màu riêng của từng viên. Hạt không có hạt nào ở trên: mã `d`; hạt ngay dưới nó: mã `c`; các hạt sâu hơn: mã `b`. Trong các hạt mặt, hạt có `(x × 7 + y × 13) mod 9 == 0` tô mã `e`. Hạt ruby luôn mã `T`. Hạt mặt và hạt ruby thuộc lớp tự phát sáng; còn lại thuộc lớp chịu ánh sáng. Ảnh pháp tuyến của đống sinh lại cách nhau ít nhất 100 ms.

### 6.4 Thợ khuân lấy đá
Thợ khuân đi tới điểm lấy hàng = (cột có hạt nhỏ nhất của đống − 2, y = 143); đống rỗng thì điểm lấy hàng là x = 186. Hết `loadMs`, thợ lấy tối đa sức khuân các hạt gần điểm lấy hàng nhất; nếu có hạt ruby nằm trong 20 hạt gần nhất thì chỉ lấy 1 hạt ruby đó. Các hạt bị lấy biến khỏi lưới ngay lúc đó. Đích đi của thợ ở trạng thái đi tới đống phải cập nhật theo điểm lấy hàng mới (sửa trong hàm cập nhật thợ khuân, không chỉ đoạn lấy hàng). Khay và băng chuyền vẫn mang `{n, ruby}` như hiện có. Vào lò: viên thường cộng `floor(n × giá trị pha lê)` (giá trị do ô I nâng, như hiện có), ruby cộng `state.rubies`; `flow().delivered` đếm số viên, không đếm tiền.

### 6.5 Ánh sáng
Nguồn `pile` đặt tại (tâm khối lượng x của các hạt, mặt đống tại đó − 2), bán kính `28 + 20 × min(1, số hạt / 2000)`; đống rỗng thì không có nguồn. Nguồn `ruby` đặt tại từng hạt ruby của đống (tối đa 6 nguồn).

## 7. Bỏ súng ở lò

- Xoá: sprite `turret`, `muzzle`, đạn và vệt đạn, `CONFIG.turret`, `sim.turretT`, `sim.bullets`, `sim.recoil`, nguồn sáng `bullet` và `muzzle`, chớp va chạm của đạn, hai ô nâng cấp G và H cùng `ic_G`, `ic_H`, `eff.fireMul`, `eff.bulletDmg`.
- Vẽ lại nóc lò trong sprite `furnace` nếu còn đế súng: nóc tròn kín với một van nhỏ.
- Ô G giữ chỗ cũ (tâm x=84, y=199, điều kiện C, giá gốc 80) nhưng đổi thành nâng cấp máy bắn đá: icon mới `ic_G` 9×9 hình máy bắn đá; mỗi cấp `loader.scoop` +4 và `catapult.spoonCap` +15. Xoá ô H.
- Cây nâng cấp còn 8 ô: hàng trên A, B, D, E, F, I; hàng dưới C, G. Toạ độ giữ nguyên.

## 8. Móc thử

Thêm hoặc sửa trong `window.__demo`:
- `wall()`: `{ total, remaining, removed, cMin, shift, target, slabDrawX, floating, fallback, rubyCells }` (`floating` = số ô còn mà ô ngay dưới trống).
- `flow()`: số viên đá thường `n` và ruby `r` ở từng chặng: `{ wall, falling, heap, shovel, spoon, clump, pile, carried, belt, delivered }`; `delivered` cộng dồn từ đầu game; `walls` = số lần khối được làm đầy (kể cả lần đầu).
- `setMining(bool)`: bật/tắt việc thợ đào gây sát thương. `addHeap(n, r)`: thêm n hạt thường và r hạt ruby vào bãi, mỗi hạt vào một cột ngẫu nhiên (RNG `R`) còn chỗ. `hit(feetY, dmg)`: một nhát cuốc tại tầng đó. `hasSprite(name)`: sprite đó có tồn tại không.
- `spriteRows` nhận thêm `loader_idle`, `loader_scoop`.
- `grid(name)`: `'pile'` hoặc `'heap'`, trả mảng chuỗi theo hàng, `'.'` trống, `'#'` hạt thường, `'R'` hạt ruby.
- `actors()` thêm `loader: { x, feetY, sprite }` và trường `waiting` (true khi thợ đào đang chờ vì bãi đầy).

## 9. Tiêu chí nghiệm thu và bằng chứng

Sửa `D/evidence/check.py`, lưu ảnh mới vào `D/evidence/vl/`, in ĐẠT/KHÔNG ĐẠT kèm số đo. Các tiêu chí cũ còn áp dụng phải vẫn đạt, với các sửa đổi: tiêu chí 5 đổi thành "sau 60 giây số pha lê > 60"; tiêu chí 6 và 11 dùng 8 ô (A, B, C, D, E, F, G, I); tiêu chí 10 bỏ các kind `bullet`, `muzzle`; N6 thay bằng L9; V1–V8 thay bằng L1–L8.
- L1. Bảo toàn: tại `?paused=1&t=` 5, 30, 120, 330: tổng `n + r` của mọi chặng trong `flow()` bằng `120 + flow().walls × total`; và `grid('pile')` có đúng `state.pile.amount` ký tự `#` và `state.pile.rubies` ký tự `R`.
- L2. Một-một ở vách: tại các thời điểm trên, `wall().removed == wall().target` và `total − remaining == removed`.
- L3. Trọng lực: tại các thời điểm trên `floating ≤ 40`; sau `setMining(false)` rồi `step(3000)`: `floating == 0`, `flow().falling.n + flow().falling.r == 0`, và trong `grid('pile')`, `grid('heap')` không có hạt nào có ô dưới trống.
- L4. Chỉ mất chỗ bị đục: tại `?t=120`, `fallback ≤ 0,05 × removed`; và gọi `setMining(false)`, chờ yên, ghi `wallMask`, gọi `hit(143, 2)`, `step(500)`: đúng 2 ô mất, cả hai nằm trong hàng 125..143 trước khi rơi, các cột khác với cột của 2 ô đó không đổi.
- L5. Chạm cuốc: `shift == cMin` và `slabDrawX == 316 − shift` tại các thời điểm của L1; lấy mẫu mỗi 1 giây trong lớp đầu: `remaining` không tăng, `shift` không giảm.
- L6. Đầy lại: chạy từng bước tới mẫu đầu tiên có `flow().walls == 2`: tại mẫu đó `remaining ≥ total − 20`, `shift ≤ 1`, `rubyCells ≥ 1`.
- L7. Thợ xúc: `setMining(false)`, chờ bãi và thìa trống, `addHeap(60, 0)`, `step(10000)`: bãi còn 0, thìa còn 0 và tổng `n` của `pile + carried + belt + delivered` tăng đúng 60.
- L8. Ruby không mất và nhìn thấy: `setMining(false)`, `addHeap(0, 1)`, lấy mẫu mỗi 100 ms trong 30 giây: tổng `r` của mọi chặng không đổi; với mỗi hạt `R` đã ở trong `grid('pile')` liên tục từ 3 giây trở lên, không có hạt nào ở trên nó.
- L9. Tất định: hai lần chạy `?paused=1&t=60` cho cùng `state`, cùng `flow()`, cùng `grid('pile')`; lưu vào `D/evidence/vl/baseline.json`.
- L10. Tắc chân vách: gọi `addHeap(280, 0)` rồi `step(100)`: mọi thợ trong `actors().miners` có `waiting == true`; `step(1000)` tiếp: `wall().removed` tăng không quá 0 trong các mẫu mà bãi cộng đá đang rơi còn từ 260 trở lên.
- L11. Không còn súng: `lights()` không có kind `bullet`, `muzzle`; `state.levels` không có khoá H; `hasSprite('turret')` và `hasSprite('muzzle')` đều `false`; mua 1 cấp ô G làm `catapult.spoonCap` hiệu dụng thành 45.
- L12. Hiệu năng: sau khi mua đủ nâng cấp và đống có 1.500 hạt, đo riêng thời gian `tick` và thời gian vẽ qua 600 khung; tổng trung bình ≤ 6 ms, và ghi cả phân vị 95 và giá trị lớn nhất vào báo cáo.
- L13. Bảng màu: tiêu chí 3 (chế độ `'off'`, không màu ngoài bảng) vẫn đạt.
- L14. Thợ xúc đúng thân: mọi khung `loader_idle`, `loader_scoop` là 14×14 và giữ khối mũ như N2.

Ảnh lưu vào `D/evidence/vl/`: `vach-5-muc.png` (vùng x 270–383, y 0–167 tại lúc lớp còn khoảng 100%, 75%, 50%, 25%, 5%, chế độ `'new'`, ghép ngang ×4), `xuc-ban-6-khung.png` (vùng x 250–320, y 100–150 ở 6 thời điểm: xúc, hất, thìa đầy, kéo căng, bật, bọc đang bay; ×6), `dong-4-muc.png` (vùng x 135–245, y 80–150 khi đống có 120, 500, 1.200, 2.000 viên; ×4), `ruby-tren-dong.png` (đống có ruby, ×6), `bang-khung-tho-xuc.png` (mọi khung thợ xúc ×8), `canh-3x.png` (toàn cảnh `?t=20`, `'new'`), `truoc-sau.png` (ghép dọc `D/evidence/vach/canh-3x.png` và `canh-3x.png` mới).

Người chấm cuối là điều phối và chủ studio, xem các ảnh trên và trang demo đang chạy. Mức tự soát tối thiểu bằng mắt trước khi nộp (dùng công cụ Read để nhìn ảnh), sửa tối đa 3 vòng:
(a) chỗ lõm của phiến nằm đúng trước mặt từng thợ; phần phía trên chỉ thấp xuống vì rơi;
(b) đá rơi là những điểm ảnh rời, rơi xuống thành bãi ở chân vách;
(c) nhìn là hiểu đá vào máy bắn đá bằng cách nào: thợ xúc, đá bay vào thìa, thìa đầy dần, rồi mới bắn, và thứ bay đi là đúng cụm đá trong thìa;
(d) đống trông là một đống pha lê có sườn dốc, lớn nhỏ đúng theo số viên; 120 viên là một ụ nhỏ;
(e) ruby đọc được ở mọi chặng: trong vách, lúc rơi, ở bãi, trong thìa, trong bọc đang bay, trên mặt đống;
(f) nóc lò gọn, không còn dấu súng; cây nâng cấp 8 ô thẳng hàng;
(g) cảnh không rối hơn trước: đá rơi nhỏ, không chớp, đống không lấp lánh nhiễu.

Hiệu năng: xem L12.

## 10. Ngoài phạm vi

Khay của thợ khuân, băng chuyền và lò theo từng viên (gói B), cổng và ca làm việc của thợ (gói C), vật liệu khác nhau theo lớp, ánh sáng ngoài mục 6.5, UI ngoài việc bỏ hai ô, âm thanh, GDD.

## 11. Phụ thuộc

Không.

## 12. Báo cáo khi xong (tối đa 300 từ)

Kết quả từng dòng của `check.py`; đường dẫn ảnh; thời gian phá lớp đầu tiên và số pha lê sau 60 giây và sau 300 giây (để biết nhịp mới); con số đã chỉnh khác file này và lý do; điểm hình còn yếu (nói thẳng); điều đã chạy kiểm thật và chưa. Cập nhật `D/GAME_STATE.md` (ngày 8/12/2026). Không gọi thêm agent khác.

Từ dùng: "bước mô phỏng" = một lần `tick`, 1/60 giây; "cột đèn B" = cột đèn lồng bên phải, tâm đèn (245,124); "kind" = trường tên loại của một nguồn sáng trong `lights()`; "khối" = lưới ô của phiến pha lê; "hạt" = một viên đá nằm trong lưới của bãi hoặc đống; "bãi" = đống đá nhỏ ở chân vách; "đống" = đống đá giữa hang; "thìa" = đầu chứa đá của máy bắn đá; "bọc" = cụm đá máy bắn đá ném đi; "chặng" = nơi một viên đá đang ở trên đường từ vách tới lò; "lớp chịu ánh sáng" = vẽ vào `albedo`; "lớp tự phát sáng" = `emitList`; "mã" = ký tự màu trong `pal.json`.
