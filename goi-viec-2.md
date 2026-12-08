# Gói việc đợt 2: Nâng hình ảnh demo "Mỏ pha lê"

Loại: Hình-Cảm giác (kèm vài tiêu chí Logic và UI ghi riêng ở mục 9)

## 1. Mục đích và nguồn

Demo v1 đã chạy và chủ studio muốn phát triển tiếp, bước đầu là nâng hình ảnh. Đợt này KHÔNG thêm luật chơi, không đổi con số cân bằng, không đổi bố cục UI. Chỉ làm cảnh đẹp hơn, dày hơn và sửa các điểm hình yếu của v1.

Thư mục dự án `D` = `/home/claude/crystal-mine`. Đọc trước khi sửa:
- `D/goi-viec.md`: đặc tả v1 (lưới 384×216, bảng màu, ánh sáng theo bậc, luật chơi, danh sách cấm). Mọi ràng buộc ở đó vẫn giữ, trừ chỗ file này ghi đè.
- `D/src/game.js` (mã game, `CONFIG` ở đầu), `D/src/sprites.txt` (bản đồ chất liệu, định dạng `@tên`, `#frame`, `e=` là các mã tự phát sáng), `D/src/pal.json`, `D/src/build.py` (ghép thành `D/index.html`), `D/evidence/check.py` (bộ kiểm 8 tiêu chí).
- Ảnh v1 để so: `D/evidence/v1/01-sang-3x.png`, `D/evidence/v1/02-toi-3x.png`, `D/evidence/v1/04-sau-nang-cap.png`.
- Skill (thư mục `B` = `/root/.claude/skills/synced/5b367f43-4674-4c7a-ac19-74316ca9b323_615aad26-cd8c-45c7-838a-f1790338156a`): `B/pixel-art-sprites/SKILL.md` và trong `B/pixel-art-sprites/references/`: `fundamentals.md`, `color.md`, `case-studies.md`, `characters.md`, `environment.md`, `structures.md`, `materials.md`, `animation.md`; `B/game-feel/SKILL.md`. Công cụ đo: `B/pixel-art-sprites/scripts/pxtool.py`.

Điểm yếu của v1 phải hết sau đợt này: (1) thợ đào dính thành một cụm, cuốc tạo vệt ngang; (2) máy bắn đá chìm trong vùng tối; (3) cảnh thưa, khoảng giữa và nền trống; (4) bánh răng 7×7 khó đọc, vết nứt mờ, đá vách giống đá cuội; (5) nhân vật đọc được vai trò nhưng giống hệt nhau, chưa có nét riêng.

Chuẩn hiện hành là `CONFIG` trong `D/src/game.js` (môi trường `#464c7c`, lửa lò r=100, vách r 84/88, có quầng `haze` 0,24, có nguồn `actor`): chỗ nào khác với `D/goi-viec.md` thì theo `game.js`. Bảng màu hiện có 35 màu.

Cách làm việc: sửa trong `D/src/`, dựng lại bằng `python3 D/src/build.py`. Sản phẩm vẫn là một file `D/index.html` dưới 200 KB. Mọi con số mới nằm trong `CONFIG` của `D/src/game.js`.

## 2. Việc P1 (bắt buộc, làm theo thứ tự)

