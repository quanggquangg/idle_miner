# Gói việc B — Lò trả thưởng: từng viên đá vào lò, lò nhún, tiếng cộng tiền

Loại: Tích hợp (có phần Hình-Cảm giác, bằng chứng ảnh ở mục 9).
Thư mục: `/home/claude/crystal-mine/`. Dựng: `python3 src/build.py`. Kiểm: `python3 evidence/check.py` (hiện 44/44 đạt).

## 1. Mục đích và nguồn

Game "Mỏ pha lê": idle đào mỏ pixel art 384×216, một file `index.html` dựng từ `src/`. Dòng đá hiện tại: vách → bãi → thợ xúc → máy bắn → đống → thợ khuân → băng chuyền → lò. Mỗi viên đá là một đơn vị thật, số lượng bảo toàn (gói trước: `goi-viec-vat-ly.md`).

Chủ studio coi lúc đá vào lò là khoảnh khắc trả thưởng của cả game và đã mô tả điều họ muốn: lò "nuốt" đá có nhún, lửa bùng, khói phụt; số cộng tiền bay lên có gộp khi dồn dập; bộ đếm tiền chạy số và nảy; tiếng cộng tiền cao dần khi đá vào liên tiếp; ruby có hiệu ứng riêng. Họ cũng từng chê cảnh rối, nhức mắt: mọi hiệu ứng phải nhỏ, ngắn, không chớp toàn màn.

Hiện trạng (đọc `updateBelt` trong `src/game.js`): thợ khuân đặt cả mẻ `{n, ruby}` lên băng chuyền thành một vật; tới lò cộng `floor(n × crystalValue())`, đặt `sim.fireFlash`, đẩy một dòng chữ vào `sim.floats`.

Vật liệu đã có sẵn, đã nghiệm thu, dùng nguyên, không viết lại:
- `codex/audio.js` (`Sfx`), tài liệu `codex/AUDIO.md`.
- `codex/payoff.js` (`FloatBatcher`, `RollingCounter`), tài liệu `codex/PAYOFF.md`.
- Hình trong `agy/sprites_dot2.txt`: `furnace_squash` (54×50, 2 khung: 0 lún, 1 bật, căn đáy), `fire_flash` (12×12, 3 khung), `puff` (9×7, 4 khung), `ore_fly` (3×3, 2 khung), `ruby_burst` (11×11, 4 khung).

Từ dùng trong gói: "mẻ" = số đá một thợ khuân mang một chuyến; "khay" = sprite `tray` thợ khuân đội; "lớp tự phát sáng" = các điểm vẽ qua `emitList`/`emitPx` (không bị ánh sáng làm tối), trong sprite là các mã ghi sau `e=`; "mã T" = ký tự màu trong `src/pal.json`; "loại nguồn sáng" = trường `kind` của nguồn sáng trong danh sách đèn.

Luật chung của dự án (giữ nguyên): chỉ 35 màu của `src/pal.json`; cấm `createRadialGradient`, `createLinearGradient`, `shadowBlur`, `ctx.filter`, `fillText`, `strokeText`, `.rotate(`, `.arc(`, `.scale(`; mô phỏng tất định, bước cố định 1/60 giây; RNG mô phỏng `R` chỉ cho thứ ảnh hưởng số liệu, mọi ngẫu nhiên thuần hình ảnh dùng `PR`.

## 2. Ghép file

- Chép `codex/audio.js` thành `src/audio.js`, `codex/payoff.js` thành `src/payoff.js`, không sửa nội dung. Sửa `src/build.py` để chèn hai file này vào `index.html` trước mã game (cùng một thẻ script hoặc hai thẻ đứng trước). `index.html` vẫn là một file tự chứa.
- Chép nguyên từng điểm ảnh 5 hình nêu trên từ `agy/sprites_dot2.txt` vào cuối `src/sprites.txt` (giữ tên và `e=`).
- Mọi con số mới nằm trong `CONFIG.payoff` của `src/game.js`: `beltGap: 4, squashGapMs: 300, squashMs: 60, stretchMs: 60, flashFrames: 3, flashFrameMs: 50, puffFrameMs: 90, puffMax: 2, floatStack: 7, bumpShowMs: 100, flyMs: 500, flyArc: 18, flyMax: 4, burstFrameMs: 70, rubyFlashR: 14, rubyFlashMs: 200, rubyFlashI: 0.5`. Đổi `CONFIG.furnace.flashMs` từ 120 thành 150. `floatRise` giữ ở `CONFIG.furnace`; thời gian sống của số bay lấy từ `Payoff.PAYOFF_CONFIG.lifeMs` (bỏ `CONFIG.furnace.floatMs`).

