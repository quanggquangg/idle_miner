# Gói việc C — Nhà thợ, giờ làm việc, khởi đầu ít thợ, số cân bằng mới và các chỗ sửa nhỏ

Loại: Tích hợp (có phần Hình-Cảm giác, bằng chứng ảnh ở mục 10).
Thư mục: `/home/claude/crystal-mine/`. Dựng: `python3 src/build.py`. Kiểm: `python3 evidence/check.py` (hiện 54/54 đạt).

## 1. Mục đích và nguồn

Game "Mỏ pha lê": idle đào mỏ pixel art 384×216 (cảnh y 0–167, giao diện y 168–215, mặt đất y = 144, chân nhân vật y = 143), một file `index.html` dựng từ `src/`. Dòng đá: thợ đào gỡ ô vách → đá rơi xuống bãi (`sim.heap`) → thợ xúc → thìa máy bắn đá → bọc đá bay → đống (`sim.pile`) → thợ khuân → băng chuyền → lò cộng tiền.

Chủ studio đã chốt bốn điều, gói này làm cả bốn:
1. Vừa vào game có quá nhiều thợ: khởi đầu chỉ 1 thợ đào, 1 thợ khuân, 1 thợ xúc; thợ mới do người chơi mua và bước ra từ cổng nhà.
2. Cổng hang cạnh lò là nhà của thợ, có biển chiếc giường để người chơi hiểu đó là nhà.
3. Thợ làm theo giờ: tối lần lượt đi về nhà ngủ, sáng lần lượt đi ra.
4. Sửa mấy chỗ còn gợn của các gói trước (mục 8).

Họ soi kỹ tính hợp lý (không ai tự sinh, tự mất, đi xuyên vật) và các chi tiết nhỏ (căn giữa, khoảng cách đều), và từng chê cảnh rối mắt: mọi thứ thêm vào phải nhỏ, êm.

Vật liệu có sẵn, đã nghiệm thu, dùng nguyên từng điểm ảnh, không vẽ lại:
- `codex/schedule.js` (`Schedule`, `SCHEDULE_CONFIG`), tài liệu `codex/SCHEDULE.md`.
- `agy/sprites_nha_tho.txt`: `home_gate_a` (25×34; khung 0 cửa mở tối, khung 1 cửa đóng có ô kính sáng), `home_sign_b` (biển chiếc giường), `carrier_yawn`.
- `agy/sprites_dot2.txt`: `miner_walk` (14×14, 4 khung), `miner_yawn` (2 khung), `home_gate_a_half` (cửa hé), `ic_sun`, `ic_moon`.
- `agy/sprites_dot3.txt`: `loader_walk` (4 khung), `loader_yawn` (2 khung), `bell` (7×10, 3 khung), `clock_frame` (13×13), `gate_window_night` (khung 0 cửa đóng đèn sáng, khung 1 đèn tắt), `sleep_z_big` (7×7, 3 khung).
- `agy/sprites_dot4.txt`: `ruby_tumble` (5×5, 4 khung), `shard3_b`, `shard3_c`, `shard4_b`, `shard4_c`, `shard5_b`, `shard5_c`, `mushroom_glow` (5×5, 2 khung).
- `codex/BALANCE_V4.md`: bộ số cân bằng (đã chép vào mục 2).

Luật chung của dự án (giữ nguyên): chỉ 35 màu của `src/pal.json` trên canvas; cấm `createRadialGradient`, `createLinearGradient`, `shadowBlur`, `ctx.filter`, `fillText`, `strokeText`, `.rotate(`, `.arc(`, `.scale(`; mô phỏng tất định, bước cố định 1/60 giây; RNG mô phỏng `R` cho thứ ảnh hưởng số liệu, `PR` cho thuần hình ảnh; mọi viên đá tại mỗi thời điểm thuộc đúng một chặng của `flow()` và tổng bảo toàn.

## 1b. Làm rõ sau lượt đọc soát (mục này thắng mọi câu mâu thuẫn ở các mục sau)