### 2.1 Giàn giáo và chia tầng thợ đào
- Thêm sprite `scaffold` 28×80 đặt tại x 288–315, y 64–143. Trong thứ tự vẽ, giàn được vẽ trước thợ đào, tức giàn nằm phía sau và thợ che lên giàn. Gỗ dùng mã `g`, `h`, viền `o`. Gồm 3 sàn ván dày 2 điểm có mặt trên tại y=120, 96, 72; cột dày 2 điểm; giằng chéo; một thang ở x 289–294 chạy từ đất lên sàn trên cùng.
- Thợ đào đứng ở 4 tầng, chân tại y = 143 (đất), 119, 95, 71. Mỗi tầng 2 chỗ: chỗ trước mép trái sprite x=306, chỗ sau x=300. Thợ thứ i (từ 0) nhận chỗ theo thứ tự: trước tầng 0, trước tầng 1, trước tầng 2, trước tầng 3, sau tầng 0, sau tầng 1, sau tầng 2, sau tầng 3. Thay cho `baseX`/`spacing` của v1.
- Lệch pha chu kỳ của thợ i = `(i × 0,37 mod 1) × chu kỳ` để cuốc không cùng giơ.
- Tia lửa và chớp va chạm của mỗi nhát cuốc xuất phát tại (316, chân − 6) của đúng thợ đó. Cách sinh quặng giữ như code hiện có (cộng dồn sát thương, đủ ngưỡng thì sinh quặng); mảnh quặng xuất phát tại điểm chạm của cú đánh làm vượt ngưỡng: nhát cuốc thì tại (316, chân − 6) của thợ đó, đạn thì tại điểm đạn trúng. Mảnh rơi xuống đất (y=143) rồi mới cộng vào kho quặng chân vách như code hiện có.
- Khi vỡ vách, thợ lùi 6 điểm trên chính tầng của mình.

### 2.2 Đèn mũ và đèn lồng
- Mỗi thợ đào có nguồn sáng "headlamp": tâm (x thợ + 5, chân − 9), r=9, màu `#f2c860`. Bỏ nguồn sáng nhóm thợ đào của v1 (`actor` chỉ còn dùng cho thợ khuân). Trên sprite thợ đào có 1 điểm đèn mã `H` thuộc lớp tự phát sáng: ở vành mũ với thợ mũ đỏ, ở hàng trán (đèn đeo trán) với thợ đầu trần.
- Hai cột đèn lồng (sprite `lantern`, tối đa 9×26: cột gỗ 2 điểm, tay đòn, đèn 5×6 có kính mã `H`, `I` tự phát sáng), đáy cột ở y=143, vẽ sau nhân vật: cột A có tâm đèn tại (133,124), cột B có tâm đèn tại (245,124).
- Nguồn sáng "lantern" tại tâm đèn: màu `#f2c860`, r đổi 29/30/31 mỗi 300 ms.

### 2.3 Nền hang (thay nền đen phẳng của v1)
Vẽ vào lớp nền tĩnh, thứ tự từ xa đến gần:
1. Vách hang sau: tô mã `1` toàn vùng y 0–143; thêm các vỉa đá mã `2` dạng dải ngang dài 20–60 điểm, dày 1–2 điểm, tổng diện tích mã `2` từ 6% đến 12% vùng nền; phải có những khoảng phẳng rộng ít nhất 40×20 không có chi tiết.
2. Trần: dải mã `o` tại y 0–13 có mép dưới gồ ghề, cộng nhũ đá (dùng lại `stal`, `stal2` đổi sang mã `o`).
3. Cửa hầm có khung gỗ: lỗ mã `o` hình vòm tại x 104–124, y 112–143, khung gỗ `g`/`h` dày 2 điểm quanh mép.
4. Hốc hang xa: mảng mã `o` bo góc tại x 214–232, y 60–80, không khung.
5. Năm cụm pha lê mọc trên vách sau, mỗi cụm cao 4–6 điểm, rộng 3–6 điểm, mã `b`, `c`, đỉnh mã `d` tự phát sáng, tại tâm (70,40), (160,24), (120,72), (236,50), (270,30). Mỗi cụm có nguồn sáng "bgcrystal" r=8, màu `#1670a0`, tĩnh. Các điểm mã `d` của 5 cụm vẽ sẵn vào một canvas riêng 384×144 và mỗi khung đưa canvas đó vào danh sách tự phát sáng tại (0,0).
6. Gò đá sát đất (`ridge`, `ridge2` của v1) đổi sang mã `o` có 1 hàng mép trên mã `2`.