## 3. Từng viên đá trên băng chuyền

- Khi thợ khuân đặt hàng xuống băng (chỗ `sim.beltItems.push` hiện tại), mẻ `n` viên thường thành `n` vật riêng, mỗi vật `{u, ruby: false}`; viên thứ i (từ 0) có `u = −i × CONFIG.payoff.beltGap` (4 điểm). Ruby vẫn là một vật `{u: 0, ruby: true}` như cũ (nhiều ruby cùng lúc thì cũng cách nhau `beltGap`).
- Vật có `u < 0` chưa được vẽ (coi như đang trượt khỏi khay) nhưng vẫn tính vào `flow().belt`. Vật có `u ≥ 0` vẽ bằng sprite `shard3` (viên thường) hoặc `ruby` (5×5), đáy sprite nằm trên mặt băng, tâm ngang tại vị trí của `beltPos`. Vật có `u < 0` không có nguồn sáng.
- Mỗi vật tới lò (`u ≥ 38`) là một lần giao: `sim.delivered.n += 1` (hoặc `.r += 1`).
- Tiền: giữ phần lẻ để tổng không lệch. `sim.valueAcc += crystalValue()`; `add = floor(sim.valueAcc)`; `sim.valueAcc −= add`; `state.crystals += add`. Ruby: `state.rubies += 1`.
- Khay trên tay thợ khuân giữ nguyên cách vẽ hiện có.

## 4. Sự kiện giao và các phản hồi

Mỗi lần giao tại thời điểm `t = sim.t` (ms) gọi đúng các việc sau.

4.1 Tiếng: `Sfx.coin(1, t)` cho viên thường, `Sfx.ruby(t)` cho ruby. Đếm số lần gọi vào `sim.sfxLog = {coin, ruby, thud}` (đếm cả khi `Sfx` chưa `init`).

4.2 Lò nhún: nếu `t − sim.squashT ≥ CONFIG.payoff.squashGapMs` (300) thì bắt đầu một nhịp nhún (`sim.squashT` khởi tạo −1e9): `sim.squashT = t`, `sim.squashStarts += 1`, gọi `Sfx.thud(t)`, sinh một cụm khói (4.4). Trong nhịp nhún: `squashMs` (60) đầu vẽ `furnace_squash` khung 0; `stretchMs` (60) kế vẽ khung 1; sau đó vẽ `furnace` thường. Hai khung nhún cao 50 nên vẽ tại `F.y − 2`. Bánh răng và lửa dời theo thân, so với chỗ vẽ thường ngày của chúng: khung lún thấp hơn 2 điểm, khung bật cao hơn 1 điểm.

4.3 Lửa bùng: mỗi lần giao đặt `sim.fireFlash = CONFIG.furnace.flashMs` (150 ms, đếm ngược như hiện tại; ruby đặt 300). Trong lúc `sim.fireFlash > 0`, khung `fire_flash` = `floor((thời gian đã bùng) / flashFrameMs)` kẹp trong 0–2, vẽ `fire_flash` thay `fire`, căn giữa đáy với ngọn lửa 8×8 (tức lệch −2 theo x, −4 theo y so với chỗ vẽ `fire`), cộng độ dời của 4.2. Bán kính nguồn sáng lửa cộng `flashR` như hiện có; không thêm chớp nào khác cho viên thường.

4.4 Khói: giữ nguyên khói nền `fx.smoke` đang có. Thêm cụm khói `puff`: sinh tại đỉnh ống khói, giữa đáy sprite đặt tại điểm `CONFIG.furnace.chimney` (tức vẽ tại x = chimney[0] − 4, y = chimney[1] − 7), 4 khung mỗi khung `puffFrameMs` (90), mỗi khung bay lên 1 điểm. Tối đa `puffMax` (2) cụm cùng lúc; đủ rồi thì không sinh thêm.

