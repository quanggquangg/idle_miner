# Gói việc nhân vật 2: đưa người về tỉ lệ lùn của bản đầu, giữ bộ hoạt cảnh mới

Loại: Hình-Cảm giác (kèm tiêu chí Logic ở mục 4)

## 1. Mục đích và nguồn

Chủ studio xem nhân vật mới (hộp thân 8×12, người cao 11 điểm) và chốt: "tôi muốn tỉ lệ lùn như ban đầu, nhìn nó đáng yêu thư giãn hơn". Đợt này đổi THÂN NGƯỜI về đúng bản đầu (v1), giữ nguyên bộ hoạt cảnh, thời lượng, trạng thái, làn đi, trang xem hoạt cảnh và các móc thử đã làm ở gói `D/goi-viec-nhan-vat.md`. Không đụng ánh sáng, nền, máy móc, UI, luật chơi.

Thư mục dự án `D` = `/home/claude/crystal-mine`. Đọc trước:
- `D/src/v1_chars.txt`: nguyên điểm ảnh v1. Đây là chuẩn tỉ lệ và nét: `carrier_walk` (4 khung 7×10), `tray` (3 khung 7×4), `miner` (4 khung 9×11).
- `D/goi-viec-nhan-vat.md`: mọi quy tắc ở đó vẫn giữ, trừ các chỗ mục 2 dưới đây ghi đè.
- `D/src/nv_chars.py` (nguồn vẽ nhân vật hiện tại), `D/src/game.js` (`spr`, `carrierPose`, `minerPose`, `CONFIG.anim`, `actors`, `spriteRows`, `showSheet`), `D/src/sprites.txt`, `D/evidence/check.py`.
- Ảnh nhân vật hiện tại để so: `D/evidence/nv/so-sanh-nhan-vat.png`, `D/evidence/nv/bang-khung.png`.
- Skill (thư mục `B` = `/root/.claude/skills/synced/5b367f43-4674-4c7a-ac19-74316ca9b323_615aad26-cd8c-45c7-838a-f1790338156a/pixel-art-sprites`): `B/SKILL.md`, `B/references/characters.md` (phần tỉ lệ chibi), `B/references/animation.md`, `B/references/animation-study.md`. Công cụ: `B/scripts/pxtool.py`.

Bài học phải giữ: người lùn, đầu to, chân ngắn của v1 là thứ chủ studio thích; không kéo dài thân, không thêm chi tiết.

## 2. Thay đổi so với gói nhân vật trước

### 2.1 Thợ khuân: canvas 7×10, thân v1
- `carrier_walk`: lấy 4 khung v1. Đầu, áo, chân giữ nguyên từng điểm; chỉ được đổi tối đa 3 điểm mỗi khung thuộc cánh tay/bàn tay để tay có vung.
- "Thân chuẩn" = khung 0 của `carrier_walk` v1. Mọi hoạt cảnh khác (`carrier_idle` 2 khung + khung chớp mắt, `carrier_carry` 4 khung, `carrier_lift` 3 khung, `carrier_lower` 2 khung, `carrier_turn` 1 khung) dựng lại từ thân chuẩn và các khung đi v1 theo đúng mô tả, thời lượng và quy tắc của gói trước, trong canvas 7×10.
- `carrier_carry[k]`: chân và thân giống hệt `carrier_walk[k]`; chỉ tay gần giơ lên đỡ khay; khác không quá 8 điểm.
- Thở ở `carrier_idle`: hạ khối đầu 1 điểm (bỏ 1 hàng thân), không kéo dài người.
- `tray`: dùng nguyên 3 khung `tray` v1 (7×4), căn theo canvas 7 điểm.
- Mọi thợ khuân mặc xanh (mã `u`, `v`); không có biến thể B.
- Chỉnh các độ lệch theo cỡ mới: chân y của hai làn, vị trí khay, nguồn `actor` (mép trái + 3, chân − 5), nguồn `carry`, và bề rộng bóng chân của ánh sáng mới (bề ngang thân trừ 2).

### 2.2 Thợ đào: canvas 14×14, thân v1
- "Thân chuẩn" = đầu, áo, chân của khung 0 `miner` v1, không kể cuốc; đặt cố định trong canvas 14×14 sao cho chân chạm hàng dưới cùng và mép trái thân tại cột 3. Thêm đúng 1 điểm đèn mã `H` ở vành mũ phía mặt.
- Dựng lại `miner_ready` (2 khung), `miner_swing` (5 khung: lấy đà, vệt, chạm, nảy, thu), `miner_stagger` (2 khung) quanh thân chuẩn đó theo mô tả và thời lượng của gói trước. Cuốc vẽ theo nét v1 (cán mã `h`, đầu mã `t`, `w`), được ra ngoài thân nhưng trong canvas.
- `miner_ready`: cuốc cầm chếch trước người như khung 0 của v1 (không vắt ngang thân như bản hiện tại).
- Khung chạm: đầu cuốc ở mép phải canvas, tại độ cao chân − 6.
- Vệt ở khung 2 dày tối đa 1 điểm, dài không quá nửa vòng cung.
- Chỗ đứng: mép trái thân tại x=306 (chỗ trước, biến thể A) và x=298 (chỗ sau, biến thể B đổi `x`→`p`, `y`→`q` bằng code). Canvas vẽ tại x = mép trái thân − 3.