### 2.4 Vẽ lại các sprite yếu
- `rock` (48×144): bỏ kiểu đá cuội. Vẽ các mảng đá góc cạnh, mỗi mảng tối thiểu 8×6 điểm, 3 bậc sáng `2`, `3`, `4`; ranh giới giữa các mảng dùng bậc tối hơn của đá, không dùng `o`; mạch pha lê `c`, `d` chạy theo khe giữa các mảng. Điểm lẻ dưới 1,5% (đo bằng pxtool).
- `cracks` (3 khung 20×144): giữ cách code hiện có là vẽ chồng các khung đã mở, nên mỗi khung là một lớp chỉ chứa nét mới của mức đó. Mỗi nét nứt gồm lõi mã `o` dày 1 điểm, kèm 1 điểm mã `e` ở phía dưới-phải; mỗi khung có ít nhất 2 nét dài từ 14 điểm trở lên. Thêm `e=e` vào dòng `@cracks` để điểm mã `e` tự phát sáng.
- Bánh răng: xoá `gear7` khỏi `sprites.txt`, khỏi hàm vẽ cảnh, bảng sprite và `spritePNG`. Bánh răng thứ hai dùng lại 4 khung `gear9` phát theo thứ tự ngược (quay ngược chiều), đặt gần vị trí `gear7` cũ sao cho ô bao 9×9 của hai bánh chồng nhau đúng 1 cột điểm và cả hai nằm trọn trong sprite lò.
- Thợ khuân: vẽ lại, tối đa 8×11 (khay giữ 7×4 hoặc 8×4). Khi mang khay, hai tay giơ chạm đáy khay. Hai biến thể xen kẽ theo chỉ số thợ: mũ trùm xanh (`u`, `v`) và mũ thép (`s`, `t`). Thêm tư thế đứng chờ 2 khung, 400 ms mỗi khung, nhún 1 điểm (dùng khi đống rỗng và khi đang lấy hàng).
- Thợ đào: vẽ lại, tối đa 10×12 kể cả cuốc (mép trái vẫn theo mục 2.1). Hai biến thể xen kẽ: mũ đỏ, và đầu trần có râu (`g`, `h`). Khung bổ có vệt cuốc 2–3 điểm mã `w`.
- Mọi nhân vật: có 1 hàng da với 1 điểm mắt tối; viền ngoài `o`; đo pxtool và ghi số màu, % điểm lẻ vào báo cáo.

### 2.5 Viền sáng trên nhân vật
- Với mỗi khung của thợ khuân, thợ đào, khay và máy bắn đá, tính sẵn 2 mặt nạ viền (trái, phải): trên mỗi hàng thuộc 60% phía trên của sprite, lấy điểm không trong suốt, không phải `o`, đầu tiên tính từ phía đó.
- Mặt nạ tính trên ảnh đúng như sẽ vẽ (khung lật ngang thì tính trên ảnh đã lật).
- Lúc vẽ: nguồn gần nhất theo trục x trong ba nguồn lửa lò (x=30), đống (x=190), vách (x=326); nếu cách tâm nhân vật không quá 70 điểm thì vẽ mặt nạ phía hướng về nguồn đó bằng màu `q` (lửa) hoặc `d` (đống, vách) trong lớp tự phát sáng. Xa hơn 70 thì không vẽ.
- Tắt ánh sáng thì không vẽ viền sáng.