1. Hình: `src/build.py` chỉ đọc `src/sprites.txt`. Chép nguyên từng điểm ảnh đúng các sprite nêu tên ở mục 1 từ các file `agy/*.txt` vào cuối `src/sprites.txt` (giữ tên và `e=`); sprite nào đã có trong `src/sprites.txt` thì không chép lại. Không chép `cat_sleep`.
2. Bỏ mèo: không có chỗ đủ rộng trên lò. Không vẽ `cat_sleep`.
3. Toạ độ quanh cổng (biển chiếm x 109–119, y 101–109; sprite đèn lồng chiếm x 127–135, y 118–143): chuông `bell` vẽ tại (120, 101), bên phải biển, trên vai phải của vòm. Chữ z sinh tại (103, 101), bay lên `zRise` điểm và lệch trái 3 điểm.
4. Nấm: mỗi cụm đặt trên mặt đất (đáy sprite ở y = 143) tại hai vị trí đầu tiên trong danh sách ứng viên x = 137, 252, 258 mà lúc t = 0 không chồng lên sprite nào khác (lò, băng chuyền, cột đèn, đống, máy bắn đá). Không đủ hai chỗ thì vẽ số chỗ có được và ghi vào báo cáo.
5. Đường đi và thứ tự vẽ: thợ đang `'out'`, `'yawn'`, `'back'` đi ở làn trước (chân y = 143; thợ khuân dùng làn của mình) và được vẽ sau (tức đè lên) đống, bãi, máy bắn đá, thợ xúc và thợ đang đứng làm, nhưng trước đá đang rơi. Đi ngang qua trước các vật đó là hợp lệ. Bỏ câu về "đi qua trước lò và băng chuyền".
6. Quy ước toạ độ: `workers()[k].x` là tâm ngang của thân thợ (không phải mép trái sprite), tính sao cho không đổi khi lật gương; `doorX`, `doorNear` và C4 dùng tâm này. Thợ `'home'` có x = `doorX`. Thợ đào trong `workers()` có thêm `hits` (số nhát cuốc đã bổ).
7. Thợ khuân: giữ máy trạng thái `st` hiện có, thêm trường `where` bên cạnh. Khi tới giờ về: đang mang hàng (`toBelt`) thì giao xong mới ngáp và về; đang nhấc hàng (`load`) thì nhấc xong, đi giao, rồi về; đang đi tay không (`toPile`), đang chờ (`wait`) hoặc mới bắt đầu (`start`) thì ngáp tại chỗ rồi đi thẳng về cửa.
8. Chỉ số lịch đổi giữa chừng (do mua thợ) hoặc lệch pha: luật được xét lại mỗi bước cho từng thợ. Thợ đang `'yawn'` hoặc `'back'` mà `wantsHome` thành `false` thì vẫn đi hết về nhà rồi ra lại ngay. Thợ đang `'out'` mà `wantsHome` thành `true` thì đi tới chỗ làm, rồi ngáp và về theo luật thường. Thợ đào đang đứng chờ vì bãi đầy (`sim.waiting`) coi như không có động tác dở: về ngay.
9. `Schedule` là lớp: tạo một đối tượng duy nhất theo `codex/SCHEDULE.md` rồi gọi phương thức của nó.
10. Khe trời: giữ nguyên các mốc màu và cách nội suy của `skyNow()`. Pha trời lấy từ lịch sao cho mốc màu đầu tiên (bình minh) rơi đúng đầu pha `dawn`: `phaTrời = ((p − dawnAt + 1) mod 1) × S.period` với p là pha của lịch trong [0, 1); bỏ `sky.start`. Cường độ nhân thêm `light(sim.t)`. Móc `setSky` của phép kiểm cũ vẫn phải ép được pha trời (phép L20 giữ đạt). `sleep=0` chỉ tắt việc thợ về nhà; trời vẫn đổi theo giờ.
11. Đường nối ô nâng cấp: A đứng riêng, không có đường nối. Hàng trên: D → E → F → I nối ngang như cách đang vẽ. Hàng dưới: C → G nối ngang. B → C (cùng cột): một đường gấp khúc chạy bên trái hai ô, cách mép trái ô 3 điểm, từ ngang tâm ô B xuống ngang tâm ô C, mỗi đầu có đoạn ngang 3 điểm chạm mép ô; không được đè lên chữ giá của ô nào. B và D không nối với nhau.
12. C5: thợ thứ i rời `'post'` không sớm hơn `leaveAt(i, n, 0)` và không muộn hơn mốc đó + 8 giây.
13. Kịch bản cho ảnh `ve-nha-6-khung.png`, `ra-lam-4-khung.png`, `nha.gif` và cho C5–C9: trước t = 150 s dùng `give(100000, 0)` rồi mua B ba lần và D hai lần (để có thợ đào ở giàn tầng 1–3 và 3 thợ khuân).
14. Phép kiểm cũ: các phép giả định 8 thợ đào hoặc 8 thợ khuân sửa theo tối đa 6; các phép có mốc thời gian vượt giây 168 chạy với `sleep=0`. Mô hình cân bằng không tính thời gian thợ đi bộ và leo thang, nên nhịp thật sẽ lệch mô hình: không có ngưỡng nghiệm thu cho nhịp, chỉ cần đo và ghi các số ở mục 13.
15. Bộ đếm (mục 8.1): không sửa `src/payoff.js`. Trong `src/game.js`, khi giá trị giảm thì thay bộ đếm bằng `new Payoff.RollingCounter(giá trị mới)`. Phép C12 phần bộ đếm chạy ở trạng thái cô lập (không có giao hàng trong cùng bước).
16. `gate().name` ngoài pha `night`, khi không ai gần cửa, là `'closed'`.

