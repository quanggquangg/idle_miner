# Gói việc: Demo web "Mỏ pha lê" — micro pixel + ánh sáng 2D

Loại: Hình-Cảm giác (kèm phần Logic và UI, tiêu chí ghi riêng bên dưới)

## 1. Mục đích và nguồn

Chủ studio đưa một ảnh concept do AI sinh và muốn xem: cùng cảnh đó, vẽ lại bằng code thành pixel art thật (hết dấu AI), có ánh sáng 2D, chạy được trên web. Đây là bản demo để họ chấm chất lượng hình, không phải game hoàn chỉnh.

- Ảnh tham khảo bố cục (chỉ lấy bố cục và không khí, KHÔNG chép từng điểm): `/mnt/user-data/uploads/104629b0-image.png`
- Không có GDD. Mọi luật chơi và con số nằm trọn trong file này.
- Skill vẽ pixel phải đọc trước khi vẽ (thư mục `S` = `/root/.claude/skills/synced/5b367f43-4674-4c7a-ac19-74316ca9b323_615aad26-cd8c-45c7-838a-f1790338156a/pixel-art-sprites`): `S/SKILL.md`, `S/references/fundamentals.md`, `S/references/color.md`, `S/references/case-studies.md`, `S/references/characters.md`, `S/references/materials.md`, `S/references/animation.md`. Công cụ đo: `S/scripts/pxtool.py`. Mẫu định dạng bản đồ chất liệu: `S/examples/slime.txt`.

Vì sao ảnh gốc lộ dấu AI (đây là thứ bản demo phải sửa): điểm ảnh không cùng một lưới (sprite thô, quầng sáng mịn), số màu không giới hạn, chi tiết vụn không có hình, icon cây nâng cấp lặp lại vô nghĩa, máy móc không rõ chạy thế nào.

## 2. Sản phẩm

- Một file duy nhất: `/home/claude/crystal-mine/index.html` (HTML + CSS + JS thuần, canvas 2D, không thư viện ngoài, không tải gì từ mạng, dưới 200 KB). Bắt đầu bằng `<!DOCTYPE html>`, có `<title>Mỏ pha lê — demo micro pixel</title>`.
- Bằng chứng: thư mục `/home/claude/crystal-mine/evidence/` (mục 9).
- Mọi con số chỉnh được nằm trong một object `CONFIG` ở đầu thẻ `<script>`. Các số trong file này là giá trị khởi đầu của `CONFIG`.

## 3. Khung hình và lưới (bắt buộc)

- Canvas logic 384×216. Vùng cảnh y 0–167. Vùng UI y 168–215. Mặt đất: hàng điểm trên cùng ở y=144, chân nhân vật ở y=143.
- Vẽ mọi thứ vào canvas logic rồi phóng lên màn hình theo hệ số nguyên lớn nhất vừa cửa sổ (tối thiểu 1; cửa sổ hẹp hơn 384 thì cho canvas rộng 100%). CSS `image-rendering: pixelated`, `imageSmoothingEnabled = false`. Nền trang `#0a0b14`, canvas căn giữa.
- Mọi sprite, hạt, tia đạn, ánh sáng, chữ số đều nằm trên lưới 384×216. Tọa độ vẽ luôn làm tròn về số nguyên trong một hàm `blit` chung.
- CẤM trong toàn file (danh sách chính thức là lệnh grep ở tiêu chí 2 mục 9): gradient của canvas, `shadowBlur`, thuộc tính `filter` của canvas hoặc CSS (hàm `Array.filter` thì được), `fillText`, `strokeText`, `.rotate(`, `.arc(`, `.scale(`. Phóng canvas logic ra màn hình chỉ bằng `drawImage` có kích thước đích. Vật xoay (bánh răng, cần máy bắn đá, cuốc) vẽ tay từng khung, không xoay ảnh.

## 4. Bảng màu

Sprite chỉ dùng các màu sau (được đổi tối đa 4 màu nếu ghi lý do trong báo cáo). Viền hình bóng dùng một màu `#0a0b14`.

- Đêm/đá: `#12142a #1d2140 #2c3158 #434a78 #6670a0`
- Pha lê: `#0f3b5c #1670a0 #25a9d0 #5fe0e8 #c8fbf4`
- Đồng/ấm: `#3a1a1c #6e2f22 #a8502a #d98a3a #f2c860`
- Lửa: `#c8321e #f07818 #ffd040 #fff4c0`
- Ruby: `#5a0f24 #a8182c #e8384a #ff9a8a`
- Da: `#e8b890 #b87868`; vải xanh: `#2c4a9a #4a7ad8`; vải đỏ: `#8a2430 #d04838`
- Thép: `#586070 #98a4b0 #dfe8ec`; gỗ: `#5a3a28 #8a5c38`

