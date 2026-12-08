# Gói việc D — Chiều sâu đợt 1: nhánh chuyên môn và Bản Vẽ chọn 1 trong 3

Loại: Logic (có phần UI bằng HTML, tiêu chí ở mục 8).
Thư mục: `/home/claude/crystal-mine/`. Dựng: `python3 src/build.py`. Kiểm: `python3 evidence/check.py` (hiện 54/54 đạt).

## 1. Mục đích và nguồn

Game "Mỏ pha lê": idle đào mỏ pixel art 384×216, một file `index.html` dựng từ `src/`. Dòng đá: thợ đào gỡ ô vách → đá rơi xuống bãi → thợ xúc → thìa máy bắn đá → bọc đá bay → đống → thợ khuân → băng chuyền → lò cộng tiền. Tám ô nâng cấp (A sát thương cuốc, B thêm thợ đào, C tốc độ vung, D thêm thợ khuân, E sức khuân, F tốc độ khuân, G máy bắn đá, I giá trị viên đá mua bằng ruby), mỗi ô tối đa 5 cấp.

Sáu thẻ và ba cặp nhánh dưới đây cố ý khác danh sách trong `gdd.md` (nhiều thẻ ở đó cần hệ thống chưa có); gói này là nguồn đúng.

Vấn đề: chủ studio nói game chưa có chiều sâu. Hiện mọi nâng cấp chỉ là cộng số, người chơi không bao giờ phải chọn. Tài liệu thiết kế (`gdd.md`, mục 3.1 và 3.2) định hai cơ chế tạo lựa chọn loại trừ nhau trong một chuyến; gói này làm lát cắt đầu tiên của cả hai, chỉ gồm các hiệu ứng chạy được trên những hệ thống game đang có.

Từ dùng trong gói: "bãi" = lưới hạt chân vách `sim.heap`; "đống" = lưới hạt giữa hang `sim.pile`; "hết chuyến" = tới khi tải lại trang (game chưa có chức năng chuyến mới); "gói A", "gói B" = `goi-viec-vat-ly.md`, `goi-viec-lo.md` (các phép kiểm L và B trong `evidence/check.py`); "nhánh" = lựa chọn 1 trong 2 khi một ô đạt cấp 5, nhánh kia khóa tới hết chuyến; "Bản Vẽ" = thẻ đổi luật, mỗi lần vỡ một lớp vách được chọn 1 trong 3; "lượt chọn" = một lần game mời người chơi chọn (nhánh hoặc Bản Vẽ); "mẻ" = số đá một thợ khuân mang một chuyến; "bọc đá" = nhóm đá máy bắn ném đi (`sim.clumps`).

Luật chung của dự án (giữ nguyên): chỉ 35 màu của `src/pal.json` trên canvas; cấm `createRadialGradient`, `createLinearGradient`, `shadowBlur`, `ctx.filter`, `fillText`, `strokeText`, `.rotate(`, `.arc(`, `.scale(`; mô phỏng tất định, bước cố định 1/60 giây; RNG mô phỏng `R` cho thứ ảnh hưởng số liệu, `PR` cho thuần hình ảnh; mọi viên đá tại mỗi thời điểm thuộc đúng một chặng của `flow()` và tổng bảo toàn.

## 2. Lượt chọn