### 2.3 Giữ nguyên
Trạng thái và thứ tự ưu tiên chọn khung, thời lượng trong `CONFIG.anim`, làn đi, đèn mũ lấy theo điểm `H`, trang "Xem bảng sprite" phát động, `actors()`, `spriteRows()`, thời điểm sát thương, `CONFIG.miner.hitUp` = 6.

## 3. Bằng chứng

Lưu vào `D/evidence/nv2/` (sửa `check.py` để lưu vào đó):
- `so-sanh-nhan-vat.png`: ba cột v1, bản 8×12 hiện tại, bản mới; ba hàng: thợ khuân đi khung 0, thợ khuân bê khung 0 kèm khay, thợ đào đứng; ×12, nền `#12142a`. Lấy hình bản hiện tại qua `spriteRows` TRƯỚC khi sửa.
- `bang-khung.png` (mọi khung ×8), `onion-walk.png`, `onion-carry.png`, `onion-swing.png`, GIF ×8 của 7 hoạt cảnh như gói trước, `canh-3x.png` và `canh-nhan-vat-12x.png` (tắt sáng, `?t=20`, sau khi mua đủ nâng cấp), `bang-sprite-dong.png`.

## 4. Tiêu chí nghiệm thu

Mọi tiêu chí hiện có của `check.py` vẫn đạt, với các sửa đổi sau, in ĐẠT/KHÔNG ĐẠT kèm số đo:
- N1: mọi khung thợ khuân 7×10; mọi khung thợ đào 14×14.
- N2: "khối mũ" lấy từ khung 0 của `carrier_walk` v1 và `miner` v1 (thêm điểm `H`); quy tắc dời tối đa 2 điểm như cũ.
- N3: như cũ (khác không quá 8 điểm, cùng bề ngang, cao lệch không quá 1).
- N7: 4 thợ A tại x=306, 4 thợ B tại x=298.
- N10 (mới): mỗi khung `carrier_walk` khác khung v1 tương ứng trong `D/src/v1_chars.txt` không quá 3 điểm; thân chuẩn thợ đào (bỏ các mã cuốc `t`, `w` và cán) khác khung 0 `miner` v1 không quá 2 điểm.
- N11 (mới): người đứng cao không quá 9 điểm (thợ khuân, đo hộp bao khung 0 `carrier_idle`) và không quá 10 điểm (thân thợ đào, không kể cuốc).
- N6: mô phỏng tại `?paused=1&t=60` vẫn trùng `D/evidence/nv/baseline.json`.

Người chấm cuối là điều phối và chủ studio, xem `so-sanh-nhan-vat.png`, `bang-khung.png` và trang bảng sprite. Tự soát bằng mắt trước khi nộp (dùng công cụ Read để nhìn ảnh), sửa tối đa 3 vòng:
(a) cột "mới" có cùng dáng lùn, đầu to, chân ngắn như cột v1; đặt cạnh nhau không phân biệt được tỉ lệ;
(b) người bê và người đi cùng cỡ, cùng dáng nghiêng;
(c) nhát cuốc vẫn đọc được lấy đà, vệt, chạm, nảy; thân không đổi cỡ;
(d) thợ đào đứng thủ đọc ra ngay là người cầm cuốc;
(e) không khe hở vô lý, không điểm lẻ ngoài mắt và đèn.

Hiệu năng: không ảnh hưởng (số sprite vẽ mỗi khung không đổi).

## 5. Ngoài phạm vi

Ánh sáng (đợt ánh sáng đã xong; ảnh pháp tuyến sinh từ sprite lúc tải nên tự theo hình mới, chỉ cần kiểm lại bằng mắt ở chế độ `'new'` rằng nhân vật không bị viền lạ), nền, máy móc, UI, luật chơi, cân bằng, âm thanh.

## 6. Phụ thuộc

Không (đợt ánh sáng `D/goi-viec-3.md` đã xong; `check.py` hiện có 28 tiêu chí và lưu ảnh vào `D/evidence/v3/`, giữ nguyên các ảnh đó, chỉ thêm thư mục `D/evidence/nv2/` cho bằng chứng nhân vật).

## 7. Báo cáo khi xong (tối đa 250 từ)

Kết quả từng dòng của `check.py`; đường dẫn bằng chứng; chỗ làm khác file này và lý do; điểm hình còn yếu theo từng hoạt cảnh (nói thẳng); điều đã chạy kiểm thật và chưa. Cập nhật `D/GAME_STATE.md` (ngày 8/12/2026). Không gọi thêm agent khác.

Từ dùng: như `D/goi-viec-nhan-vat.md`; "thân chuẩn" = hình người đứng không kể dụng cụ, lấy từ v1.