Sprite định nghĩa bằng bản đồ chất liệu dạng chữ trong JS (mỗi ký tự một mã màu, `.` trong suốt), dựng ra canvas phụ lúc tải. Mỗi chất liệu 2–3 bậc sáng, bóng lệch sắc theo dải trên, không pha đen.

## 5. Bố cục cảnh (tọa độ logic, trái sang phải)

| Vật | Vị trí | Cỡ tối đa | Ghi chú |
|---|---|---|---|
| Lò rèn | x 6–59, đáy y=143 | 54×48 | Nồi đồng, cửa lò có lửa 3 khung (8×8), ống khói, 2 bánh răng (9×9 và 7×7, mỗi cái 4 khung vẽ tay) |
| Trụ súng | trên nóc lò, nòng tại (44, 94) | 14×8 | 2 khung: nghỉ, giật lùi 1 điểm |
| Băng chuyền | từ (100,143) dốc lên (60,128) | 40×16 | Đai chạy 2 khung; pha lê nằm trên đai đi vào lò |
| Đống pha lê | tâm x=190, đáy y=143 | rộng 90, cao 40 | Xem "Đống pha lê" ngay dưới bảng |
| Máy bắn đá | x 250–271, đáy y=143 | 22×16 | 3 khung: nạp, bật, rỗng |
| Thợ đào | thợ thứ i (i từ 0) đứng với mép trái sprite tại x = 306 − 4×i | 9×11 (kể cả cuốc) | Áo đỏ. Được đứng chồng lên nhau thành đám, vẽ từ thợ xa vách đến thợ gần vách; chu kỳ của thợ i lệch pha i×80 ms |
| Vách | x 316–383, y 0–143 | phiến pha lê 20×144 + đá 48×144 | Phiến pha lê: mặt cắt phẳng lớn 3–4 bậc sáng, cạnh chéo cứng. Đá có mạch pha lê. 3 lớp vết nứt theo máu |
| Thợ khuân | đi giữa đống và x=100 | 7×10, khay + pha lê 7×4 trên đầu | Mũ trùm xanh. Được đi xuyên qua nhau; xuất phát cách nhau 1200 ms |
| Nền | toàn cảnh | — | Màu `#0a0b14`, vài mảng đá hang xa bằng `#12142a`/`#1d2140`, có khoảng phẳng lớn, không nhiễu hạt |
| Đất | y 144–167 | tile 16×8 lặp | Dải mặt có cụm đá, bên dưới phẳng tối |

Đống pha lê: `pile.amount` là số pha lê đang nằm trong đống (không giới hạn), `pile.rubies` là số ruby trong đống. Phần nhìn thấy: `fill = min(pile.amount, 300) / 300`; nửa bề rộng `w = 10 + 35×√fill`, cao `h = 6 + 34×√fill` (làm tròn). Lúc tải, sinh sẵn 150 vị trí mảnh bằng RNG hạt giống 7 nằm trong hình tam giác lớn nhất (nửa rộng 45, cao 40), sắp theo khoảng cách tới tâm đáy tăng dần; vẽ `ceil(150×fill)` mảnh đầu tiên, mỗi mảnh là một trong 3 sprite mảnh (3×3, 4×4, 5×5) chọn cố định theo chỉ số. Ruby vẽ tối đa 6 viên tại ô k: x = 190 + (k mod 3 − 1)×5, y = 135 − floor(k/3)×4. Bán kính nguồn sáng đống = `28 + 20×fill` (làm tròn).

Hoạt cảnh nhân vật: đi 4 khung 120 ms/khung, nhún 1 điểm; thợ đào vung cuốc 3 khung: lấy đà 180 ms, bổ 60 ms, thu về 160 ms (thời gian còn lại của chu kỳ đứng nghỉ). Nhân vật chỉ vài chục điểm ảnh: ưu tiên dáng và vai trò đọc được ở cỡ thật (thợ khuân có khay trên đầu, thợ đào có cuốc).

## 6. Ánh sáng (làm đúng trình tự này)