- `sim.choices` là hàng đợi các lượt chọn. Mỗi lượt: `{ kind: 'fork', node: 'B' | 'D' | 'G', options: [idNhánh1, idNhánh2] }` hoặc `{ kind: 'card', options: [id, id, id] }`.
- Lượt `fork` được thêm đúng lúc ô B, D hoặc G vừa đạt cấp 5 (mỗi ô một lần mỗi chuyến).
- Lượt `card` được thêm mỗi lần một lớp vách vỡ (chỗ `sim.walls` tăng, trừ lần đầu game). Ba thẻ rút không lặp từ các thẻ người chơi chưa có và chưa nằm trong lượt đang chờ, bằng một RNG riêng `CR` (cùng thuật toán với `R`, hạt giống `CONFIG.depth.seed` = 977). Còn ít hơn 3 thẻ thì lượt có ít thẻ hơn; hết thẻ thì không thêm lượt.
- Game không dừng khi có lượt chờ. Chỉ lượt đầu hàng đợi được hiện. `pick(k)` áp lựa chọn thứ k của lượt đầu rồi bỏ lượt đó khỏi hàng đợi. Lựa chọn có hiệu lực từ bước mô phỏng kế tiếp.
- Kết quả lưu ở `state.forks = { B: id | null, D: id | null, G: id | null }` và `state.cards = [id…]` (theo thứ tự lấy).

## 3. Ba điểm rẽ nhánh

Con số nằm trong `CONFIG.depth.forks`, đúng tên khóa trong ngoặc.

| Ô | Nhánh 1 | Nhánh 2 |
|---|---|---|
| B (thợ đào) | `fast` "Cuốc Nhanh": chu kỳ vung của mọi thợ đào nhân `fastCycle` (0,667) | `deep` "Đào Sâu": sát thương mỗi nhát cuốc cộng thêm `deepExtra` (1) × `cellHp()` (tức đúng 1 ô ở mọi độ sâu); từ lần vách đầy lại kế tiếp mỗi vách có `deepRubies` (4) ruby thay vì 2 |
| D (thợ khuân) | `relay` "Chạy Tiếp Sức": tốc độ thợ khuân nhân `relaySpeed` (1,4) | `cart` "Xe Đẩy": sức khuân nhân `cartCap` (3), tốc độ nhân `cartSpeed` (0,75) |
| G (máy bắn đá) | `rapid` "Bắn Nhanh": `drawMs`, `fireMs`, `resetMs` của máy và `cycleMs`, từng số trong `frames`, `flightMs` của thợ xúc đều nhân `rapidTime` (0,5) | `far` "Bắn Xa": mỗi bọc đá, `floor(farShare × số viên)` viên (farShare 0,3; ruby không tính) bay tiếp tới đầu băng chuyền và thành vật trên băng (như thể thợ khuân đặt xuống), bỏ qua đống |

- Game tính theo máu: số ô gỡ = sát thương / `cellHp()`. Mọi hiệu ứng "thêm ô", "gấp N số ô" trong gói này là đổi sát thương truyền vào `damageWall`; giới hạn chỗ trống của bãi trong `damageWall` giữ nguyên.
- Viên của `far`: lấy k viên thường cuối danh sách của bọc. Khi bọc tới đống, k viên đó thành một nhóm bay tiếp từ điểm rơi tới điểm đầu băng (x = `CONFIG.carrier.dropX`, y = mặt băng tại `u = 0`), mất `farMs` (500): vị trí nội suy tuyến tính, y trừ thêm `4 × farArc × t × (1 − t)` (`farArc` 20), các viên trong nhóm lệch nhau 1 điểm theo x; vẽ mỗi viên 1 điểm như đá trong bọc. Trong lúc bay chúng thuộc chặng mới `flow().hop`. Tới nơi gọi một lần `beltPut(k)` cho cả nhóm.
- Nhánh không cộng dồn với nhau; mỗi ô đúng một nhánh.

## 4. Sáu Bản Vẽ

Con số nằm trong `CONFIG.depth.cards`, đúng tên khóa trong ngoặc.

