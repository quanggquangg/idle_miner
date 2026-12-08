# Gói việc nhân vật: vẽ kỹ người và hoạt cảnh cho "Mỏ pha lê"

Loại: Hình-Cảm giác (kèm tiêu chí Logic ghi riêng ở mục 6)

## 1. Mục đích và nguồn

Chủ studio xem bản đợt 2 và nói ba điều về nhân vật:
1. "Bản mới trông người xấu hơn bản cũ."
2. "Người lúc bê đá đang to hơn người lúc không bê."
3. "Vẽ thật kĩ cho tôi phần người và phần anim của các con nhân vật này."

Vì sao đợt 2 hỏng: nhồi thêm chi tiết (mũ thép, râu, viền trong) vào hình chỉ khoảng 10 điểm ảnh nên rối; khung bê khay vẽ thân nhìn thẳng hai tay giơ, khác hẳn thân nhìn nghiêng lúc đi, nên to hơn. Bản v1 được thích hơn vì hình gọn: mũ nhọn nhìn nghiêng, mặt một khối da, áo một màu.

Đợt này CHỈ làm nhân vật: thợ khuân và thợ đào. Không đụng ánh sáng, nền, máy móc, UI, luật chơi, con số cân bằng. Thứ đáng đầu tư là từng điểm ảnh của thân người và từng khung chuyển động; không thêm chi tiết trang trí.

Thư mục dự án `D` = `/home/claude/crystal-mine`. Đọc trước khi vẽ:
- `D/src/v1_chars.txt`: nguyên điểm ảnh nhân vật v1 (`carrier_walk` 4 khung 7×10, `carrier_carry`, `tray` 7×4, `miner` 4 khung 9×11). Đây là chuẩn về ngôn ngữ hình.
- `D/src/game.js` (cách vẽ thợ khuân, thợ đào, khay, đèn mũ, `rimMasks`, `actors()`, `spritePNG`, `showSheet`, `CONFIG.miner`, `CONFIG.carrier`), `D/src/sprites.txt` (định dạng `@tên`, `#frame`, `e=`), `D/src/pal.json`, `D/src/build.py`, `D/evidence/check.py`.
- `D/goi-viec-2.md` mục 2.1 (chỗ đứng thợ đào trên giàn giáo) và mục 2.2 (đèn mũ): vẫn giữ, trừ chỗ file này ghi khác.
- Skill (thư mục `B` = `/root/.claude/skills/synced/5b367f43-4674-4c7a-ac19-74316ca9b323_615aad26-cd8c-45c7-838a-f1790338156a/pixel-art-sprites`): `B/SKILL.md` (đọc kỹ bảng chuẩn hoạt cảnh và mục lỗi "do máy vẽ"), `B/references/fundamentals.md`, `B/references/characters.md`, `B/references/animation.md`, `B/references/animation-study.md`, `B/references/case-studies.md`, `B/examples/make_gulliver_anim.py`. Công cụ: `B/scripts/pxtool.py` (`render`, `analyze`, `lint`, `strip --onion`, `motion`, `anim --ms`).

Cách làm việc: sửa trong `D/src/`, dựng bằng `python3 D/src/build.py`; `D/index.html` dưới 220 KB (sửa ngưỡng cỡ file trong tiêu chí 2 của `check.py` thành 220 KB). Thời lượng khung và độ lệch nằm trong một object mới `CONFIG.anim` của `D/src/game.js`. Tên sprite mới dùng đúng tên trong file này, không hậu tố; xoá các sprite nhân vật có hậu tố của đợt 2.

## 2. Thân người chuẩn (áp dụng cho mọi khung của mọi nhân vật)