## 2. Khởi đầu và số cân bằng

Mọi số nằm trong `CONFIG` của `src/game.js`.

- `CONFIG.start`: `miners: 1`, `carriers: 1` (các số khác giữ nguyên). Số thợ đào = 1 + cấp B, số thợ khuân = 1 + cấp D (tối đa 6 mỗi loại), luôn có 1 thợ xúc.
- Ô nâng cấp (`CONFIG.upgrades`): giá gốc A 30, B 160, C 1440, D 80, E 60, F 2400, G 960; I giữ 2 ruby. Điều kiện mở: A, B, D không điều kiện; C cần B; E cần D; F cần E; G cần C; I cần F. Toạ độ ô giữ nguyên; các đường nối giữa các ô trên giao diện (`drawLinks`) vẽ lại theo điều kiện mới.
- Hệ số tăng giá: `costGrow` 2,2 cho mọi ô, riêng B và D dùng 1,6 (thêm trường `grow` cho ô). Giá cấp n = `round(giá gốc × grow^n)`.
- Máu mỗi ô vách theo độ sâu d: `CONFIG.wall.hp` = [0.5, 10.4778, 18.76487, 22.74608, 25.00858] cho d = 1…5; d > 5 dùng số cuối × 1,35^(d − 5). Thay công thức `hpGrow^(d−1)` hiện có trong `cellHp`.
- Giá trị viên đá nhân theo độ sâu hiện tại lúc viên vào lò: `crystalValue()` = (1 + giá trị của ô I) × `CONFIG.wall.valueMul`^(d − 1), `valueMul` = 2,25.

## 3. Giờ làm việc