1. `albedo` (384×168): vẽ nền, đất, vật, nhân vật bằng màu gốc, chưa có sáng.
2. `light` (384×168): tô màu môi trường `CONFIG.light.ambient = #2a2e52`, rồi vẽ từng nguồn sáng bằng sprite ánh sáng với `globalCompositeOperation = 'lighter'`.
3. Sprite ánh sáng: đĩa tròn tính theo khoảng cách từng điểm, 4 bậc cường độ 1,0 / 0,6 / 0,3 / 0,12 tại bán kính 0,25r / 0,5r / 0,75r / r (cường độ = alpha của màu nguồn). Trong dải rộng 2 điểm phía ngoài mỗi ranh giới bậc, điểm (x,y) lấy cường độ bậc trong nếu `Bayer4[y mod 4][x mod 4] < 8` (ma trận Bayer 4×4 giá trị 0–15), ngược lại lấy bậc ngoài. Tạo một lần cho mỗi cặp (bán kính, màu) và lưu cache. Nhấp nháy = đổi giữa các bán kính nguyên, không làm mờ dần.
4. Ghép: vẽ `albedo`, phủ `light` bằng `'multiply'`.
5. Lớp tự phát sáng vẽ sau cùng, không bị nhân tối: lõi lửa, mặt sáng của pha lê và ruby, mạch pha lê trong đá, đạn, tia lửa.
6. UI vẽ sau, không chịu ánh sáng.

Nguồn sáng (`CONFIG.lights`):

| Nguồn | Tâm | r | Màu | Động |
|---|---|---|---|---|
| Lửa lò | (30,126) | 70 | `#f07818` | đổi r 66/70/74 mỗi 80–140 ms |
| Vách pha lê | (326,30) (326,75) (326,120) | 60 | `#25a9d0` | r 58/60 mỗi 1200 ms |
| Đống pha lê | tâm đống | 28–48 theo lượng chứa | `#1670a0` | tĩnh |
| Ruby trong đống | vị trí ruby | 14 | `#e8384a` | r 13/14/15 mỗi 400 ms |
| Pha lê đang khuân / trên băng chuyền | theo vật | 9 | `#25a9d0` (ruby: `#e8384a`) | đi theo vật |
| Đạn | theo đạn | 10 | `#ffd040` | — |
| Chớp nòng | (44,94) | 22 | `#fff4c0` | sống 60 ms |
| Chớp va chạm (đạn, cuốc) | điểm chạm | 18 (cuốc: 12) | `#fff4c0` | sống 60 ms |

Ngoài phạm vi ánh sáng: bóng đổ, normal map, bloom mờ.

## 7. Luật chơi (mô phỏng bước cố định 1/60 giây, RNG có hạt giống)

- Bắt đầu: 60 pha lê, 0 ruby, độ sâu 1, 3 thợ đào, 3 thợ khuân.
- Vách: máu `400 × 1,35^(độ sâu−1)`. Vết nứt hiện ở 75% / 50% / 25% máu.
- Thợ đào: chu kỳ 640 ms, mỗi nhát trừ 2 máu, sinh 2 tia lửa + chớp va chạm. Cứ 4 máu bị trừ (từ mọi nguồn) sinh 1 quặng: một mảnh pha lê rơi theo đường đạn đạo xuống chân vách, cộng 1 vào `khoVach`. Mỗi quặng có 2% là ruby.
- Trụ súng: 1400 ms bắn 1 viên, tốc độ 220 điểm/giây, bay thẳng từ nòng tới một điểm trên phiến pha lê (x=316, y ngẫu nhiên 40–110); vẽ bằng đoạn điểm ảnh dài 4 có vệt 3 điểm mờ dần theo bậc màu. Trúng: trừ 6 máu, 4 tia lửa, chớp va chạm.
- Máy bắn đá: 2500 ms một lần, lấy tối đa 10 quặng từ `khoVach` (kho bằng 0 thì bỏ lượt) ném thành một bọc (vẽ bằng sprite mảnh 5×5, là ruby thì dùng sprite ruby) bay cung parabol 900 ms tới tâm đống; chạm đống: cộng vào `pile.amount` / `pile.rubies`, 3 mảnh văng.
- Thợ khuân: tốc độ 26 điểm/giây. Tới mép trái đống, dừng 300 ms lấy tối đa 5 pha lê (hoặc 1 ruby nếu có, ưu tiên ruby), đi tới x=100, đặt lên băng chuyền (đai 20 điểm/giây), quay lại. Đống rỗng thì đứng chờ ở mép đống.
- Vào lò: cộng `số pha lê × giá trị` (giá trị ban đầu 1) hoặc +1 ruby; lửa lò lóe r+10 trong 120 ms; số "+5" hiện bằng font điểm ảnh, bay lên 12 điểm trong 600 ms.
- Vỡ vách (máu ≤ 0): dừng hình 80 ms (mô phỏng không cập nhật, vẫn vẽ; 80 ms này tính vào thời gian của `step`), rung màn 2 điểm trong 300 ms, 30 mảnh văng, +40 quặng thẳng vào đống, độ sâu +1, phiến pha lê mới trượt vào từ phải 20 điểm trong 500 ms, thợ đào lùi 6 điểm và nghỉ 600 ms.