- Nhìn nghiêng, mặt quay phải; quay trái thì lật ngang cả khung.
- Hộp thân 8×12 (rộng × cao). Người đứng cao 11 điểm: đầu 5 hàng (mũ + mặt), thân 3 hàng, chân 3 hàng; chân chạm hàng dưới cùng, hàng trên cùng của hộp để trống ở tư thế đứng và khung chạm đất. Khung "qua" của bước đi nhô lên 1 điểm vào hàng trống đó.
- Giữ ngôn ngữ hình của v1: mũ có chóp nhìn nghiêng; mặt là một khối da 2×2 mã `k` có 1 điểm mắt mã `o` và 1 điểm bóng da mã `j`; áo 2 bậc màu của cùng một dải; quần và giày mã `g`, `h`; viền ngoài một màu `o`. Tối đa 8 màu cho thân người kể cả viền và đèn (không tính cuốc và khay).
- Chỉ vẽ tay gần (phía người xem): một cột rộng 1 điểm, tách khỏi áo bằng bậc tối của áo, không bằng khe trong suốt; bàn tay 1 điểm mã `k`. Tay xa bị thân che, không vẽ.
- Cấm: viền bên trong mặt, râu, hoạ tiết trên áo, điểm lẻ không phải mắt hoặc đèn.
- Giữ thể tích: ở mọi khung của mọi hoạt cảnh, đầu (mũ + mặt) giống hệt từng điểm với khung đứng chuẩn, chỉ được dời nguyên khối tối đa 2 điểm; bề ngang thân ở hàng giữa thân không đổi. Ngoại lệ duy nhất: khung chớp mắt (đổi 1 điểm) và khung quay người.
- Thợ khuân: mũ trùm và áo mã `u`, `v`. Thợ đào: mũ và áo mã `x`, `y`, có 1 điểm đèn mũ mã `H` ở vành mũ phía mặt (tự phát sáng).
- Biến thể B chỉ đổi màu, không đổi hình, và do code sinh ra lúc tải từ sprite A (đổi mã), không vẽ riêng: thợ khuân B `u`→`s`, `v`→`t`; thợ đào B `x`→`p`, `y`→`q`. Bỏ hẳn các biến thể vẽ riêng của đợt 2. `spriteRows(name)` trả biến thể A.

## 3. Hoạt cảnh thợ khuân (canvas mỗi khung 8×12, khay vẽ riêng)

| Tên sprite | Khung | Thời lượng | Mô tả |
|---|---|---|---|
| `carrier_idle` | 2 + 1 | 500 ms mỗi khung; khung chớp mắt (khung 0 với điểm mắt `o` đổi thành `j`) hiện khi `(sim.t + 700 × chỉ số thợ) mod 3200 < 120` | Thở: đầu và vai hạ 1 điểm ở khung 2. Dùng ở trạng thái `wait` (đống rỗng) và `start` |
| `carrier_walk` | 4 | 120 ms | Chạm đất A, qua A, chạm đất B, qua B. Khung "qua" thân cao hơn 1 điểm; tay vung ngược chiều chân cùng bên |
| `carrier_carry` | 4 | 120 ms | Chân và thân GIỐNG HỆT `carrier_walk` cùng chỉ số; chỉ khác tay gần: giơ thẳng lên đỡ đáy khay, bàn tay nằm cạnh chóp mũ, trong canvas 8×12. Khác khung đi tương ứng không quá 8 điểm |
| `carrier_lift` | 3 | 100 ms (vừa đúng 300 ms `loadMs`) | Phát trong trạng thái `load`, KHÔNG kèm khay (lúc đó chưa biết loại hàng): cúi (đầu và thân hạ 2 điểm, tay với xuống); đứng lên nửa chừng tay ngang ngực; đứng thẳng tay giơ lên đầu |
| `carrier_lower` | 2 | 100 ms | Hai khung đủ cả người: chân của `carrier_walk` khung 0 và 1, tay gần đang hạ (chếch lên, rồi ngang). Vẽ thay cho khung đi trong 200 ms ngay sau khung quay người của lượt về (trạng thái `toPile` sau khi đặt hàng); mô phỏng không chậm lại |
| `carrier_turn` | 1 | 80 ms | Khung quay người (thân hẹp lại, mặt nhìn ra). Vẽ thay cho khung đi trong 80 ms đầu sau mỗi lần đổi hướng (đầu `toBelt` và đầu `toPile`); đang có hàng thì khay vẫn vẽ trên đầu. Thứ tự ưu tiên khi chọn khung: turn, rồi lower, rồi walk/carry |