4.5 Số bay: thay `sim.floats` bằng một `FloatBatcher` (`sim.batcher`). Mỗi lần giao gọi `add(add, t, false)` hoặc `add(1, t, true)`; lần giao có `add = 0` thì không gọi. Mỗi khung vẽ `live(t)`: chữ `'+' + fmt(value)` bằng `textEmit`, gốc tại (56, 118), bay lên `floatRise` điểm trong `lifeMs` như hiện tại. Số thứ k tính từ mới nhất (k = 0, 1, 2) vẽ cao hơn `floatStack × k` (7) điểm để không đè nhau. Chỉ khi `bumpMs > bornMs` (đã được gộp thêm): trong `bumpShowMs` (100) sau `bumpMs`, số đó vẽ cao hơn 1 điểm. Số ruby vẽ bằng bộ chữ màu đỏ (mã `T`; thêm cách tô màu cho `glyph` nếu chưa có) và có chấm ruby 2×2 phía trước như ở ô giá.

4.6 Bộ đếm: hai `RollingCounter` (`sim.cntC` cho pha lê, `sim.cntR` cho ruby), khởi tạo bằng số trong `state`. Ở cuối mỗi bước mô phỏng, nếu `state.crystals` khác đích hiện tại thì `set(state.crystals, t)` (tương tự ruby); nhờ vậy mua nâng cấp cũng làm số chạy lùi. `resRows` hiển thị `fmt(cnt.value(t))` thay cho `fmt(state…)`. Khi `punch(t) > 0`: lúc vẽ, hàng số đó và biểu tượng cùng hàng vẽ cao hơn 1 điểm. Độ nâng này chỉ áp ở bước vẽ; `resRows` và `uiLayout` vẫn trả toạ độ gốc để các phép kiểm giao diện cũ không đổi. Không phóng to (cấm `.scale(`).

4.7 Pha lê bay về bộ đếm: mỗi khi `FloatBatcher` sinh một số bay mới cho viên thường (sau `add`, danh sách trả về có số `ruby: false` với `bornMs === t`; lần gộp thì không), sinh một `ore_fly` bay từ (56, 118) tới tâm biểu tượng pha lê của bộ đếm (310 + 3, 175 + 3) trong `flyMs` (500), theo công thức: k = tuổi / flyMs; x, y nội suy tuyến tính giữa hai đầu; y trừ thêm `4 × flyArc × k × (1 − k)`. Đổi khung mỗi 80 ms. Vì đích nằm trong vùng giao diện (y ≥ 168), `ore_fly` vẽ ở bước cuối cùng, sau `drawUI`, thẳng lên canvas hiển thị bằng màu gốc của sprite (không qua ánh sáng). Tối đa `flyMax` (4). Thuần hình ảnh: không đổi `state`, không dùng `R`.

4.8 Ruby: ngoài 4.1, 4.5, 4.6: vẽ `ruby_burst` tại miệng lò (tâm tại (56, 122)), 4 khung mỗi khung `burstFrameMs` (70), lớp tự phát sáng; lửa bùng kéo dài gấp đôi; thêm một nguồn sáng `kind: 'rubyflash'` màu mã `T`, bán kính `rubyFlashR` (14), cường độ `rubyFlashI` (0,5) giảm tuyến tính về 0 trong `rubyFlashMs` (200), có ở cả chế độ ánh sáng `new` và `old`. Ruby luôn bắt đầu một nhịp nhún, bỏ qua `squashGapMs`.

## 5. Âm thanh và nút tắt tiếng

- Gọi `Sfx.init()` một lần ở lần `pointerdown` hoặc `keydown` đầu tiên trên trang.
- Thêm nút HTML `<button id="bMute">` vào `#ctrl` trong `src/build.py`, chữ "Âm thanh: bật" hoặc "Âm thanh: tắt". Lúc tải trang đọc thẳng `localStorage` khóa `cm_mute` (bọc try/catch) để đặt chữ; sau đó theo `Sfx.isMuted()`; bấm thì `Sfx.setMuted(!Sfx.isMuted())` và đổi chữ.
- Âm thanh không bao giờ ảnh hưởng mô phỏng. Ở chế độ `?paused=1` (bộ kiểm) không ai gọi `init`, mọi lời gọi `Sfx` là rỗng.