- Chép `codex/schedule.js` thành `src/schedule.js` không sửa nội dung; `src/build.py` chèn vào `index.html` trước mã game. Dùng `SCHEDULE_CONFIG` mặc định: ngày 240 giây; pha `work` 0–168 s, `dusk` 168–182,4 s, `night` 182,4–230,4 s, `dawn` 230,4–240 s. Đồng hồ là `sim.t`.
- Thứ tự thợ trong lịch (chỉ số i, n = tổng số thợ đang có): thợ đào theo thứ tự mua, rồi thợ xúc, rồi thợ khuân theo thứ tự mua. Khi mua thêm thợ, n và các chỉ số tính lại ngay.
- Khe trời: thay pha của `skyNow()` bằng pha của lịch (`((sim.t + startOffsetMs) mod dayMs) / dayMs` ứng với `ph / S.period` hiện có, giữ các mốc màu `S.keys`), và nhân cường độ với `Schedule.light(sim.t)`. Ánh sáng nền của hang, đèn lồng, lửa lò không đổi theo giờ.
- Công tắc: tham số URL `sleep=0` hoặc móc `setSchedule(false)` tắt hẳn giờ ngủ (mọi thợ luôn làm). Mặc định bật.

## 4. Vòng đời của thợ

Mỗi thợ có trạng thái nơi chốn `where`: `'post'` (ở chỗ làm), `'out'` (đang đi từ nhà ra chỗ làm), `'yawn'`, `'back'` (đang đi về nhà), `'home'` (trong nhà, không vẽ). Con số nằm trong `CONFIG.home`: `doorX: 114` (tâm cửa), `walk: 26` (điểm mỗi giây khi đi bộ), `climb: 20` (khi leo thang), `walkFrameMs: 120`, `yawnMs: 600`.

- Lúc bắt đầu game ba thợ khởi đầu đã ở `'post'`.
- Thợ chỉ làm việc khi `where == 'post'`: thợ đào không vung cuốc, thợ xúc không xúc, thợ khuân không nhận mẻ. Máy bắn đá không chuyển sang `draw` khi thợ xúc không ở `'post'` (bọc đá đang bay vẫn bay tiếp, đá trong thìa nằm yên).
- Về nhà: khi `Schedule.wantsHome(i, n, sim.t)` thành `true` và thợ đang ở `'post'`: làm xong động tác dở (thợ đào xong nhát cuốc; thợ xúc xong chu kỳ xúc; thợ khuân đang mang hàng thì đi giao xong, đang đi tay không thì quay lại ngay), sang `'yawn'` trong `yawnMs` (sprite `miner_yawn`, `loader_yawn`, `carrier_yawn`, mỗi khung nửa thời gian), rồi `'back'`: đi bộ tới `doorX`, tới nơi thành `'home'`.
- Ra khỏi nhà: khi `wantsHome` thành `false` và thợ đang `'home'`: xuất hiện tại `doorX`, sang `'out'`, đi tới chỗ làm, tới nơi thành `'post'`.
- Mua thợ (ô B hoặc D): thợ mới sinh ra ở `'home'`; nếu lúc đó `wantsHome` của nó là `false` thì ra ngay theo luật trên; nếu đang giờ ngủ thì sáng mới ra.
- Đường đi: thợ đi trên mặt đất (chân y = 143 cho thợ đào và thợ xúc; thợ khuân dùng làn của mình trong `CONFIG.anim.carrier.lanes`). Thợ đào có chỗ làm trên giàn giáo (tầng 1–3 trong `CONFIG.miner.tiers`): đi tới chân thang của `scaffold` (đo cột thang từ sprite `scaffold`), leo thẳng đứng với tốc độ `climb` tới độ cao của tầng mình, rồi đi ngang trên sàn tới chỗ đứng. Về thì ngược lại. Trong lúc leo dùng `miner_walk` (đổi khung theo `walkFrameMs`).
- Sprite đi bộ: `miner_walk`, `loader_walk`, `carrier_walk`; lật gương khi đi sang trái. Thợ đào biến thể B (chỗ đứng phía sau) giữ đổi màu như hiện có.
- Thứ tự vẽ: theo mục 1b.5.
- Ánh sáng: thợ đang đi có nguồn sáng nhân vật như thợ khuân hiện có; đèn mũ thợ đào đi theo thợ.

## 5. Cổng nhà