- Khay: sprite `tray` rộng 8, cao 4 (vẽ lại từ `tray` v1 cho khớp bề ngang 8), 3 khung như hiện có (pha lê ít, pha lê nhiều, ruby). Khay căn đúng theo hộp thân 8 điểm, quay trái hay phải đều không lệch x. Khi bê, đáy khay nằm ngay trên hàng đỉnh mũ. Khay hiện ngay khi thợ chuyển sang `toBelt`. "Khay trễ thân 1 khung" nghĩa là: vị trí dọc của khay ở khung đi k lấy theo độ nhún của thân ở khung k−1.
- Làn đi: thợ khuân chỉ số chẵn đi làn trước (chân y=143), chỉ số lẻ đi làn sau (chân y=142). Vẽ hết làn sau rồi mới vẽ làn trước. Biến thể: thợ có `floor(chỉ số / 2)` chẵn là A, lẻ là B (để mỗi làn có cả hai màu). Chỉ là cách vẽ, toạ độ x mô phỏng không đổi.
- Nguồn sáng `actor` của thợ khuân đặt tại (mép trái hộp thân + 4, chân − 6).

## 4. Hoạt cảnh thợ đào (canvas mỗi khung 16×16; hộp thân 8×12 nằm cố định tại cột 4–11, hàng 4–15)

Cuốc: cán gỗ mã `h` dài 6–7 điểm, đầu cuốc thép mã `t`, `w` rộng 5 điểm cong. Cuốc được ra ngoài hộp thân nhưng nằm trong canvas 16×16.

| Tên sprite | Khung | Thời lượng gốc (chu kỳ 640 ms) | Mô tả |
|---|---|---|---|
| `miner_ready` | 2 | chỉ số khung = `floor(sim.t / 320) mod 2` (đồng hồ chung, không khởi động lại) | Đứng thủ, cuốc gác vai sau, thở 1 điểm. Vẽ trong phần còn lại của chu kỳ, lúc lệch pha đầu game (t < 0 của thợ đó) và phần nghỉ sau vỡ vách |
| `miner_swing` | 5 | 140 / 40 / 60 / 64 / 96 ms (xem quy tắc dưới bảng) | 1 lấy đà: cuốc đưa ra sau đầu, khối thân ngả sau 1 điểm. 2 vệt: không vẽ cuốc, thay bằng vệt cung mã `w` dày 1–2 điểm từ sau đầu tới trước mặt. 3 chạm: đầu cuốc ở mép phải canvas (cột 14–15) tại đúng độ cao chân − 6, thân chồm trước 1 điểm, hạ 1 điểm. 4 nảy: cuốc bật lùi 2 điểm, thân trở về. 5 thu: cuốc về vai |
| `miner_stagger` | 2 | khung 0 trong lúc lùi 6 điểm; khung 1 trong 200 ms kế tiếp | Khi vỡ vách: ngả sau, tay giơ; rồi lấy lại thăng bằng. Hết 2 khung thì về `miner_ready` cho tới hết thời gian nghỉ |

- Thời lượng `miner_swing` suy ra từ ba mốc `w`, `s`, `r` mà code hiện có đã tính (hàm trả `{cyc, w, s, r}` với hệ số co `k`; gốc là `windup` 180, `strike` 60, `recover` 160): khung 2 (vệt) dài `max(1 bước mô phỏng, 40 ms × k)` và kết thúc đúng mốc `w`; khung 1 (lấy đà) chiếm phần trước đó của `w`; khung 3 (chạm) dài `s`; khung 4 (nảy) dài 40% của `r`; khung 5 (thu) dài 60% của `r`. `miner_ready` chiếm phần còn lại của chu kỳ (có thể bằng 0).
- Sát thương, tia lửa và mảnh quặng vẫn nổ tại mốc `w` như code hiện có, tức đúng lúc bắt đầu khung 3. Không sửa logic thời điểm; `CONFIG.miner.windup`, `strike`, `recover` giữ nguyên.
- Chỗ đứng: mép trái hộp thân tại x=306 (chỗ trước) và x=302 (chỗ sau; đổi `CONFIG.miner.backX` từ 300 thành 302, nếu việc này làm N6 lệch thì giữ 300 và báo cáo). Canvas 16×16 vì thế vẽ tại x = mép trái hộp thân − 4; tầng và thứ tự nhận chỗ giữ như `D/goi-viec-2.md` mục 2.1. Chỗ sau vẽ trước (nằm phía sau) và luôn dùng biến thể B; chỗ trước luôn dùng biến thể A. Ở khung chạm, đầu cuốc của thợ chỗ trước chồng lên mép phiến pha lê (x=316) đúng 1–2 điểm. Thợ chỗ sau đánh vào vách ở lớp sâu hơn: đầu cuốc của họ dừng trước mép phiến 3–4 điểm và chồng lên thợ chỗ trước, chấp nhận; tia lửa của họ vẫn tại (316, chân − 6).
- Đèn mũ: lúc tải, tìm sẵn toạ độ điểm mã `H` trong từng khung; nguồn `headlamp` đặt tại đúng điểm đó của khung đang vẽ. Bỏ `dx`, `up` khỏi `CONFIG.lights.headlamp`.
- Điểm chạm của nhát cuốc (tia lửa, mảnh quặng) giữ nguyên (316, chân − 6); KHÔNG đổi `CONFIG.miner.hitUp`.