### 2.6 Hạt môi trường và lấp lánh
Mọi hạt nằm trên lưới, toạ độ nguyên, màu trong bảng màu.
- Khói ống khói: 3 sprite 3×3, 5×4, 7×5 dùng mã `3`, `4`, vẽ trong lớp chịu ánh sáng; 500 ms sinh 1 cụm tại miệng ống khói (điểm trên cùng của ống cao nhất, nằm bên trái sprite `furnace`; tự đo từ sprite và ghi vào `CONFIG.furnace.chimney`; cửa lò lấy theo vị trí sprite `fire` đang vẽ), bay lên 10 điểm/giây, trôi phải 2 điểm/giây, sống 3 giây, đổi sprite lớn dần mỗi giây.
- Tàn lửa: 1 điểm mã `H` (nửa đời sau đổi `G`), tự phát sáng; 200 ms sinh 1 hạt, xen kẽ từ cửa lò và miệng ống khói, bay lên 14 điểm/giây, lắc ngang ±1 điểm, sống 1,2 giây.
- Bụi: 24 hạt 1 điểm mã `4` trong lớp chịu ánh sáng (nên rõ trong vùng sáng, gần như mất trong vùng tối), trôi 2–4 điểm/giây theo hướng cố định của từng hạt, ra khỏi vùng y 20–140 hoặc x 0–383 thì vòng lại. Tắt ánh sáng thì không vẽ bụi.
- Lấp lánh: sao 4 cánh mã `e`, 2 khung (3×3 rồi 5×5), 90 ms mỗi khung, tự phát sáng; 700 ms một cái tại vị trí ngẫu nhiên trên đống, 900 ms một cái trên phiến pha lê.
- Vệt bóng trên phiến pha lê: 5 giây một lần, một dải chéo cao 6 điểm trượt từ y=0 xuống y=143 trong 1200 ms; trong dải, màu phiến sáng lên một bậc (`b`→`c`, `c`→`d`, `d`→`e`).
- RNG của hạt dùng dòng RNG riêng (hạt giống 99) để không làm lệch mô phỏng.

## 3. Việc P2 (làm sau khi P1 xong và đã tự xem ảnh)

- UI, giữ nguyên bố cục và toạ độ ô của v1, chỉ soát và sửa từng điểm: icon 9×9 cách đều 2 điểm mọi phía trong ô 13×13; số giá căn giữa theo tâm x của ô (lệch tối đa 0,5 điểm); hai khung UI vát góc 1 điểm và có 1 đường sáng mã `2` sát trong mép trên và mép trái; trong khung tài nguyên, tâm dọc của icon 7×7 và của chữ số trùng nhau.
- `catapult`: vẽ lại 4 khung trong khổ 22×16 (nạp, kéo căng, bật, rỗng), cần ném vẽ tay từng khung, tay cần dày 2 điểm. Thời điểm: "kéo căng" trong 300 ms ngay trước mỗi lần ném; "bật" trong 300 ms sau khi ném (`firedMs`); "rỗng" tới hết nửa đầu chu kỳ; còn lại là "nạp".

## 4. Móc thử thêm vào `window.__demo`

- `actors()`: trả `{ miners: [{x, feetY}], carriers: [{x}] }`.
- `lights()`: trả mảng `{x, y, r, c, kind}`, `kind` thuộc: `fire, wall, pile, ruby, carry, bullet, muzzle, impact, actor, headlamp, lantern, bgcrystal`.
- `spritePNG('background')`: trả data URL PNG của lớp nền tĩnh cắt vùng y 0–143 (384×144), chụp trước khi vẽ đất, giàn giáo và cột đèn.
- `uiLayout()`: trả `{ nodes: [{id, box:[x,y,w,h], icon:[x,y,w,h], cost:[x,y,w,h] hoặc null}], res: [{icon:[x,y,w,h], text:[x,y,w,h]}] }`. Với ô I, hộp `cost` gồm cả chấm ruby và số.

## 5. Tiêu chí nghiệm thu và bằng chứng

Sửa `D/evidence/check.py` để lưu ảnh vào `D/evidence/v2/` và in ĐẠT/KHÔNG ĐẠT kèm số đo cho từng dòng:
1–8. Tám tiêu chí của v1 vẫn đạt. Riêng tiêu chí 3: bảng màu được thêm tối đa 3 màu mới (ghi vào `pal.json` và báo cáo lý do), tức tối đa 38 màu khi tắt sáng (hiện có 35). Tiêu chí 8 đo thêm `rock`: điểm lẻ dưới 1,5%.
9. Sau khi mua đủ 9 ô lên cấp 5: `actors().miners` có 8 thợ, 4 giá trị `feetY` khác nhau (143, 119, 95, 71), mỗi tầng đúng 2 thợ.
10. `lights()` lúc `?t=20`: đúng 2 nguồn `lantern`, 5 nguồn `bgcrystal`, số nguồn `headlamp` bằng `minerCount`, không còn nguồn `actor` nào nằm ở x > 280.
11. `uiLayout()`: với cả 9 ô, icon cách mép ô đúng 2 điểm cả bốn phía; tâm x của số giá lệch tâm x của ô không quá 0,5; với 3 dòng tài nguyên, tâm y của icon và chữ số lệch không quá 0,5.
12. Thời gian một khung trung bình vẫn ≤ 4 ms qua 600 khung, đo sau khi mua đủ nâng cấp.
13. Vùng nền: trên ảnh `spritePNG('background')` (384×144), tỉ lệ điểm có màu của mã `2` nằm trong khoảng 6%–12%, và màu chiếm nhiều nhất là màu của mã `1`.