Cây nâng cấp: 9 ô, mỗi ô tối đa 5 cấp, giá cấp kế = `giá gốc × 1,6^cấp hiện tại` (làm tròn). Ô chỉ mở khi ô điều kiện đạt cấp ≥ 1. Bấm (chuột hoặc chạm) vào ô đủ tiền là mua ngay.

| Ô | Icon 9×9 | Điều kiện | Giá gốc | Hiệu ứng mỗi cấp |
|---|---|---|---|---|
| A | cuốc | — | 20 pha lê | sát thương nhát cuốc +1 |
| B | đầu thợ đỏ | A | 40 | +1 thợ đào |
| C | cuốc có vệt | A | 60 | chu kỳ đào ×0,85 |
| D | đầu thợ xanh | B | 30 | +1 thợ khuân |
| E | khay pha lê | D | 50 | sức khuân +2 |
| F | giày | E | 50 | tốc độ khuân ×1,2 |
| G | nòng súng | C | 80 | chu kỳ bắn ×0,8 |
| H | viên đạn | G | 120 | sát thương đạn +4 |
| I | pha lê có sao | F | 2 ruby | giá trị pha lê +0,25 (số pha lê cộng vào được làm tròn xuống, tối thiểu 1) |

## 8. UI (y 168–215, không dùng chữ cái, chỉ icon và chữ số)

- Font điểm ảnh tự vẽ 3×5 cho `0–9 + . K`, màu `#dfe8ec`. Số từ 1000 trở lên hiện dạng `1.2K` (chia 1000, cắt bỏ xuống 1 chữ số thập phân).
- Khung cây nâng cấp: x 4–299, y 170–213, viền 1 điểm `#434a78`, nền `#12142a`. Ô 13×13, icon 9×9 căn giữa ô. Hai hàng: tâm ô y=179 (hàng trên) và y=199 (hàng dưới). Hàng trên, tâm x: A=20, B=52, D=84, E=116, F=148, I=180. Hàng dưới, tâm x: C=52, G=84, H=116. Đường nối 1 điểm màu `#434a78` giữa ô và ô điều kiện, chỉ đi ngang và dọc (A→C: từ mép phải A sang x=36, xuống y=199, sang mép trái C).
- Dưới mỗi ô, cách 1 điểm: giá cấp kế (ô I có chấm đỏ 2×2 trước số). Bên phải trong ô, 5 chấm cấp 1×1 xếp dọc.
- Trạng thái ô: khóa (icon và viền `#2c3158`); mở nhưng thiếu tiền (viền `#434a78`); đủ tiền (viền đổi giữa `#25a9d0` và `#5fe0e8` mỗi 400 ms); đầy cấp (viền `#f2c860`, không hiện giá). Khi mua: nền ô đổi sang `#dfe8ec` trong 80 ms.
- Khung tài nguyên: x 304–379, y 170–213, cùng kiểu viền. Ba dòng tại y=175, 189, 203: icon pha lê 7×7 + số; icon ruby 7×7 + số; icon vách 7×7 + độ sâu. Icon ở x=310, số bắt đầu x=322.
- Dưới canvas (HTML thường, cỡ 12 px, màu `#6670a0`): hai nút "Ánh sáng: bật/tắt" và "Xem bảng sprite", và một dòng "Bấm vào ô nâng cấp để mua". Nút "Xem bảng sprite" hiện toàn bộ sprite phóng ×6 kèm các ô màu của bảng màu, bấm lần nữa để quay lại.

## 9. Tiêu chí nghiệm thu và bằng chứng

Móc thử bắt buộc `window.__demo`:
- `state`: object sống gồm `crystals, rubies, depth, wallHp, wallHpMax, minerCount, carrierCount, pile: {amount, rubies}, levels: {A..I}` (đều là số).
- `step(ms)`: chạy mô phỏng thêm `ms` theo bước 1/60 giây, không vẽ giữa chừng, vẽ một lần khi xong.
- `setLights(bool)`, `showSheet(bool)`: như hai nút dưới canvas.
- `give(crystal, ruby)`: cộng tài nguyên; số âm hoặc không phải số thì bỏ qua.
- `buy(id)`: `id` là chữ `'A'`…`'I'`; trả `true` nếu mua được; khóa, thiếu tiền, đầy cấp hoặc id lạ thì trả `false` và không đổi gì.
- `spritePNG(name)`: trả data URL PNG cỡ 1× của sprite `'carrier'`, `'miner'`, `'furnace'` (khung đầu).
- `logicCanvas`: canvas 384×216.
Hạt giống RNG của mô phỏng: 20261207. Tham số URL `?t=20` chạy trước 20 giây mô phỏng rồi mới hiện.