- Vẽ `home_gate_a` tại (102, 110), đè lên vòm cửa hang cũ của nền. Biển `home_sign_b` căn giữa ngang với cổng (tâm x = 114), đáy biển chạm đỉnh vòm.
- Trạng thái cửa (`CONFIG.home`: `doorNear: 6`, `halfMs: 120`, `lightsOutMs: 6000`, `zEveryMs: 2400`, `zLifeMs: 1800`, `zRise: 10`):
  - Có thợ đang `'out'` hoặc `'back'` cách `doorX` không quá `doorNear` điểm: cửa mở (`home_gate_a` khung 0). Khi chuyển giữa mở và đóng, vẽ `home_gate_a_half` trong `halfMs`.
  - Không có ai gần cửa: cửa đóng. Ban ngày dùng `home_gate_a` khung 1. Trong pha `night`: `gate_window_night` khung 0 cho tới `lightsOutMs` sau khi thợ cuối cùng vào nhà, sau đó khung 1 (tắt đèn).
  - Sau khi tắt đèn và còn trong pha `night`: cứ `zEveryMs` sinh một `sleep_z_big` (vị trí và hướng theo mục 1b.3), bay trong `zLifeMs`, đổi khung 0 → 1 → 2 theo ba phần bằng nhau của `zLifeMs`, vẽ ở lớp tự phát sáng. Thuần hình ảnh.
- Chuông `bell`: vị trí theo mục 1b.3. Đứng yên ở khung 0; lắc (khung 1 và 2 luân phiên, mỗi khung 150 ms) trong 900 ms kể từ đầu pha `dusk` và đầu pha `dawn`. Không có tiếng.
- Nấm `mushroom_glow`: vị trí theo mục 1b.4; đổi khung mỗi 1.600 ms, lệch pha nhau 800 ms.
- Không vật mới nào được chồng lên cột đèn tại x = 133, băng chuyền (x 60–99), hay che nhân vật.

## 6. Đồng hồ ngày đêm trên giao diện

- Vẽ `clock_frame` trong bảng tài nguyên bên phải, tại (360, 173); bên trong (lệch +2, +2) vẽ `ic_sun` khi pha là `dawn` hoặc `work`, `ic_moon` khi pha là `dusk` hoặc `night`.
- Dưới khung đồng hồ, một thanh tiến độ ngày rộng 13 điểm cao 1 điểm tại (360, 187): phần đã qua của ngày tô mã `H`, phần còn lại mã `3`.
- Đồng hồ không được chồng lên chữ số của ba hàng tài nguyên khi số dài nhất (`999.9K`). Nếu chồng, dời đồng hồ sang phải tối đa tới sát viền trong của bảng và ghi toạ độ đã dùng.

## 7. Móc thử (thêm vào `window.__demo`)

- `workers()` trả mảng theo đúng thứ tự lịch: `{ kind: 'miner' | 'loader' | 'carrier', i, where, x, y }` (x, y là chân thợ; thợ `'home'` có x = `doorX`).
- `clock()` trả `{ phase, day, light, tMs }`.
- `setSchedule(bool)` như mục 3.
- `gate()` trả một trong `'open'`, `'half'`, `'closed'`, `'night_lit'`, `'night_dark'`, kèm `zs` (số chữ z đang bay) và `bell` (khung chuông).
- `caps()` thêm `miners`, `carriers`, `hpCell` (máu một ô hiện tại), `hpTable`, `valueMul` (hệ số theo độ sâu hiện tại), `cost: {A…I}` (giá cấp kế).
- `payoff()` thêm `floatY`: mảng toạ độ y đang vẽ của từng số bay, cùng thứ tự với `floats`.

## 8. Các chỗ sửa nhỏ của gói trước