Ảnh lưu vào `D/evidence/v2/`: `01-sang-3x.png` (`?t=20`, có sáng, ×3), `02-toi-3x.png` (tắt sáng), `03-bang-sprite.png`, `04-sau-nang-cap.png` (cùng điều kiện v1: mua mỗi ô 2 cấp rồi chạy thêm 20 giây), `05-1x.png`, `06-day-nang-cap.png` (mua đủ 9 ô cấp 5 rồi chạy thêm 20 giây, ×3), và `so-sanh.png` (ghép dọc bằng PIL: `D/evidence/v1/04-sau-nang-cap.png` ở trên, ảnh 04 mới ở dưới).

Người chấm cuối là điều phối và chủ studio, xem `so-sanh.png`, `01` và `06`. Mức tự soát tối thiểu bằng mắt trước khi nộp (dùng công cụ Read để nhìn ảnh, sửa tối đa 3 vòng):
(a) trên ảnh `06`: 8 thợ đào tách rời nhau, thấy rõ từng người trên 4 tầng, cuốc không thành vệt ngang;
(b) máy bắn đá và hai cột đèn đọc được ngay ở cỡ thật;
(c) nền có chiều sâu (vách sau, cửa hầm, hốc xa, trần) nhưng nhân vật và vật tương tác vẫn nổi hơn nền;
(d) vẫn đọc được hai vùng sáng lớn ấm (trái) và lạnh (phải), các đèn nhỏ không làm cảnh sáng đều;
(e) đá vách không còn giống đá cuội; vết nứt thấy rõ trên phiến sáng;
(f) hai biến thể thợ khuân và hai biến thể thợ đào phân biệt được ở cỡ thật;
(g) không có chi tiết vụn không rõ là gì; hạt và lấp lánh không làm rối cảnh;
(h) UI: mọi icon và chữ số thẳng hàng, cách đều.

Hiệu năng: xem tiêu chí 12.

## 6. Ngoài phạm vi

Luật chơi mới, đổi con số cân bằng, ô nâng cấp mới, đổi bố cục UI, âm thanh, lưu tiến độ, bố cục dọc cho điện thoại, Unity, bóng đổ, normal map.

## 7. Phụ thuộc

Không.

## 8. Báo cáo khi xong (tối đa 250 từ)

Kết quả từng dòng của `check.py` (ĐẠT/KHÔNG ĐẠT kèm số đo); số liệu pxtool của thợ khuân, thợ đào, lò rèn, `rock`; đường dẫn 7 ảnh; màu đã thêm và lý do; việc P2 nào đã làm, việc nào chưa; các điểm hình còn yếu (nói thẳng); điều gì đã chạy kiểm thật và điều gì chưa. Cập nhật mục Backlog của `D/GAME_STATE.md` (đánh dấu việc đợt 2 và ghi ngày 8/12/2026). Không gọi thêm agent khác.

Từ dùng: "lớp chịu ánh sáng" = vẽ vào `albedo`, bị nhân với ánh sáng; "lớp tự phát sáng" = danh sách vẽ sau bước nhân sáng, giữ nguyên màu; "mã" = ký tự màu trong `pal.json`; "điểm lẻ" = điểm ảnh không có điểm cùng màu nào kề cạnh, theo số đo của `pxtool analyze`; `e=` ở dòng `@tên` trong `sprites.txt` liệt kê các mã thuộc lớp tự phát sáng của sprite đó.