## 6. Tất định

- Trạng thái mô phỏng (`state`, `flow()`, lưới đống) không phụ thuộc vào việc đã `init` âm thanh, đang tắt tiếng hay chế độ ánh sáng.
- `sim.batcher`, `sim.cntC`, `sim.cntR`, khói, pha lê bay, tia ruby chạy theo `sim.t`, không dùng `Date.now` hay `performance.now`. Ngẫu nhiên (nếu cần) dùng `PR`.

## 7. Móc thử (thêm vào `window.__demo`)

- `addBelt(n, ruby)`: đặt n viên thường (hoặc n ruby nếu `ruby` là `true`) lên băng theo đúng luật mục 3 như thể một thợ khuân vừa đặt; cộng n vào một bộ đếm riêng `sim.injected` để phép bảo toàn L1 vẫn tính được (ghi cách cộng vào `flow().injected`).
- `payoff()` trả `{ floats: sim.batcher.live(sim.t), shownC, targetC, shownR, punchC, squash: 'squash' | 'stretch' | 'none', squashStarts, puffs, flies, burst: bool, sfx: {coin, ruby, thud}, valueAcc }`.
- `caps()` thêm `value: crystalValue()`.
- `sfxInit()` gọi `Sfx.init()` (để kiểm mục 6).
- `setCarriers(bool)`: `false` thì thợ khuân không nhận mẻ mới (đang mang thì giao nốt). Các phép kiểm B2 (phần `addBelt`), B3, B4, B5 (phần đầu), B6, B7 cô lập bằng cách: `setMining(false)`, `setCarriers(false)`, `step` tới khi `flow().carried` và `flow().belt` đều bằng 0, rồi mới `addBelt`.

## 8. Hiệu năng

Tổng thời gian `tick` + vẽ trung bình ≤ 6 ms mỗi khung trong phép đo L12 sẵn có (đủ nâng cấp, đống 1.500 hạt). Băng chuyền có thể có tới 15 vật cùng lúc: không tạo canvas mới mỗi khung.

## 9. Tiêu chí nghiệm thu và bằng chứng

Thêm vào `evidence/check.py` các phép kiểm B1–B10; 44 phép cũ vẫn phải đạt (được sửa L1 để cộng `injected`, và L11 để chấp nhận loại nguồn sáng `rubyflash`). Mỗi phép in số đo.