1. Bộ đếm tiền: khi `state.crystals` hoặc `state.rubies` giảm (mua nâng cấp), số hiển thị nhảy ngay về giá trị thật, không chạy lùi và không nảy. Khi tăng vẫn chạy số như hiện có. (Bản soát của Codex: bộ đếm đang hiện nhiều hơn ví thật tới 76 pha lê sau khi mua.)
2. Số bay: khi có số mới, các số cũ dời lên vị trí mới trong 120 ms (tuyến tính) thay vì nhảy 7 điểm trong một khung. Dời gốc số bay sang chỗ không đè lên điểm ảnh nào của sprite `furnace` và băng chuyền trong suốt đường bay của số đầu tiên; ghi toạ độ mới vào `CONFIG.furnace` và báo cáo.
3. Ruby đang rơi từ vách (`sim.stones` có `ruby`): vẽ `ruby_tumble`, khung = `floor(sim.t / 90) mod 4`, thay cho sprite `ruby` đứng yên.
4. Mảnh pha lê trên đống: mỗi vị trí mảnh (`makeSlots`) chọn cố định một trong ba biến thể cùng cỡ theo hàm băm của chỉ số vị trí (ví dụ cỡ 4: `shard4`, `shard4_b`, `shard4_c`), để đống bớt lặp. Canvas đệm của mảnh (`g.sh`) giữ nguyên cách làm.
5. Tắt âm thanh (chủ studio nghe thấy chán, tạm bỏ): không còn chỗ nào gọi `Sfx.init()` khi người chơi chạm hay bấm phím; bỏ nút `bMute` khỏi `#ctrl` trong `src/build.py` cùng mã xử lý của nó. Giữ nguyên `src/audio.js`, các lời gọi `Sfx.coin`, `Sfx.ruby`, `Sfx.thud` (chúng thành rỗng vì chưa `init`) và bộ đếm `sim.sfxLog`, để sau này bật lại chỉ cần gọi `init`. Móc `sfxInit()` giữ lại cho bộ kiểm. Phép kiểm cũ nào bấm nút `bMute` thì bỏ phần đó và ghi vào báo cáo.

## 9. Tất định, hiệu năng, phép kiểm cũ

- Hai lần chạy cùng chuỗi lệnh cho `state`, `flow()`, `workers()` giống hệt. Giờ ngủ không dùng RNG.
- Hiệu năng: phép đo L12 và B9 vẫn ≤ 6 ms mỗi khung.
- Các phép kiểm cũ phụ thuộc số thợ khởi đầu, giá, máu vách hoặc giờ ngủ sẽ đổi kết quả. Cách xử lý, theo thứ tự ưu tiên: (a) phép đo thứ không liên quan tới giờ ngủ thì chạy với `sleep=0`; (b) phép có con số kỳ vọng phụ thuộc cân bằng (ví dụ thời điểm vỡ lớp đầu, mốc t = 330 có 2 vách, số pha lê sau 60 giây) thì sửa mốc thời gian hoặc số kỳ vọng theo bản mới, giữ nguyên điều được kiểm; (c) không được nới hay bỏ phép bảo toàn, tất định, bảng màu, danh sách cấm. Liệt kê trong báo cáo từng phép cũ đã sửa, sửa gì và vì sao.

## 10. Tiêu chí nghiệm thu và bằng chứng

Thêm vào `evidence/check.py` các phép C1–C14; mỗi phép in số đo.