| id | Tên | Luật |
|---|---|---|
| `resonance` | Đập Cộng Hưởng | Mỗi nhát cuốc có xác suất `resP` (0,15, rút bằng `R`) gỡ gấp `resMul` (3) số ô của nhát đó (vẫn theo giới hạn chỗ trống của bãi) |
| `shock` | Sóng Chấn Động | Mỗi bọc đá rơi vào đống hất `shockN` (3) viên thường ở mặt đống gần điểm rơi nhất bay thẳng tới đầu băng chuyền (chặng `hop`, `farMs`, đường bay và `beltPut` như mục 3). Chọn viên bằng `gridNearest` quanh điểm rơi của bọc, sau khi các viên của bọc đã nhập đống (tính cả chúng). Đống có ít hơn thì hất bấy nhiêu |
| `ruby2` | Ruby Kép | Mỗi ruby vào lò cộng `ruby2N` (2) ruby thay vì 1 |
| `bounce` | Đá Nảy | Mỗi viên thường rơi từ vách, lúc chạm bãi, nếu thìa còn chỗ (`loaderFree() > 0`) và máy đang ở trạng thái `load` thì rút `R` một lần; trúng xác suất `bounceP` (0,2) thì nảy thẳng vào thìa (bay `bounceMs` 300 theo đường cong cao 8 điểm, thuộc chặng `flow().shovel`, giữ chỗ trong thìa như đá thợ xúc đang hất). Không đủ điều kiện thì không rút `R` và viên vào bãi như thường |
| `chain` | Chuỗi Lửa | Đếm số viên thường vào lò liên tiếp mà hai viên kề nhau cách không quá `chainGapMs` (2000). Viên thứ `chainN` (50) của chuỗi được cộng tiền gấp `chainMul` (10), rồi chuỗi đếm lại từ 0. Chuỗi về 0 ngay khi đã quá `chainGapMs` kể từ viên gần nhất (không chờ viên kế) |
| `brittle` | Vách Giòn | Khi số ô còn lại của vách dưới `brittleAt` (0,25) tổng số ô, mỗi nhát gỡ gấp `brittleMul` (2) số ô (vẫn theo giới hạn chỗ trống của bãi) |

- `resonance`, `brittle` và `deep` cùng có thì: sát thương của nhát = (sát thương gốc + `deepExtra` × `cellHp()`) × `resMul` (nếu trúng) × `brittleMul` (nếu đủ điều kiện).
- `shock` và `far` cùng có thì áp `far` trước (trên bọc đá), rồi `shock` (trên đống).
- Viên được nhân ở `chain` vẫn là một viên trong `flow().delivered`; phần tiền thêm đi qua cùng cách cộng hiện có (`sim.valueAcc`), tức với viên đó dùng `sim.valueAcc += chainMul × crystalValue()` thay cho `+= crystalValue()`.

## 5. Giao diện chọn (HTML, không vẽ trên canvas)

- Thêm `<div id="choice">` trong `src/build.py`, nằm giữa canvas và `#ctrl`, ẩn (`hidden`) khi hàng đợi rỗng. Bề ngang của nó đặt bằng bề ngang hiển thị của canvas trong hàm `layout()`. `layout()` hiện chỉ trừ chiều cao `#ctrl` khi tính tỉ lệ canvas: sửa để trừ cả chiều cao tối đa của `#choice` (đo một lần với lượt 3 thẻ) và `#owned`, cố định như thể chúng luôn hiện, để canvas không đổi cỡ khi thẻ hiện hay ẩn.
- Khi có lượt chờ: một dòng tiêu đề ("Chọn 1 Bản Vẽ" hoặc "Thợ đào đạt cấp 5: chọn 1 nhánh", tương tự "Thợ khuân", "Máy bắn đá"), rồi mỗi lựa chọn là một `<button class="card" data-k="…">` gồm tên in đậm và một dòng mô tả. Nếu hàng đợi dài hơn 1, tiêu đề thêm "(còn N lượt nữa)".
- Mô tả từng lựa chọn (đúng chữ, dùng dấu phẩy thập phân kiểu Việt):
  - Cuốc Nhanh: "Thợ đào vung cuốc nhanh hơn 50%." · Đào Sâu: "Mỗi nhát gỡ thêm 1 viên. Mỗi vách có 4 ruby."
  - Chạy Tiếp Sức: "Thợ khuân nhanh hơn 40%." · Xe Đẩy: "Thợ khuân mang gấp 3, chậm hơn 25%."
  - Bắn Nhanh: "Thợ xúc và máy bắn nhanh gấp đôi." · Bắn Xa: "30% số đá bay thẳng lên băng chuyền."
  - Đập Cộng Hưởng: "15% nhát cuốc làm vỡ gấp 3." · Sóng Chấn Động: "Mỗi bọc đá hất 3 viên từ đống lên băng chuyền." · Ruby Kép: "Mỗi ruby vào lò tính thành 2." · Đá Nảy: "20% đá rơi nảy thẳng vào thìa máy bắn." · Chuỗi Lửa: "Viên thứ 50 vào lò liên tiếp được trả gấp 10." · Vách Giòn: "Vách còn dưới 25% thì mỗi nhát gỡ gấp đôi."
