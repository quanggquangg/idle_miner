# Gói việc: Vách pha lê vơi dần từng điểm ảnh

Loại: Hình-Cảm giác (kèm tiêu chí Logic ở mục 5)

## 1. Mục đích và nguồn

Chủ studio muốn phần vách đang bị đập "làm đúng thành kiểu từng pixel, để nhìn thấy nó bị vơi đi dần từng chút một". Hiện phiến pha lê (sprite `slab`, 20×144, tại x 316–335) giữ nguyên hình suốt một lớp, chỉ phủ 3 lớp vết nứt theo máu rồi biến mất khi máu về 0.

Đợt này làm phiến pha lê thành một khối điểm ảnh: mỗi sát thương gỡ đi một số điểm ảnh ở mặt trái của phiến, đúng độ cao cú đánh, và phiến mỏng dần từ 20 điểm xuống 0 trong suốt một lớp. Chỉ là hình: KHÔNG đổi máu tường, sát thương, lượng quặng, thời điểm, hay bất kỳ con số cân bằng nào.

Thư mục dự án `D` = `/home/claude/crystal-mine`. Đọc trước khi sửa:
- `D/src/game.js`: `CONFIG.wall`, `CONFIG.wallBreak`, đoạn vẽ vách trong `drawScene` (`spr('rock'…)`, `spr('slab'…)`, dải bóng "sheen", `cracks`), chỗ gây sát thương của nhát cuốc và của đạn, chuỗi vỡ vách (`sim.slide`), `collectLights` (3 nguồn `wall`), mã ánh sáng mới (`normalC`, ảnh pháp tuyến sinh lúc tải, `emitList`), object `window.__demo`.
- `D/src/sprites.txt` (sprite `slab`, `rock`, `cracks`; giữ nguyên phần `e=` đang ghi trong file), `D/src/wall.py` và `D/src/v2_wall.py` (nguồn sinh `slab`, `rock`), `D/src/build.py`, `D/evidence/check.py` (31 tiêu chí), `D/evidence/nv/baseline.json`.
- Ảnh hiện tại: `D/evidence/v3/06-day-nang-cap.png`.
- Skill (thư mục `B` = `/root/.claude/skills/synced/5b367f43-4674-4c7a-ac19-74316ca9b323_615aad26-cd8c-45c7-838a-f1790338156a`): `B/game-feel/SKILL.md`, `B/pixel-art-sprites/SKILL.md`.

Cách làm việc: sửa trong `D/src/`, dựng bằng `python3 D/src/build.py`; `D/index.html` dưới 220 KB. Mọi con số mới nằm trong `CONFIG.erode = { window: 3, colWeight: 2, jitter: 1.5, flashMs: 120, redrawMs: 50, dustChance: 0.5, dustMax: 60, seed: 131, lightMin: 0.4 }` của `D/src/game.js`; trạng thái chạy nằm trong `sim.erode`. Nguồn dựng là `D/src/sprites.txt`; các file `.py` chỉ là công cụ sinh sprite vào đó.

## 2. Quy tắc gỡ điểm ảnh (P1)

Từ dùng: "khối" = lưới 20×144 các điểm ảnh của `slab` (cột c = 0..19 từ trái, hàng y = 0..143); mỗi ô là còn hoặc đã gỡ. `N` = tổng số ô không trong suốt của `slab` lúc đầy.

1. Số ô phải gỡ: `mụcTiêu = floor((1 − máu/máuTốiĐa) × N)`, tính lại sau mỗi lần tường mất máu.
2. Mỗi lần tường mất máu tại điểm chạm có độ cao `Py` (nhát cuốc: chân thợ − 6; đạn: y trúng), gỡ thêm ô cho tới khi số ô đã gỡ bằng `mụcTiêu`.
3. Chọn ô để gỡ: gọi `cMin` là cột nhỏ nhất còn ô. Ứng viên là các ô còn lại có `c ≤ cMin + 3`. Gỡ ô có điểm `|y − Py| + 2 × (c − cMin) + nhiễu` nhỏ nhất, `nhiễu` ngẫu nhiên đều trong [0; 1,5). Lặp lại (tính lại `cMin` khi một cột hết ô).
4. RNG của việc gỡ và của bụi (mục 3.3) dùng một dòng riêng hạt giống 131, không gọi RNG mô phỏng (`R`) và không gọi RNG hạt môi trường (`PR`).
5. Khi máu về 0: gỡ hết ô còn lại rồi chạy chuỗi vỡ vách hiện có, không sửa chuỗi đó.
6. Ngay khi hàm vỡ vách đặt lại máu cho lớp mới, khối đầy lại: mọi ô còn, `cMin` = 0, `shift` = 0. Phiến mới trượt vào chỉ là vẽ lệch x như hiện có; cú đánh trong lúc trượt gỡ ô bình thường trên khối mới.