Logic / kỹ thuật (viết script kiểm tại `/home/claude/crystal-mine/evidence/check.py`, dùng Playwright Python với Chrome có sẵn ở `/usr/bin/google-chrome`, in ĐẠT/KHÔNG ĐẠT từng dòng):
1. Không có lỗi hay cảnh báo trong console khi chạy 60 giây mô phỏng.
2. `grep -c -E 'createRadialGradient|createLinearGradient|shadowBlur|ctx\.filter|filter:|fillText|strokeText|\.rotate\(|\.arc\(|\.scale\(' index.html` trả về 0.
3. Tắt ánh sáng: mọi điểm ảnh của canvas logic (đọc bằng `getImageData`) thuộc bảng màu mục 4; tổng số màu ≤ 36.
4. Bật ánh sáng: canvas logic có ≤ 2500 màu khác nhau (chứng tỏ sáng theo bậc, không chuyển mịn).
5. Sau 60 giây mô phỏng không mua gì: số pha lê > 60, và (độ sâu > 1 hoặc máu vách < máu tối đa).
6. `give(100000, 100)` rồi `buy` đủ 9 ô lên cấp 5: không lỗi; số thợ đào = 8, thợ khuân = 8.
7. Thời gian một khung (cập nhật + vẽ) trung bình ≤ 4 ms trong Chrome headless qua 600 khung.
8. Với 3 sprite chính (thợ khuân, thợ đào, lò rèn): `check.py` lưu PNG từ `spritePNG` vào `evidence/` rồi chạy `pxtool analyze` trên từng ảnh; ghi số màu và % điểm lẻ vào báo cáo (lò rèn dưới 3% điểm lẻ).

Hình (ảnh chụp lưu vào `/home/claude/crystal-mine/evidence/`, tự xem lại từng ảnh trước khi nộp):
- `01-sang-3x.png`: cảnh ở `?t=20`, có ánh sáng, phóng ×3 (1152×648).
- `02-toi-3x.png`: cùng lúc, tắt ánh sáng.
- `03-bang-sprite.png`: màn bảng sprite.
- `04-sau-nang-cap.png`: sau khi mua mỗi ô 2 cấp và chạy thêm 20 giây.
- `05-1x.png`: canvas logic 384×216 nguyên cỡ.

Người chấm cuối cùng là điều phối và chủ studio, xem `01` và `05`; phần dưới là mức tự soát tối thiểu của người làm để không nộp lỗi lộ. Tự soát bằng mắt trên `01` và `05`, sửa tối đa 3 vòng: (a) ở cỡ thật nhận ra ngay lò, băng chuyền, thợ khuân, đống pha lê, máy bắn đá, thợ đào, vách; (b) không có chi tiết vụn không rõ là gì, không có điểm mồ côi ngoài tia lửa; (c) nhân vật và vật tương tác nổi hơn nền; (d) lò sáng ấm bên trái, vách sáng lạnh bên phải, giữa cảnh tối hơn, đọc được hai vùng sáng; (e) chữ số và icon UI thẳng hàng, cách đều, căn giữa ô đúng từng điểm; (f) mỗi icon cây nâng cấp khác nhau và đúng chức năng.

Từ dùng trong file: "micro pixel" = nhân vật cao khoảng 10 điểm ảnh trên lưới 384×216; "quặng" = một đơn vị pha lê vừa rơi khỏi vách; "giá trị" = số pha lê được cộng cho mỗi pha lê đưa vào lò; "Hình-Cảm giác" = loại việc mà kết quả chấm bằng ảnh chụp.

## 10. Ngoài phạm vi

Âm thanh, lưu tiến độ, bố cục dọc riêng cho điện thoại, chữ trong canvas, màn hình khác, Unity, cân bằng dài hạn, tutorial.

## 11. Phụ thuộc

Không. Hiệu năng: xem tiêu chí 7.

## 12. Báo cáo khi xong (tối đa 250 từ)

Kết quả từng dòng của `check.py`; số liệu pxtool; đường dẫn 5 ảnh; màu nào đã đổi so với mục 4 và vì sao; các điểm hình còn yếu (nói thẳng). Không gọi thêm agent khác.
