# Gói việc đợt 3: Ánh sáng tự nhiên, cozy, nhìn lâu không chán

Loại: Hình-Cảm giác (kèm tiêu chí Logic ghi riêng ở mục 7)

## 1. Mục đích và nguồn

Chủ studio nhận xét ánh sáng hiện tại "hơi thô" và muốn nó tự nhiên, đẹp, cozy, nhìn lâu không chán. Đợt này thay cách tính ánh sáng và thêm nhịp sống chậm cho cảnh. KHÔNG thêm luật chơi, không đổi con số cân bằng, không đổi bố cục UI, không vẽ lại sprite ngoài mục 6.

Vì sao đang thô: (1) ánh sáng chỉ có 4 bậc nên hiện vòng tròn đồng tâm; (2) vật sáng đều cả khối, không có mặt hướng sáng và mặt khuất; (3) lửa nhấp nháy bằng cách đổi bán kính nên giật; (4) vùng tối là xanh đen chết, lửa lò ra màu nâu đỏ đục; (5) chớp va chạm trắng gắt; (6) không có gì đổi theo thời gian.

Sau khi xem bản đợt 2, chủ studio nói thêm: ánh sáng bản mới còn rối hơn bản cũ, nhìn nhức mắt. Nguyên nhân: đợt 2 thêm khoảng 15 nguồn nhỏ (đèn mũ, đèn lồng, pha lê nền), mỗi nguồn một bộ vòng bậc có dither chồng lên nhau, cộng chớp cuốc liên tục của 8 thợ. Vì vậy ưu tiên số một của đợt này là ÊM MẮT: ít nguồn nổi bật, chuyển sáng mượt, không nhấp nháy nhanh, không hoạ tiết dither.

Thứ bậc ánh sáng: hai nguồn chính (lửa lò ấm, vách pha lê lạnh); hai đèn lồng là nguồn phụ dịu; mọi nguồn còn lại chỉ là điểm nhấn nhỏ trên bề mặt, không toả quầng trong không khí.

Quyết định đã chốt: ánh sáng mới tính mượt cho từng điểm ảnh trên lưới 384×168, KHÔNG lượng tử, KHÔNG dither. Khi bật sáng, cảnh không còn bó trong 35 màu; sprite gốc và chế độ tắt sáng vẫn đúng 35 màu.

Thư mục dự án `D` = `/home/claude/crystal-mine`. Đọc trước khi sửa:
- `D/goi-viec.md`, `D/goi-viec-2.md`: đặc tả hai đợt trước. Chỗ nào file này ghi khác thì theo file này. Chuẩn con số hiện hành là `CONFIG` trong `D/src/game.js`.
- `D/src/game.js` (đặc biệt: `blit`, `drawScene`, `collectLights`, `lightSprite`, `render`, `emitList`, `rimMasks`, `setLights`, `tick`, object `window.__demo`), `D/src/sprites.txt`, `D/src/pal.json`, `D/src/build.py`, `D/evidence/check.py` (bộ kiểm hiện có 22 tiêu chí: 1–13 và N1–N9; hiện lưu ảnh vào `D/evidence/nv/`). Nhân vật vẽ qua hàm `spr()` và các hàm `carrierPose`, `minerPose`.
- Ảnh hiện tại để so: `D/evidence/v2/01-sang-3x.png`, `D/evidence/v2/06-day-nang-cap.png`.
- Skill (thư mục `B` = `/root/.claude/skills/synced/5b367f43-4674-4c7a-ac19-74316ca9b323_615aad26-cd8c-45c7-838a-f1790338156a`): `B/shader-programming/SKILL.md` (toán suy giảm, rim, không gian màu; áp dụng bằng JS, không dùng WebGL), `B/game-feel/SKILL.md`, `B/pixel-art-sprites/SKILL.md` và `B/pixel-art-sprites/references/color.md`.

Cách làm việc: sửa trong `D/src/`, dựng bằng `python3 D/src/build.py`. Sản phẩm vẫn là một file `D/index.html` dưới 220 KB (sửa ngưỡng cỡ file trong tiêu chí 2 của `check.py` thành 220 KB). Mọi con số mới nằm trong `CONFIG.light2`, `CONFIG.sky`, `CONFIG.ambience` của `D/src/game.js`; các số trong file này là giá trị khởi đầu, được chỉnh trong khoảng ±30% khi tự soát ảnh (ghi số cuối vào báo cáo).