## 5. Tích hợp và trang xem hoạt cảnh

- Thay toàn bộ sprite nhân vật hiện có trong `D/src/sprites.txt` bằng bộ mới; xoá sprite nhân vật cũ không còn dùng. Cập nhật `rimMasks`, `actors()`, `spritePNG('carrier')`, `spritePNG('miner')` (khung đầu của `carrier_idle`, `miner_ready`).
- Thêm móc `__demo.spriteRows(name)`: trả mảng khung, mỗi khung là mảng chuỗi mã, cho mọi sprite nhân vật ở mục 3 và 4.
- Trang "Xem bảng sprite": thêm một hàng trên cùng phát động 9 hoạt cảnh ở ×8 theo đúng thời lượng trong `CONFIG.anim` (thợ khuân: idle, walk, carry kèm khay, lift kèm khay, lower, turn; thợ đào: ready, swing, stagger), cạnh mỗi cái là dải các khung tĩnh ×4. Khi trang này đang mở, nó tự chạy một vòng `requestAnimationFrame` riêng theo đồng hồ thật (`performance.now()`), kể cả khi có `?paused=1`; đóng trang thì dừng vòng đó.
- Mô phỏng không đổi: trước khi sửa, chạy bản hiện tại với `?paused=1&t=60` và ghi `state` (crystals, rubies, depth, wallHp, pile) vào `D/evidence/nv/baseline.json`; sau khi sửa, cùng phép chạy phải cho đúng các số đó.

## 6. Tiêu chí nghiệm thu và bằng chứng

Sửa `D/evidence/check.py` (giữ 13 tiêu chí hiện có đều đạt; tiêu chí 8 đo `carrier_idle`, `miner_ready`, lò rèn, `rock`) và thêm, in ĐẠT/KHÔNG ĐẠT kèm số đo:
N1. Cỡ: mọi khung thợ khuân là 8×12; mọi khung thợ đào là 16×16 với hộp bao của các điểm mã áo, da, quần nằm trong cột 2–13.
N2. Giữ mũ: gọi "khối mũ" là tập điểm mã mũ (`u`,`v` với thợ khuân; `x`,`y`,`H` với thợ đào) nằm trong 6 hàng trên của hộp thân ở khung 0 của `carrier_idle` hoặc `miner_ready`. Với mọi khung của mọi hoạt cảnh (trừ `carrier_turn`), tồn tại một phép dời (dx, dy), mỗi trục không quá 2 điểm, sao cho mọi điểm của khối mũ xuất hiện đúng mã tại vị trí đã dời. Đo trên biến thể A.
N3. Người bê không to hơn người đi: với k = 0..3, `carrier_carry[k]` khác `carrier_walk[k]` không quá 8 điểm, và hộp bao điểm không trong suốt có cùng bề ngang, bề cao lệch không quá 1 điểm.
N4. Số màu: thân người của mỗi nhân vật không quá 8 màu (thợ đào: không tính các mã cuốc `t`, `w` và cán `h`); viền hình bóng chỉ một màu `o`.
N5. Nhún: `carrier_walk` có đúng 2 mức cao của đỉnh đầu, lệch nhau 1 điểm; chân chạm hàng dưới cùng ở 2 khung chạm đất.
N6. Mô phỏng không đổi: `state` tại `?paused=1&t=60` trùng `D/evidence/nv/baseline.json`.
N7. Thợ sau khác thợ trước: sau khi mua đủ nâng cấp, `actors().miners` có 4 thợ `variant: 'A'`, `slot: 'front'` tại x=306 và 4 thợ `variant: 'B'`, `slot: 'back'` tại x=302; `x` là mép trái hộp thân; thêm cả trường `tier` (0–3).
N8. `pxtool motion` trên `carrier_walk` và `miner_swing` (xuất sprite sheet PNG từ `spriteRows`): ghi số đo nhún và % điểm đổi vào báo cáo (chỉ ghi số, không có ngưỡng). Trước khi dùng, chạy `python3 B/scripts/pxtool.py -h` và `-h` của từng lệnh con để lấy đúng cú pháp.
N9. Trang bảng sprite: sau `showSheet(true)` với `?paused=1`, chụp hai ảnh cách nhau 400 ms; vùng hàng hoạt cảnh của hai ảnh khác nhau (chứng tỏ đang phát động). Lưu ảnh đầu vào `D/evidence/nv/bang-sprite-dong.png`.