- B1. Băng từng viên: `?paused=1&t=120`, `flow().belt.n` bằng đúng số vật thường trong `sim.beltItems`; tổng bảo toàn L1 đúng ở t = 5, 30, 120, 330.
- B2. Tiền theo viên: không mua gì, tại t = 120 và t = 300: `state.crystals − 60 == flow().delivered.n`. Sau `give(100000, 10)`, mua lần lượt A, B, D, E, F rồi I (mỗi ô 1 cấp; ghi lại `state.crystals` sau khi mua), cô lập, `addBelt(10, false)`, `step(4000)`: pha lê tăng đúng `floor(10 × caps().value + valueAcc trước đó)` và `valueAcc` sau đó trong [0, 1).
- B3. Nhịp nhún: trang `?paused=1&t=0`, `addBelt(1, false)`, bước từng 1/60 giây tới khi `delivered.n` tăng: chuỗi `payoff().squash` sau đó là `'squash'` trong 60 ms (± 1 bước), `'stretch'` 60 ms (± 1 bước), rồi `'none'`. Ở chế độ ánh sáng `off`, 7 hàng đáy của lò (y từ `F.y + 41` tới `F.y + 47`, x từ `F.x` tới `F.x + 53`) giống hệt nhau ở ba trạng thái.
- B4. Không nhún dồn: `addBelt(5, false)`, `step(4000)`: `sfx.coin` tăng 5; `squashStarts` tăng 2 hoặc 3; `sfx.thud` tăng đúng bằng `squashStarts`; `puffs` không bao giờ vượt 2 qua các mẫu cách 1/60 giây.
- B5. Gộp số bay: `addBelt(5, false)` rồi lấy mẫu từng bước: không mẫu nào có hơn 3 số bay; tổng `value` của mọi số bay từng thấy (mỗi số tính giá trị lớn nhất của nó, nhận diện theo cặp `bornMs` và `ruby`) = 5 (phép này chạy khi chưa mua ô I, giá trị mỗi viên là 1). Chạy thường 120 giây lấy mẫu mỗi 100 ms: không mẫu nào hơn 3 số.
- B6. Bộ đếm: trong lúc 5 viên vào lò, `shownC` không giảm ở mọi mẫu và bằng `state.crystals` muộn nhất 600 ms (± 2 bước) sau viên cuối. Sau `buy('A')`: `shownC` giảm dần và bằng `state.crystals` trong 600 ms (± 2 bước). `punchC` > 0,8 ở bước ngay sau một lần giao và = 0 sau 120 ms (± 2 bước).
- B7. Ruby: `addBelt(1, true)`, bước tới khi `delivered.r` tăng: `sfx.ruby` +1, `sfx.coin` không đổi, `burst` là `true` trong 280 ms (± 1 bước), có đúng một số bay `ruby: true` giá trị 1, `state.rubies` +1, danh sách loại nguồn sáng có `rubyflash` trong 200 ms rồi hết.
- B8. Tất định: hai lần `?paused=1&t=60` cho `state`, `flow()`, `payoff()` giống hệt. Một lần gọi thêm `sfxInit()` và `Sfx.setMuted(true)` trước khi `step`: `state` và `flow()` vẫn giống.
- B9. Hiệu năng: L12 vẫn đạt; in số đo mới.
- B10. Bằng chứng trong `evidence/lo/`, mỗi ảnh cắt vùng lò (x 0–110, y 80–150) phóng 8 lần, chế độ ánh sáng `new`:
  - `lo-6-khung.png`: sáu thời điểm do bạn chọn, mỗi khung thể hiện rõ một điều: trước khi giao, lún, bật, lửa bùng (khung `fire_flash` 1), khói đang bay, số bay. Ghi `t` của từng khung trong báo cáo.
  - `bay-ve-bo-dem.png`: cả canvas 384×216 phóng 3 lần tại lúc một `ore_fly` đang ở giữa đường bay.
  - `ruby-4-khung.png`: bốn khung của tia ruby.
  - `bang-chuyen.png`: băng chuyền với ít nhất 5 viên rời nhau.
  - `bo-dem-nay.png`: bộ đếm lúc thường và lúc nảy, đặt cạnh nhau, phóng 8 lần.
  - `canh-3x.png`: cả cảnh phóng 3 lần tại một lúc có giao hàng.
  - `lo.gif`: 3 giây, 20 khung mỗi giây, vùng lò phóng 4 lần, có ít nhất một mẻ 5 viên và một ruby.

Tự xem từng ảnh bằng công cụ Read trước khi nộp. Câu hỏi định tính phải tự trả lời trong báo cáo: nhìn `lo.gif` có thấy lò "nuốt" không; có chỗ nào chớp hoặc rối mắt không.

## 10. Ngoài phạm vi

Không đổi: vách, bãi, thợ xúc, máy bắn, đống (kể cả cách vẽ mảnh pha lê `drawShards`), thợ đào, số cân bằng và giá ô, cổng nhà và giờ ngủ, nhiệt lò theo công suất. Không sửa `codex/`, `agy/`, các file `goi-viec*.md`, `giao/`. Không xoá thư mục `evidence` có sẵn. Không thêm biểu tượng tắt tiếng lên canvas (chỉ nút HTML).

## 11. Phụ thuộc

Không. Mọi file nguồn nêu ở mục 1 đã có trong thư mục.

## 12. Báo cáo khi xong (tối đa 300 từ)

Kết quả `evidence/check.py` (số đạt trên tổng); số đo B2, B4, B9; danh sách ảnh; chỗ làm khác gói việc và vì sao; điểm hình còn yếu; điều đã kiểm thật và điều chưa kiểm (chưa ai nghe tiếng trên loa thật: ghi rõ). Cập nhật `GAME_STATE.md`.