Kỹ thuật bắt buộc: JavaScript thuần với mảng kiểu (`Float32Array`, `Uint8ClampedArray`) và `getImageData`/`putImageData` trên canvas 2D. Không dùng WebGL. Danh sách cấm của đợt 1 (lệnh grep ở tiêu chí 2) vẫn giữ nguyên.

## 1b. Nhân vật

Nhân vật đã được vẽ lại ở gói `D/goi-viec-nhan-vat.md` (làm trước đợt này). Đợt này không sửa sprite nhân vật; chỉ sinh ảnh pháp tuyến cho chúng (mục 3.3) và giữ nguyên mọi hoạt cảnh, làn đi, biến thể.

## 2. Ba chế độ ánh sáng

- `lightMode` có 3 giá trị: `'new'` (mặc định), `'old'` (cách vẽ theo bậc đang có trong `render()` hiện tại, kể cả phần tách nguồn lớn/nhỏ đã sửa tạm; giữ nguyên mã để so sánh), `'off'`.
- Nút dưới canvas đổi vòng: "Ánh sáng: mới" → "Ánh sáng: cũ" → "Ánh sáng: tắt". `setLights(true)` = `'new'`, `setLights(false)` = `'off'`. Thêm `__demo.setLightMode(mode)`.
- Chế độ `'old'` và `'off'` không vẽ: khe trời, đom đóm, bóng chân, quầng bloom. Sự kiện ngẫu nhiên (mục 5.3) vẫn vẽ ở mọi chế độ vì dùng màu trong bảng.

## 3. Ánh sáng mới (P1, làm theo thứ tự)

### 3.1 Đường ống
Mỗi khung, trong vùng cảnh 384×168:
1. `drawScene()` vẽ `albedo` như hiện có. Song song, vẽ bộ đệm pháp tuyến `normalC` (mục 3.3).
2. Lớp tự phát sáng (`emitList`) vẽ vào canvas riêng `emitC` (nền trong suốt) thay vì vẽ thẳng lên canvas logic.
3. Đọc `albedo`, `normalC` bằng `getImageData`. Các bước 3–5 tính trong một bộ đệm số thực `out` (RGB, thang 0–1), đồng thời lưu `Lp` của từng điểm cho `lightProbe`. Với mỗi điểm p tính hệ số sáng RGB:
   `Lp = môiTrường(y) + Σ nguồn [ màu × cường độ(t) × suyGiảm(d/r) × khối(p) ] + kheTrời(p)`
4. Màu ra = `albedo × Lp`, rồi nén vùng sáng: mỗi kênh `v = v / (1 + 0,35 × v)` × 1,35 (v tính theo thang 0–1).
4b. Nâng vùng tối ngả tím: mỗi kênh `v = v + (1 − v) × nâng`, với `nâng` = 0,020 (đỏ), 0,016 (lục), 0,040 (lam).
5. Cộng quầng trong không khí: `Σ nguồn [ màu × cường độ × suyGiảm(d/r)² ] × haze`, `haze = 0,10`, chỉ tính cho các kind `fire`, `wall`, `lantern`, `pile` (và khe trời ở mục 4). Các kind khác không toả quầng.
6. Kẹp `out` về 0–1, `putImageData` vào canvas làm việc `litC`; vẽ `emitC` lên `litC` (source-over), rồi cộng bloom (mục 3.5).
7. Không lượng tử, không dither: kết quả 8 bit của `litC` dùng thẳng.
8. Rung màn (`shakeOffset`) áp dụng khi chép kết quả sang canvas logic. UI vẽ sau cùng, không qua các bước trên.

- `suyGiảm(u) = (1 − u²)²` với u < 1, ngoài ra bằng 0. Ở chế độ `'new'` bán kính mỗi nguồn cố định: fire r=100 (không dùng `rs`, `flashR`), wall r=88, lantern r=30, ruby r=14; riêng pile vẫn theo cỡ đống (`28 + 20×fill`) và tính trực tiếp mỗi khung, không dùng bản đồ tính sẵn. Chế độ `'old'` giữ nguyên cách cũ.
- `môiTrường(y)`: nội suy tuyến tính theo y từ `#2e2850` (y=0) đến `#484a78` (y=167).
- Chỉ tính mỗi nguồn trong ô bao của nó. "Ô bao" = hình vuông cạnh 2r+1 quanh tâm nguồn. Nguồn có tâm và bán kính không đổi (lửa, vách, pha lê nền): tính sẵn bản đồ `suyGiảm` một lần, mỗi khung chỉ nhân với cường độ. Đèn lồng có tâm lệch −1/0/+1 nên tính trực tiếp.