Bằng chứng lưu vào `D/evidence/nv/`:
- `so-sanh-nhan-vat.png`: ba cột v1, đợt 2, mới; ba hàng: thợ khuân đi khung 0, thợ khuân bê khung 0 kèm khay, thợ đào khung đứng; phóng ×12, nền `#12142a`. Lấy hình đợt 2 từ `D/src/sprites.txt` TRƯỚC khi xoá.
- `bang-khung.png`: mọi khung của 9 hoạt cảnh, ×8, xếp theo hàng.
- `onion-walk.png`, `onion-carry.png`, `onion-swing.png`: từ `pxtool strip --onion`.
- GIF ×8 đúng thời lượng: `carrier_idle.gif`, `carrier_walk.gif`, `carrier_carry.gif` (kèm khay), `carrier_lift.gif`, `miner_ready.gif`, `miner_swing.gif`, `miner_stagger.gif` (từ `pxtool anim --ms` hoặc PIL).
- `canh-1x.png` và `canh-3x.png`: cảnh game `?t=20` sau khi mua đủ nâng cấp, tắt ánh sáng; `canh-nhan-vat-12x.png`: cắt vùng có cả thợ khuân đang đi và đang bê, phóng ×12.

Người chấm cuối là điều phối và chủ studio, xem `so-sanh-nhan-vat.png`, các GIF và trang bảng sprite. Mức tự soát tối thiểu bằng mắt (dùng công cụ Read để nhìn ảnh; với GIF thì xem `bang-khung.png` và ảnh onion), sửa tối đa 3 vòng cho mỗi nhân vật:
(a) ở cỡ thật (×1) nhận ra ngay người, hướng mặt, đang làm gì;
(b) cột "mới" trong `so-sanh-nhan-vat.png` gọn và rõ hơn cả v1 lẫn đợt 2; nếu khung nào không hơn v1 thì vẽ lại, không nộp;
(c) người bê và người đi cùng cỡ, cùng dáng;
(d) bước đi không trượt chân, không teo chân; tay có vung;
(e) nhát cuốc có lấy đà, có vệt, có nảy; thân không đổi cỡ;
(f) không khe hở vô lý giữa tay và thân, không điểm lẻ ngoài mắt và đèn;
(g) trong cảnh game, 8 thợ đào và 8 thợ khuân vẫn tách được từng người.

Hiệu năng: không ảnh hưởng (số sprite vẽ mỗi khung không đổi); tiêu chí 7 và 12 hiện có vẫn phải đạt.

## 7. Ngoài phạm vi

Ánh sáng, nền, lò, máy bắn đá, giàn giáo, UI, luật chơi, cân bằng, nhân vật mới, âm thanh.

## 8. Phụ thuộc

Không.

## 9. Báo cáo khi xong (tối đa 300 từ)

Kết quả từng dòng của `check.py`; số đo pxtool (`analyze`, `motion`); đường dẫn bằng chứng; chỗ nào làm khác file này và lý do; các điểm hình còn yếu (nói thẳng, theo từng hoạt cảnh); điều gì đã chạy kiểm thật và điều gì chưa. Cập nhật Backlog và Nhật ký quyết định trong `D/GAME_STATE.md` (ngày 8/12/2026). Không gọi thêm agent khác.

Từ dùng: "hộp thân" = hình chữ nhật 8×12 chứa trọn thân người không kể dụng cụ; "khối mũ" = xem N2; "lượt về" = quãng đi từ băng chuyền về đống (trạng thái `toPile`); "mã" = ký tự màu trong `pal.json`; "bước mô phỏng" = 1/60 giây; "làn" = độ lệch dọc 1 điểm khi vẽ để tách hai hàng thợ khuân.