- Dưới `#choice` thêm `<div id="owned">`: một dòng "Đã chọn: " liệt kê tên các nhánh và Bản Vẽ đang có, cách nhau bằng " · "; ẩn khi chưa có gì.
- Kiểu dáng: nền `#12142a`, viền 1px `#434a78`, chữ `#dfe8ec` cho tên và `#98a4b0` cho mô tả, cỡ chữ 12px, các thẻ xếp ngang cách nhau 8px, đệm trong 6px 10px, bề ngang các thẻ bằng nhau; khi rê chuột viền thành `#5fe0e8`. Trên màn hẹp hơn 600px các thẻ xếp dọc.
- Phím 1, 2, 3 chọn lựa chọn tương ứng của lượt đang hiện.
- Trên canvas: ô nâng cấp đã chọn nhánh giữ nguyên cách vẽ hiện có (không thêm gì).

## 6. Tất định và hiệu năng

- `state`, `flow()` và lưới đống là hàm của (thời điểm, chuỗi lệnh mua và `pick` kèm thời điểm). Hai lần chạy cùng chuỗi lệnh cho kết quả giống hệt. Không lượt chọn nào được áp thì kết quả giống hệt bản hiện tại (mọi phép kiểm cũ không đổi). `CR` không được rút ở chỗ nào khác ngoài việc rút thẻ.
- Hiệu năng: phép đo L12 và B9 sẵn có vẫn ≤ 6 ms mỗi khung; `#choice` chỉ cập nhật DOM khi hàng đợi đổi, không cập nhật mỗi khung.

## 7. Móc thử (thêm vào `window.__demo`)

- `choice()` trả lượt đầu hàng đợi (`{kind, node?, options}`) hoặc `null`; `choices()` trả độ dài hàng đợi.
- `pick(k)` chọn; trả `true` nếu hợp lệ.
- `mods()` trả `{ forks, cards, chain, hits, resHits, landed, bounced, clumpsLanded, farExpected, shockExpected }`: `chain` = số đếm chuỗi hiện tại (0 nếu đã quá `chainGapMs`); `hits` = số nhát cuốc của thợ từ đầu game; `resHits` = số nhát trúng `resonance`; `landed` = số viên thường chạm bãi kể từ khi có thẻ `bounce` (tính cả viên nảy); `bounced` = số viên đã nảy; `clumpsLanded` = số bọc đã tới đống; `farExpected` và `shockExpected` = tổng cộng dồn số viên lẽ ra phải hất theo luật (tính tại lúc mỗi bọc tới).
- `grantCard(id)` và `setFork(node, id)`: áp thẳng (để kiểm từng hiệu ứng riêng), trả `false` nếu id lạ hoặc đã có.
- `caps()` thêm các giá trị hiện hành: `carrySpeed` (điểm ảnh mỗi giây), `mineCycle` (ms), `pickDmg` (sát thương gốc một nhát), `cellHp`, `catTimes: [drawMs, fireMs, resetMs]`, `loaderCycle` (ms).
- `flow()` thêm chặng `hop: {n, r}`, bộ đếm cộng dồn `hopTotal` (số viên đã vào chặng `hop`) và `discarded` (xem dưới).
- `setRemain(frac)`: xoá bớt ô của vách (không sinh đá) cho tới khi số ô còn lại = `floor(frac × tổng số ô)`, cập nhật máu vách cho khớp, cộng số ô đã xoá vào `flow().discarded`. `forceBreak()`: `setRemain(0)` rồi gọi đúng hàm vỡ vách hiện có (`breakWall()`), như thể nhát cuối vừa gỡ ô cuối. Phép bảo toàn thành: tổng mọi chặng + `discarded` = 120 + 2.880 × số vách.