### 3.2 Nguồn sáng: màu, cường độ, nhịp
Giữ nguyên vị trí và bán kính trong `CONFIG.lights`. Trong mọi công thức, t = `sim.t / 1000` (giây). `collectLights()` trả thêm trường cường độ `i`; riêng nguồn `fire` trả thêm `base` là cường độ chưa nhân hệ số lóe. "Lò lóe" = khoảng `sim.fireFlash > 0` sau khi pha lê vào lò. Bảng mới (`CONFIG.light2.sources`):

| kind | Màu | Cường độ theo thời gian t (giây mô phỏng) |
|---|---|---|
| fire | `#ffb060` | `1,1 × (1 + 0,05 × n(1,1t) + 0,02 × n(3,1t))`; khi lò lóe: nhân thêm `1 + 0,10 × sin(π × tuổi/300)` trong 300 ms (lên rồi xuống mượt) |
| wall (3 nguồn, k=0..2) | `#8fdcf0` | `1 + 0,06 × sin(2πt/9 + 2k)` |
| pile | `#3aa0d8` | `0,8` |
| ruby | `#ff6070` | `0,8 × (1 + 0,10 × sin(2πt/2,4))` |
| lantern (j=0,1) | `#ffd890` | `0,7 × (1 + 0,03 × n(1,3t + 10j))`; tâm x lệch `round(sin(2πt/3,2 + 2j))` điểm, sprite đèn lệch theo |
| headlamp | `#ffd890` | `0,45`, bán kính 7 |
| actor | `#9098c0` | `0,5` |
| bgcrystal (m=0..4) | `#3aa0d8` | `0,4 × (1 + 0,25 × sin(2πt/Tm))`, `Tm` = 6; 7,5; 8,5; 9,5; 11 giây |
| carry | như `CONFIG.lights.carry` | `0,5` |
| bullet | `#ffd890` | `0,5` |
| muzzle, impact của đạn | `#ffe0a0` | bắt đầu `0,4`, giảm về 0 trong 160 ms theo `(1 − tuổi/160)²` |
| impact của nhát cuốc | — | ở chế độ `'new'` KHÔNG tạo nguồn sáng (chỉ còn tia lửa là điểm tự phát sáng); chế độ `'old'` giữ như cũ |

`n(x)` = nhiễu giá trị mượt 1 chiều, trả về khoảng [−1, 1]: bảng 256 giá trị ngẫu nhiên sinh một lần bằng RNG hạt giống 31, lấy tại chỉ số `floor(x) mod 256` và kế tiếp, nội suy smoothstep theo phần lẻ của x.

### 3.3 Khối theo hướng sáng
- Lúc tải, mỗi sprite sinh thêm ảnh pháp tuyến cùng cỡ: với mỗi điểm không trong suốt, `(nx, ny)` = hướng từ chính nó tới tâm khối lượng của các điểm trong suốt nằm trong ô 5×5 quanh nó (pháp tuyến chỉ ra ngoài: mép trái của vật có nx < 0), chuẩn hoá; ô ngoài biên sprite tính là trong suốt; không có điểm trong suốt nào trong ô 5×5, hoặc vector bằng 0, thì `(0, 0)`. Khung lật ngang sinh ảnh pháp tuyến từ ảnh đã lật. Mã hoá `R = 128 + 127×nx`, `G = 128 + 127×ny`, `B = 255`, alpha 255.
- `normalC` (384×168). Lớp nền tĩnh có canvas pháp tuyến song song `staticNrm`: phẳng `(0,0)` ở vách sau, trần, cửa hầm, đất; còn sprite có khối được vẽ vào lớp nền tĩnh (giàn giáo, cột đèn nếu nằm trong lớp tĩnh) thì vẽ ảnh pháp tuyến của nó vào `staticNrm` lúc dựng lớp tĩnh. Đầu mỗi khung chép `staticNrm` vào `normalC`. Mọi lệnh `blit` sprite vào `albedo` đồng thời vẽ ảnh pháp tuyến của sprite đó vào `normalC` tại cùng toạ độ; các lệnh `fillRect` và hạt 1 điểm giữ phẳng. Đống pha lê là canvas sinh bằng code: mỗi lần sinh lại canvas đống thì sinh luôn ảnh pháp tuyến của nó bằng cùng thuật toán. Lò rèn, giàn giáo, cột đèn, đống pha lê, máy bắn đá, nhân vật, khay, phiến pha lê, đá vách có pháp tuyến.
- `khối(p) = clamp(1 + 0,6 × (nx × dx + ny × dy), 0,45, 1,6)`, với `(dx, dy)` là hướng đơn vị từ p tới tâm nguồn. Điểm phẳng cho 1.
- Bỏ viền sáng `rimMasks` ở chế độ `'new'` (giữ cho `'old'`).