- C1. Khởi đầu: `?paused=1&t=0`: `workers()` có đúng 3 thợ (1 miner, 1 loader, 1 carrier), đều `where == 'post'`; `caps().miners == 1`, `caps().carriers == 1`.
- C2. Giá và điều kiện: `caps().cost` lúc đầu: A 30, B 160, C 1440, D 80, E 60, F 2400, G 960. Sau `give(100000, 10)`: `buy('C')` trả `false` khi B = 0 và `true` sau khi mua B; tương tự E cần D, F cần E, G cần C, I cần F. Sau mua: giá B cấp kế 256, D cấp kế 128, A cấp kế 66.
- C3. Máu và giá trị: `caps().hpTable` đúng 5 số ở mục 2 (± 1e-5); `caps().hpCell` = 0,5 ở độ sâu 1; sau khi vách đầu vỡ (chạy thật với `sleep=0`, có `give` và mua A, B tới cấp 5 để nhanh), `hpCell` = 10,4778 và `valueMul` = 2,25.
- C4. Mua thợ ban ngày: t = 5 s, `give`, `buy('B')`: ngay sau đó thợ đào thứ hai có `where == 'home'` hoặc `'out'` với x trong [113, 115]; trong lúc nó `'out'`, x của nó tăng đơn điệu; nó thành `'post'` trong vòng (quãng đường ngang / 26 + quãng leo / 20 + 1) giây; số nhát cuốc của nó (`workers()[k].hits`, bộ đếm thêm cho thợ đào trong móc `workers()`) bằng 0 cho tới khi tới nơi.
- C5. Về nhà: từ `?paused=1&t=160`, bước từng 1/60 giây tới t = 200 s: thợ thứ i rời `'post'` không sớm hơn `leaveAt(i, n, 0)` và không muộn hơn mốc đó + 4 giây; mọi thợ `'home'` muộn nhất ở t = 200 s; x của thợ đang `'back'` giảm đơn điệu trên mặt đất.
- C6. Đêm: từ t = 200 s tới 228 s (lấy mẫu mỗi giây): mọi thợ `'home'`; `wall().removed` không đổi; `flow().delivered` không đổi; số bọc đá mới không tăng; `gate().name` là `'night_dark'` từ t = 206 s; `gate().zs` ≥ 1 ở ít nhất một mẫu.
- C7. Sáng: thợ thứ i thành `'out'` trong [returnAt(i, n, 0), + 0,1 s]; tới t = 256 s mọi thợ `'post'` và `wall().removed` đã tăng trở lại.
- C8. Bảo toàn qua đêm: 30 mốc từ t = 150 s tới 270 s, tổng mọi chặng của `flow()` = 120 + 2.880 × số vách.
- C9. Thợ khuân giao nốt: trong C5, không lúc nào `flow().carried` > 0 khi mọi thợ khuân đã `'home'`.
- C10. Cửa: bước từng 1/60 giây quanh lúc một thợ đi qua cửa: chuỗi `gate().name` có `'half'` (5–9 bước) rồi `'open'` rồi `'half'` rồi trạng thái đóng; ban ngày không có ai gần cửa thì `'closed'`. Chuông: `gate().bell` khác 0 trong 900 ms (± 2 bước) từ t = 168 s và từ t = 230,4 s, bằng 0 ở t = 100 s.
- C11. Tất định: hai lần `?paused=1&t=250` cho `state`, `flow()`, `workers()` giống hệt; `sleep=0` tại t = 250 s có `wall().removed` lớn hơn bản có ngủ.
- C12. Sửa nhỏ: trang không có phần tử `#bMute`; sau khi Playwright bấm chuột vào canvas và gõ một phím, không có `AudioContext` nào được tạo (kiểm bằng cách bọc `window.AudioContext` trước khi nạp trang và đếm số lần khởi tạo = 0); ngay bước sau `buy('A')`, `payoff().shownC == state.crystals`; với 3 mẻ `addBelt(5, false)` liên tiếp cách 300 ms (cô lập như gói B), giữa hai bước liên tiếp không số bay nào đổi `floatY` quá 2 điểm; `hasSprite('ruby_tumble')` và 6 biến thể mảnh có mặt; trên đống 1.200 viên (`addPile`), số loại sprite mảnh khác nhau đang vẽ ≥ 7 (thêm bộ đếm vào `grid('pile')` hoặc một móc `shardKinds()`).
- C13. Hiệu năng: L12 và B9 đạt; in số đo.
- C14. Bằng chứng trong `evidence/nha/`, chế độ ánh sáng `new`:
  - `cong-5-trang-thai.png`: vùng x 92–140, y 96–146 phóng 8 lần: đóng ban ngày, hé, mở có thợ đi qua, đêm đèn sáng, đêm tắt đèn có chữ z.
  - `ve-nha-6-khung.png`: vùng x 90–330, y 60–150 phóng 4 lần, sáu thời điểm từ 168 s tới 190 s (có thợ ngáp, thợ leo thang xuống, thợ đi bộ, thợ vào cửa).
  - `dem.png` và `ngay.png`: cả canvas phóng 3 lần lúc t = 210 s và t = 100 s.
  - `ra-lam-4-khung.png`: như `ve-nha` cho buổi sáng (230–250 s).
  - `mua-tho.png`: ba thời điểm sau khi mua thợ đào thứ hai (bước ra cửa, đang đi, đã vào chỗ).
  - `dong-ho.png`: bảng tài nguyên phóng 8 lần, ban ngày và ban đêm cạnh nhau, với số pha lê `999.9K` (dùng `give`).
  - `so-bay.png`: ba khung liên tiếp cách 60 ms lúc số bay cũ đang dời lên.
  - `dong-bien-the.png`: đống 1.200 viên phóng 6 lần.
  - `cay-nang-cap.png`: thanh nâng cấp phóng 8 lần, thấy rõ các đường nối mới và chữ giá.
  - `khoi-dau.png`: cả canvas phóng 3 lần tại t = 1 s.
  - `nha.gif`: 12 giây chạy nhanh gấp 4 (tức 48 giây game từ 160 s tới 208 s), 10 khung mỗi giây, vùng x 90–330, y 60–150 phóng 3 lần.