## 8. Tiêu chí nghiệm thu và bằng chứng

Thêm vào `evidence/check.py` các phép D1–D12; 54 phép cũ vẫn phải đạt nguyên trạng (không sửa phép cũ, trừ việc cộng `hop` và `discarded` vào tổng bảo toàn). Mỗi phép in số đo.

- D1. Không chọn gì: trước khi sửa mã, lưu `JSON.stringify([__demo.state, __demo.flow()])` của bản hiện tại ở `?paused=1&t=60` và `t=330` vào `evidence/sau/truoc.json`; sau khi làm xong, hai mốc đó cho cùng `state.crystals`, `state.rubies`, `state.depth` và cùng mọi chặng cũ của `flow()`. Tại t = 330 `choices()` = 1 với `choice().kind == 'card'` gồm 3 id khác nhau thuộc 6 thẻ.
- D2. Lượt nhánh: `give(100000, 0)`, mua A một cấp (để mở B) rồi mua B tới cấp 5: `choice()` là `{kind: 'fork', node: 'B'}` với `options` = `['fast', 'deep']`; `pick(0)`: `mods().forks.B == 'fast'`, `caps().mineCycle` giảm đúng tỉ lệ 0,667 (± 1 ms); `buy('B')` lần nữa trả `false` và `choices()` không tăng. Tương tự cho D (cần B ≥ 1) và G (cần A, C ≥ 1): lượt có `node` và `options` đúng (`['relay','cart']`, `['rapid','far']`).
- D3. `deep`: trang `?paused=1&t=0`, `setMining(false)`, `setFork('B', 'deep')`; gọi 20 lần `hit(143, caps().pickDmg)` xen `step(500)` (bãi luôn còn chỗ vì thợ xúc dọn): `wall().removed` tăng đúng 20 × (`pickDmg / cellHp` + 1) = 60 ở độ sâu 1 (lưu ý móc `hit` phải đi qua cùng đường tính sát thương với nhát cuốc của thợ, gồm mọi hệ số của mục 3 và 4 trừ `resonance`); sau `forceBreak()` và vách đầy lại, `wall().rubyCells` = 4.
- D4. `relay` và `cart`: `caps().carrySpeed` nhân 1,4 (± 0,01); với `cart`: `caps().carryCap` nhân 3 và `carrySpeed` nhân 0,75.
- D5. `rapid`: `caps().catTimes` và `loaderCycle` đều bằng một nửa giá trị trước. `far`: chạy 120 giây, tổng số viên đi qua chặng `hop` (đếm bằng một bộ đếm cộng dồn `flow().hopTotal`) = tổng `floor(0,3 × số viên thường)` của mọi bọc đã rơi (ghi cả hai số); bảo toàn đúng ở 12 mốc cách 10 giây.
- D6. `resonance`: `grantCard('resonance')`, `give(100000, 0)`, mua A, B, C tới cấp 5 (chọn `pick(0)` cho lượt nhánh), chạy tới khi `mods().hits` ≥ 2.000 kể từ lúc có thẻ: `resHits / hits` nằm trong 12%–18%. Chạy lại lần hai cho cùng hai con số.
- D7. `shock`: `grantCard`, 60 giây: mỗi bọc rơi làm `hopTotal` tăng `min(3, số viên thường của đống lúc đó)`; bảo toàn đúng ở 6 mốc.
- D8. `ruby2`: cô lập như gói B (`setMining(false)`, `setCarriers(false)`, chờ băng trống), `addBelt(3, true)`, `step(4000)`: `state.rubies` +6, `flow().delivered.r` +3.
- D9. `bounce`: `grantCard`, 120 giây: bộ đếm `mods().bounced` > 0 và `mods().bounced / mods().landed` trong 10%–22% (thấp hơn 20% vì có lúc thìa đầy); bảo toàn đúng ở 12 mốc.
- D10. `chain`: `grantCard('chain')`, cô lập, `addBelt(60, false)`, bước từng 1/60 giây tới khi `flow().delivered.n` tăng đủ 60: ngay lúc đó pha lê đã tăng đúng 69 (59 viên giá 1 và viên thứ 50 giá 10, chưa mua ô I) và `mods().chain` = 10; `step(2100)` nữa thì `mods().chain` = 0.
- D11. `brittle`: `grantCard('brittle')`, `setMining(false)`; `setRemain(0.30)` rồi `hit(143, caps().pickDmg)`: `removed` tăng 2; `setRemain(0.20)` rồi `hit` như trên: `removed` tăng 4.
- D12. Giao diện và bằng chứng trong `evidence/sau/`:
  - `#choice` ẩn khi `choices()` = 0, hiện đúng số thẻ khi có lượt; bấm thẻ thứ 2 bằng chuột (Playwright `click`) cho cùng kết quả với `pick(1)`; phím "1" chọn thẻ đầu; `#owned` liệt kê đúng tên sau khi chọn; không lỗi console.
  - Bề ngang các thẻ trong một lượt bằng nhau (lệch ≤ 1px), khoảng cách giữa hai thẻ kề đúng 8px, mép trái thẻ đầu và mép phải thẻ cuối trùng mép canvas (lệch ≤ 1px), ở bề ngang cửa sổ 1152 và 800.
  - Ảnh: `chon-ban-ve.png` (cả trang lúc có lượt 3 thẻ, cửa sổ 1152×760), `chon-nhanh.png` (lượt nhánh của thợ đào), `da-chon.png` (sau khi đã có 2 nhánh và 2 Bản Vẽ), `hep-560.png` (cửa sổ rộng 560, thẻ xếp dọc), `ban-xa-6-khung.png` (vùng x 90–270, y 60–150 phóng 6 lần, sáu thời điểm của một bọc đá với nhánh `far`: viên tách ra bay tới băng), `song-chan-dong-4-khung.png` (bốn thời điểm của `shock`), `da-nay-4-khung.png` (vùng x 255–325, y 100–150 phóng 8 lần, bốn thời điểm một viên nảy vào thìa). Tạo thư mục `evidence/sau/` nếu chưa có.