### 3.4 Bóng chân
Chế độ `'new'`: dưới mỗi thợ khuân, thợ đào đứng trên đất, máy bắn đá và chân hai cột đèn, vẽ vào `albedo` một dải 1 điểm tại y=144, rộng bằng bề ngang sprite trừ 2, màu mã `1`. Thợ trên giàn giáo: dải tương tự tại hàng y = chân + 1 (mặt ván), màu mã `o`. Bóng chân vẽ sau lớp nền tĩnh và trước nhân vật.

### 3.5 Bloom
Vẽ `emitC` thu nhỏ vào canvas 96×42 với `imageSmoothingEnabled = true`, rồi vẽ canvas đó phóng lại 384×168 (cũng bật smoothing) vào bước 6 với `globalCompositeOperation = 'lighter'`, `globalAlpha = 0,25`. Đây là chỗ duy nhất được bật smoothing; kết quả vẫn nằm trên lưới 384×168.

## 4. Khe trời và vòng ngày đêm (P1)

- Khe nứt trên trần: sprite mới `skycrack` 9×3 tại x 196–204, y 11–13, do người thực thi vẽ (một khe hở mép gồ ghề, ít nhất 15 trong 27 điểm là lỗ hở). Chế độ `'new'`: tô bằng màu trời hiện tại (tự phát sáng). Chế độ khác: mã `5`.
- Luồng sáng: hình thang có cạnh trên x 196–204 tại y=14 và cạnh dưới x 176–200 tại y=143. Trọng số `w(p)` = 1 bên trong, giảm tuyến tính về 0 trong 4 điểm sát hai mép trái phải, bằng 0 bên ngoài. `kheTrời(p) = màuTrời × cườngĐộTrời × 0,5 × w(p)`, và cộng thêm vào quầng không khí ở bước 5 đúng `màuTrời × cườngĐộTrời × 0,18 × w(p)` (0,18 là hệ số cuối, không nhân thêm `haze`).
- Vòng 240 giây theo giờ mô phỏng (`CONFIG.sky`), nội suy tuyến tính giữa các mốc và vòng lại: 0 s bình minh `#ffb4a0` cường độ 0,6; 60 s ban ngày `#fff2d8` cường độ 1,0; 120 s hoàng hôn `#ff9860` cường độ 0,7; 180 s đêm trăng `#8fa8ff` cường độ 0,45. Demo bắt đầu tại mốc 40 s.
- Bụi (24 hạt đã có) không đổi cách vẽ; nằm trong luồng sáng thì tự sáng lên vì thuộc lớp chịu ánh sáng. Thêm 10 hạt bụi chỉ sinh trong hình thang luồng sáng, rơi xuống 3 điểm/giây, ra khỏi hình thang thì sinh lại ở cạnh trên.

## 5. Nhịp sống của cảnh (P1)

### 5.1 Đom đóm
6 con, chỉ ở chế độ `'new'`. Mỗi con 1 điểm mã `r` tự phát sáng kèm nguồn sáng kind `firefly`, r=5, màu `#ffd890`. Nhà của 3 con đầu là (133,112), 3 con sau là (245,112). Vị trí con q: `x = nhà.x + 10 × sin(t/3,1 + q)`, `y = nhà.y + 6 × sin(t/2,3 + 2q)`, làm tròn. Cường độ: `0,5 × max(0, sin(2πt/4,8 + q))`; khi cường độ bằng 0 thì không vẽ điểm.

### 5.2 Giảm gắt
Sprite `flash` và `muzzle` vẽ như cũ; độ gắt giảm nhờ cường độ và thời gian tắt dần ở mục 3.2. Rung màn khi vỡ vách giữ nguyên.