Hệ quả mong muốn: mặt trái của phiến lồi lõm sâu tối đa 4 cột, lõm nhiều nhất ở đúng độ cao các thợ đang bổ; phần chưa tới lượt vẫn nguyên.

## 3. Vẽ (P1)

### 3.1 Khối dịch về phía thợ
- `shift = cMin` (0..19). Vẽ phiến tại x = 316 − shift và đá vách tại x = 336 − shift, để mặt phiến luôn chạm đầu cuốc tại x = 316 trong khi phiến mỏng dần.
- Đá vách hiện rộng 48 (tới x = 383). Sinh lại toàn bộ `rock` ở cỡ 68×144 bằng `D/src/v2_wall.py` (đổi bề rộng; hình các mảng đá khác trước là chấp nhận), giữ kiểu mảng góc cạnh và giữ tiêu chí điểm lẻ dưới 1,5%, để khi dịch trái 19 điểm vẫn kín tới mép phải màn hình. Bỏ phần sinh `cracks` trong các file `.py`. Mạch pha lê của đá (mã tự phát sáng) dịch theo.
- Tại thời điểm bắt đầu chuỗi vỡ vách, đặt `shift = 0` (đá về vị trí gốc) rồi phiến mới trượt vào như hiện có; bước nhảy của đá được che bởi mảnh văng và rung màn.
- Ba nguồn sáng `wall` giữ nguyên toạ độ.

### 3.2 Canvas của phiến
- Giữ một canvas phiến 20×144 và vẽ lại nó khi có ô bị gỡ, cách nhau ít nhất 50 ms tính theo `sim.t`; `__demo.step()` luôn vẽ lại canvas phiến trước khung vẽ cuối của nó. Ô đã gỡ là trong suốt: lộ những gì đã vẽ trước đó ở vị trí ấy (nền tĩnh, giàn giáo), không vẽ thêm gì phía sau.
- Mỗi lần vẽ lại canvas phiến thì sinh lại luôn: bản sáng hơn một bậc dùng cho dải bóng (`SLAB_BRIGHT`), ảnh lớp tự phát sáng của phiến (các mã `d`, `e`), và ảnh pháp tuyến của phiến (cùng thuật toán 5×5 đang dùng).
- "Mép vừa cắt": ô còn lại mà ô ngay bên trái nó bị gỡ trong 120 ms gần nhất. Ô đó vẽ bằng mã `e` trong lớp tự phát sáng; hết 120 ms trở lại màu gốc.
- Dải bóng chỉ vẽ lên ô còn lại. Lấp lánh trên phiến và sự kiện `glint` chọn vị trí là một ô còn lại ngẫu nhiên (vẫn dùng `PR` như hiện có); không còn ô nào thì bỏ qua.
- Bỏ hẳn `cracks`: xoá sprite, xoá `CONFIG.wall.cracks` và đoạn vẽ; phiến mỏng dần thay cho vết nứt.

### 3.3 Bụi
- Mỗi ô bị gỡ có 50% sinh một hạt bụi 1 điểm mang màu của ô đó, tại vị trí ô (đã tính `shift`), lưu trong mảng riêng `sim.erode.dust`: vận tốc ngang −10 đến −30 điểm/giây, dọc −10 đến −40, trọng lực 200 điểm/giây², sống 0,5 giây; vẽ trong lớp chịu ánh sáng. Tối đa 60 hạt cùng lúc; đủ 60 thì không sinh thêm.
- Mảnh quặng rơi (đã có) giữ nguyên.

### 3.4 Ánh sáng theo lượng còn lại
Ở chế độ ánh sáng `'new'`, cường độ 3 nguồn `wall` nhân thêm `0,4 + 0,6 × (số ô còn / N)`. Chế độ `'old'` không đổi.

## 4. Việc P2 (làm sau khi đã tự xem ảnh P1)

- Mảng rời: sau mỗi lần gỡ, nếu có nhóm ô còn lại (liền nhau theo 4 hướng) không nối tới cột 19 thì gỡ cả nhóm, mỗi ô thành một hạt bụi rơi (không tính giới hạn 60). Số ô đã gỡ khi đó có thể vượt `mụcTiêu`; các cú đánh sau không gỡ thêm cho tới khi `mụcTiêu` đuổi kịp.
- Cú đánh lớn: lần mất máu từ 5 trở lên (đạn) bật 2 hạt bụi mã `e` tự phát sáng thay vì bụi thường cho 6 ô đầu tiên bị gỡ.

## 5. Tiêu chí nghiệm thu và bằng chứng

Móc thử thêm vào `window.__demo`: `wall()` trả `{ total, remaining, removed, cMin, shift, target, slabDrawX }` (`slabDrawX` = toạ độ x đang vẽ canvas phiến, chưa kể độ lệch lúc trượt; `target` tính trong JS); `wallMask()` trả mảng 144 chuỗi dài 20, `'#'` là ô còn, `'.'` là ô đã gỡ.