Tự xem từng ảnh bằng công cụ Read trước khi nộp.

## 9. Ngoài phạm vi

Không làm: các Bản Vẽ và nhánh khác trong `gdd.md` (cần hệ thống chưa có: nhiệt lò, Mạch Sáng, Quặng Nặng, Nén Đống, áp suất); Sạp Thợ Rèn; rút lại thẻ; công tắc ưu tiên; Mảnh Lõi và Cây Lõi; hình biểu tượng cho thẻ trên canvas; đổi giá ô hay số cân bằng; cổng nhà và giờ ngủ; số thợ khởi đầu. Không sửa `codex/`, `agy/`, `giao/`, các file `goi-viec*.md`, `gdd.md`. Không xoá thư mục `evidence` có sẵn.

## 10. Phụ thuộc

Không.

## 11. Báo cáo khi xong (tối đa 300 từ)

Kết quả `evidence/check.py` (số đạt trên tổng); số đo D5, D6, D9; danh sách ảnh; chỗ làm khác gói việc và vì sao; lựa chọn nào bạn thấy mạnh hoặc yếu hẳn so với lựa chọn cùng lượt (kèm số đo thu nhập 120 giây nếu có); điểm giao diện còn yếu; điều đã kiểm thật và chưa kiểm. Cập nhật `GAME_STATE.md`.