### 5.3 Sự kiện nhỏ ngẫu nhiên
Dùng dòng RNG hạt giống 99 đã có cho hạt môi trường. Sau mỗi khoảng ngẫu nhiên 25–60 giây chọn đều 1 trong 4 sự kiện; `__demo.fireEvent(name)` kích ngay, trả `true`, tên lạ trả `false`:
- `'drip'`: giọt nước 1 điểm mã `d` (lớp tự phát sáng) rơi từ đầu một nhũ đá (chọn 1 trong 3 đầu nhũ, toạ độ tự đo từ lớp nền và ghi vào `CONFIG.ambience.dripTips`), gia tốc 200 điểm/giây²; chạm y=143: sao lấp lánh 3×3 trong 180 ms và nguồn sáng kind `impact` r=6 cường độ 0,5.
- `'bat'`: sprite mới `bat` 5×3 do người thực thi vẽ, 2 khung (cánh lên, cánh xuống) 120 ms mỗi khung, mã `o` và `3`; bay ngang từ một mép sang mép kia (chiều chọn bằng RNG) ở độ cao ngẫu nhiên y 24–50, tốc độ 40 điểm/giây, nhấp nhô ±3 điểm theo sin chu kỳ 1,2 giây; vẽ vào lớp chịu ánh sáng.
- `'embers'`: 8 tàn lửa bật từ miệng ống khói trong 400 ms (dùng hạt tàn lửa đã có).
- `'glint'`: sprite mới `glint7` do người thực thi vẽ (sao 4 cánh 7×7 mã `e`, 2 khung 120 ms, lớp tự phát sáng), tại điểm ngẫu nhiên trên phiến pha lê; cường độ 3 nguồn `wall` ×1,10 trong 300 ms.

## 6. Sửa nhỏ tồn từ đợt 2 (P2, làm sau khi đã tự soát ảnh P1)

- Mảnh quặng đang rơi từ điểm chạm xuống chân vách (mảng mảnh 2×2 thêm ở đợt 2): chỉ vẽ 14 mảnh sinh ra sớm nhất còn đang rơi; các mảnh khác vẫn mô phỏng nhưng không vẽ.
- `ic_G` và `ui_ruby`: vẽ lại để nội dung có số hàng lẻ và nằm đúng giữa theo chiều dọc.

## 7. Tiêu chí nghiệm thu và bằng chứng

Móc thử thêm vào `window.__demo`: `setLightMode(mode)`; `setSky(seconds)` (đặt mốc vòng ngày đêm rồi vẽ lại một khung; vòng vẫn chạy tiếp từ mốc đó); `fireEvent(name)`; `lightProbe(x, y)` trả `[r, g, b]` là hệ số `Lp` của điểm đó ở khung vừa vẽ (chế độ `'new'`); `normalProbe(x, y)` trả `[nx, ny]` đọc từ `normalC` ở khung vừa vẽ; `lights()` thêm trường `i` và kind `firefly`.

Sửa `D/evidence/check.py`, lưu ảnh vào `D/evidence/v3/`, in ĐẠT/KHÔNG ĐẠT kèm số đo:
1–13 và N1–N9. Hai mươi hai tiêu chí hiện có vẫn đạt (N6: mô phỏng vẫn trùng `D/evidence/nv/baseline.json`), với các điều chỉnh: tiêu chí 3 đo ở `'off'`; tiêu chí 4 (≤ 2500 màu) đo ở `'old'`; tiêu chí 7 và 12 thay bằng tiêu chí 18; tiêu chí 10 đo ở `'new'`, không tính `firefly`.
14. Không còn vòng bậc: ở `'new'`, `?t=20`, lấy `lightProbe(x, 52)` với x từ 20 đến 110: chênh lệch giữa hai điểm kề nhau ở mỗi kênh không quá 0,04.
15. Lửa mượt: qua 600 bước mô phỏng liên tiếp, cường độ `base` của nguồn `fire` đổi không quá 0,02 mỗi bước, bán kính không đổi, và (lớn nhất − nhỏ nhất) từ 0,03 trở lên.
16. Vòng ngày đêm: gọi P60 = `lightProbe(188, 140)` sau `setSky(60)`, P180 = cùng điểm sau `setSky(180)`: kênh đỏ của P60 lớn hơn kênh đỏ của P180, và tỉ số lam/đỏ của P180 lớn hơn của P60.
17. Sự kiện: 4 tên đúng trả `true`, tên lạ trả `false`; chạy 5 giây mô phỏng sau mỗi sự kiện không có lỗi console.
18. Hiệu năng: thời gian một khung (cập nhật + vẽ) ở `'new'`, sau khi mua đủ nâng cấp, trung bình ≤ 6 ms qua 600 khung trong Chrome headless.
19. Êm mắt: ở `'new'`, sau khi mua đủ nâng cấp và chạy thêm 20 giây, đo độ sáng trung bình vùng y 0–167 của 300 khung liên tiếp (mỗi khung cách nhau 1 bước mô phỏng): chênh lệch giữa hai khung kề nhau không quá 1,5% giá trị trung bình, trừ các khung trong 400 ms sau một lần vỡ vách. Ở cùng trạng thái, `lights()` không có nguồn `impact` nào sinh từ nhát cuốc.
20. Độ sáng chung: ở `'new'`, `?t=20`, `setSky(60)`, độ sáng trung bình (0,299R + 0,587G + 0,114B) của vùng y 0–167 nằm trong khoảng 24–70 trên thang 255 (nếu lệch: chỉnh `môiTrường` và cường độ nguồn trong biên ±30% cho vào khoảng; không vào được thì báo cáo số đo).
21. Khối: `normalProbe(x, y)` tại điểm không trong suốt ngoài cùng bên trái của thân lò rèn ở hàng y=118 có `nx < −0,3`; tại điểm ngoài cùng bên phải cùng hàng có `nx > 0,3`; tại điểm nền (200, 60) trả `[0, 0]`.