Tự xem từng ảnh bằng công cụ Read trước khi nộp. Câu hỏi định tính phải tự trả lời trong báo cáo: nhìn có hiểu cổng là nhà thợ không; thợ đi có xuyên qua vật nào không; đêm có quá tối hoặc buồn tẻ không.

## 11. Ngoài phạm vi

Không làm: nhánh chuyên môn và Bản Vẽ (`goi-viec-chieu-sau.md`), mọi thứ trong bản thiết kế v3 (chuỗi luyện, tầng mỏ, thời kỳ), tiếng chuông, đèn lồng vặn nhỏ, lửa trại, ghế, dây phơi, giá trị viên đá theo lớp xuất xứ. Không sửa `codex/`, `agy/`, `giao/`, các file `goi-viec*.md`. Không xoá thư mục `evidence` có sẵn.

## 12. Phụ thuộc

Không. Mọi file nêu ở mục 1 đã có trong thư mục.

## 13. Báo cáo khi xong (tối đa 350 từ)

Kết quả `evidence/check.py` (số đạt trên tổng); danh sách phép cũ đã sửa và lý do; số đo: thời điểm vỡ lớp đầu khi không mua gì và khi mua theo thứ tự D, E, D, E, A ngay khi đủ tiền, số pha lê sau 60 giây và 300 giây, thời điểm mua được món đầu tiên; số đo C5, C13; toạ độ đã chọn (gốc số bay, nấm, đồng hồ); danh sách ảnh; chỗ làm khác gói việc và vì sao; điểm hình còn yếu; điều đã kiểm thật và chưa kiểm. Cập nhật `GAME_STATE.md`.

## 1c. Thay đổi sau nghiệm thu (09/12/2026) — thắng mọi mục trên

- Máu vách: `CONFIG.wall.hp` = [0.375, 7.85835, 14.07365, 17.05956, 18.75644] (bảng mục 2 nhân 0,75, để nhịp chơi nhanh hơn). Phép C3 trong `evidence/check.py` đã theo bảng này.
- Mèo: bỏ hoạt cảnh liếm chân (`lick`) khỏi chuỗi hoạt động; cấu hình `lick` còn trong `CONFIG.kitty` nhưng không được gọi.
- Soát chéo Codex đợt 6 (`codex/REVIEW_C.md`): 15/16 phép đạt; hai điểm "không đạt" chính là hai thay đổi trên, không phải lỗi.