Sửa `D/evidence/check.py` (31 tiêu chí hiện có vẫn đạt, kể cả N6 trùng `D/evidence/nv/baseline.json`; ảnh mới lưu vào `D/evidence/vach/`) và thêm, in ĐẠT/KHÔNG ĐẠT kèm số đo:
- V1. Khớp máu: tại 5 thời điểm `?paused=1&t=` 5, 10, 15, 20, 25 `removed ≥ target`, và `removed == target` nếu chưa làm P2 mảng rời; `target` lệch không quá 1 so với `floor((1 − wallHp/wallHpMax) × total)` tính lại trong Python.
- V2. Đơn điệu: chạy từng bước 100 ms từ t=0 tới ngay trước lần vỡ vách đầu tiên: `remaining` không bao giờ tăng, `shift` không bao giờ giảm và nằm trong 0..19.
- V3. Đầy lại: 700 ms sau lần vỡ vách đầu tiên, `remaining == total` và `shift == 0`.
- V4. Mặt lồi lõm có giới hạn: tại `?t=20`, mọi ô đã gỡ có cột `c ≤ cMin + 3`, trừ ô bị gỡ do mảng rời.
- V5. Lõm đúng chỗ: tại `?paused=1&t=12` (3 thợ, chưa mua gì), xét 4 cột `cMin`..`cMin + 3`. "Hàng gần" = các hàng cách độ cao bổ của một trong 3 thợ (chân − 6, tức 137, 113, 89) không quá 12 hàng; "hàng xa" = các hàng còn lại. Tỉ lệ ô đã gỡ trên hàng gần phải lớn hơn tỉ lệ ô đã gỡ trên hàng xa.
- V6. Mặt phiến chạm cuốc: tại 5 thời điểm của V1, `slabDrawX + cMin == 316` và `slabDrawX == 316 − shift`.
- V7. Hiệu năng: tiêu chí 18 hiện có (≤ 6 ms mỗi khung) vẫn đạt; không thêm phép đo mới.
- V8. Bảng màu: tiêu chí 3 (chế độ `'off'`, 35 màu) vẫn đạt trong lúc đang có bụi và mép vừa cắt.

Ảnh lưu vào `D/evidence/vach/`: `vach-5-muc.png` (cắt vùng x 270–383, y 0–167 của canvas logic ở chế độ `'new'` tại lúc máu còn khoảng 100%, 75%, 50%, 25%, 5% của một lớp, ghép ngang, phóng ×4), `vach-off-5-muc.png` (như trên ở chế độ `'off'`), `canh-3x.png` (toàn cảnh `?t=20`, `'new'`), `truoc-sau.png` (ghép dọc `D/evidence/v3/06-day-nang-cap.png` và ảnh cùng điều kiện sau khi sửa).

Người chấm cuối là điều phối và chủ studio, xem `vach-5-muc.png` và trang demo đang chạy. Mức tự soát tối thiểu bằng mắt trước khi nộp (dùng công cụ Read để nhìn ảnh), sửa tối đa 3 vòng:
(a) nhìn 5 mức cạnh nhau thấy ngay phiến mỏng dần; mức 5% chỉ còn một dải mảnh;
(b) chỗ lõm nằm đúng trước mặt các thợ, không rải đều như nhiễu;
(c) mép phiến trông như pha lê bị mẻ, không như lưới caro hay răng cưa đều;
(d) đá vách rộng thêm không lộ đường nối, không lộ khe ở mép phải màn hình ở mọi mức `shift`;
(e) bụi nhỏ và ngắn, không che thợ;
(f) lúc vỡ vách và phiến mới trượt vào không thấy khung nào phiến chồng lệch lên đá.

Hiệu năng: xem V7.

## 6. Ngoài phạm vi

Đổi luật chơi và cân bằng, nhân vật, UI, ánh sáng ngoài mục 3.4, vật liệu khác nhau theo lớp tường, làm vơi cả phần đá vách.

## 7. Phụ thuộc

Không.

## 8. Báo cáo khi xong (tối đa 250 từ)

Kết quả từng dòng của `check.py`; đường dẫn ảnh; con số `CONFIG.erode` đã chỉnh và lý do; việc P2 đã làm và chưa làm; điểm hình còn yếu (nói thẳng); điều đã chạy kiểm thật và chưa. Cập nhật `D/GAME_STATE.md` (ngày 8/12/2026). Không gọi thêm agent khác.

Từ dùng: "lớp chịu ánh sáng" = vẽ vào `albedo`; "lớp tự phát sáng" = `emitList`; "mã" = ký tự màu trong `pal.json`; "chuỗi vỡ vách" = đoạn mã chạy khi máu tường về 0 (dừng hình, rung, mảnh văng, phiến mới trượt vào).