Ảnh lưu vào `D/evidence/v3/` (đều ở `?t=20`, phóng ×3 trừ khi ghi khác): `01-moi-ngay.png` (`'new'`, `setSky(60)`), `02-cu.png` (`'old'`, cùng lúc), `03-binh-minh.png` (`setSky(0)`), `04-hoang-hon.png` (`setSky(120)`), `05-trang.png` (`setSky(180)`), `06-day-nang-cap.png` (mua đủ 9 ô cấp 5, chạy thêm 20 giây, `'new'`), `07-1x.png` (`'new'`, 384×216), `so-sanh.png` (ghép dọc bằng PIL: `02-cu.png` ở trên, `01-moi-ngay.png` ở dưới).

Người chấm cuối là điều phối và chủ studio, xem `so-sanh.png`, `05-trang.png` và `06-day-nang-cap.png`. Mức tự soát tối thiểu bằng mắt trước khi nộp (dùng công cụ Read để nhìn ảnh, sửa tối đa 3 vòng):
(a) không còn vòng tròn đồng tâm quanh bất kỳ nguồn nào ở ảnh ×3;
(b) quanh lò ấm vàng cam như bếp lửa, không nâu đỏ đục; vùng tối ngả tím xanh, vẫn thấy hình vách sau và trần;
(c) lò, đống pha lê, nhân vật có mặt sáng và mặt khuất khớp với nguồn gần nhất, không thành viền nhựa;
(d) luồng sáng khe trời đọc ra là tia sáng trong không khí, không phải một mảng đặc; thấy bụi trong luồng;
(e) pha lê và lửa toả quầng mềm nhưng không làm mất hình sprite;
(f) vẫn đọc được vùng ấm bên trái và vùng lạnh bên phải; máy bắn đá nhìn rõ;
(g) bốn ảnh thời điểm trong ngày khác nhau rõ về màu luồng sáng nhưng cảnh không đổi tông toàn bộ;
(h) êm mắt: nhìn ảnh `06` không thấy chỗ nào chói hay lốm đốm; số điểm sáng nổi bật đếm được không quá 6 (lửa, vách, hai đèn lồng, đống pha lê, khe trời), các nguồn khác chỉ là điểm nhấn nhỏ.

## 8. Ngoài phạm vi

Luật chơi mới, đổi cân bằng, đổi bố cục UI, âm thanh, lưu tiến độ, WebGL, bóng đổ do vật chắn sáng (raymarch), normal map vẽ tay, Unity.

## 9. Phụ thuộc

Không. Hiệu năng: xem tiêu chí 18.

## 10. Báo cáo khi xong (tối đa 350 từ)

Kết quả từng dòng của `check.py` (ĐẠT/KHÔNG ĐẠT kèm số đo); đường dẫn 8 ảnh; các con số `CONFIG.light2`, `CONFIG.sky`, `CONFIG.ambience` đã chỉnh khác file này và lý do; việc P2 đã làm và chưa làm; các điểm hình còn yếu (nói thẳng); điều gì đã chạy kiểm thật và điều gì chưa. Cập nhật Backlog và Nhật ký quyết định trong `D/GAME_STATE.md` (ngày 8/12/2026). Không gọi thêm agent khác.

Từ dùng: "lớp chịu ánh sáng" = vẽ vào `albedo`; "lớp tự phát sáng" = `emitList`; "mã" = ký tự màu trong `pal.json`; "giờ mô phỏng" = `sim.t` tính bằng giây; "cozy" = ấm, dịu, tương phản mềm, không có chớp gắt.
