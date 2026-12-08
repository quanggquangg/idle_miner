# Việc cho Codex — đợt 3 (08/12/2026)

Loại: Logic. Thư mục dự án: `D:\Idle Mine`. Game "Mỏ pha lê" (idle đào mỏ pixel, web, một file `index.html` dựng từ `src/` bằng `python src/build.py`).

Đợt 2 của bạn đã nghiệm thu đạt cả ba việc. Trả lời câu hỏi của bạn: được, cho mỗi lớp một hệ số máu riêng (Việc 2 dưới đây).

Ranh giới: chỉ ghi file trong `codex/`. Không sửa `src/`, `index.html`, `agy/`, các file `.md` ở gốc. Chỉ dùng Python 3.10+ thư viện chuẩn và Node, không cài gói. Phụ thuộc: Không.

## Việc 1. Soát chéo bản "dòng đá vật lý"

`src/game.js` và `index.html` trong thư mục đã là bản mới, do một agent khác viết theo `goi-viec-vat-ly.md`. Bạn là người kiểm độc lập: chỉ tin mã và kết quả tự chạy, không tin chú thích trong mã. Cách chạy như đợt 1 (`codex/review_checks.js` của bạn): nạp `index.html?paused=1&t=<giây>` rồi dùng `window.__demo` (`step(ms)`, `flow()`, `wall()`, `grid('pile'|'heap')`, `state`, `setMining(bool)`, `addHeap(n, ruby)`).

Sau khi agent kia nộp, người điều phối đã sửa thêm ba chỗ, cần soát kỹ nhất:
- Đống giữa hang vẽ bằng hình mảnh pha lê (`drawShards`, `makeSlots`) phủ lên lưới hạt thật; số lượng vẫn theo lưới.
- Hạt thường của đống có thể "bám" không trượt (`g.stick`, hàm băm theo vị trí, không rút RNG mô phỏng).
- Bãi chân vách vẽ trước thợ xúc và thợ đào.

Tiêu chí:
1. `codex/review_a.js` chạy bằng `node codex/review_a.js` (dùng trình duyệt không đầu như đợt 1), thoát mã 0 khi mọi phép kiểm đạt, in từng phép kiểm ĐẠT hoặc KHÔNG.
2. Có ít nhất các phép kiểm sau, mỗi phép ghi số đo:
   - Bảo toàn: ở 20 mốc thời gian cách nhau 30 giây (0–600 giây, không mua gì), `120 + 2.880 × số vách đã mở` = tổng số viên ở mọi chặng của `flow()`.
   - Lưới khớp số đếm: số ô khác rỗng của `grid('pile')` = `flow().pile` (thường + ruby) ở cả 20 mốc.
   - Tất định: hai lần chạy `?paused=1&t=120` cho `state`, `flow()` và `grid('pile')` giống hệt; 100 lần `step(10)` bằng một lần `step(1000)`.
   - Hình không ảnh hưởng mô phỏng: chạy 120 giây ở chế độ ánh sáng `new` và `off` (gọi `__demo.setLightMode('new')` hoặc `__demo.setLightMode('off')` ngay sau khi nạp trang `?paused=1&t=0`, rồi `step(120000)`) cho cùng `state` và `flow()`.
   - Không hạt treo lâu: lấy mẫu từng bước 1/60 giây trong 20 giây, không hạt nào của đống có ô ngay dưới trống quá 10 bước liên tiếp.
   - Bãi không vượt 280 và đống không vượt 2.000 trong chuyến 600 giây có mua ô A, B, C tới cấp 5 ngay khi đủ tiền (`__demo.buy('A')` trả `true` khi mua được).
   - Ruby: tổng ruby ở mọi chặng không đổi trừ khi vách mới mở (mỗi vách +2).
3. `codex/REVIEW_A.md` ≤ 80 dòng: dòng đầu `KẾT LUẬN: ĐẠT` hoặc `KHÔNG ĐẠT`; rồi tối đa 10 lỗi, mỗi lỗi có dòng mã, cách tái hiện, cách sửa nhỏ nhất; rồi tối đa 5 rủi ro chưa thành lỗi; rồi điều chưa kiểm được.

## Việc 2. Mô hình cân bằng bản 3

Nguồn: `codex/balance_v2.py` và `codex/BALANCE_V2.md` của bạn. Đổi luật:
- Máu mỗi ô vách lớp k = `hp[k]`, một bảng 5 số riêng (thay `h0 × m^(k−1)`). Giữ `v` = 2,25.
- Giá ô cấp n = `giá gốc × r^n` như cũ, nhưng thêm mục tiêu 5: lần mua đầu tiên xảy ra trong 30 giây đầu, và lần mua thứ ba trong 120 giây đầu.
- Bốn mục tiêu cũ giữ nguyên định nghĩa của `BALANCE_V2.md`.

Cách tìm: xuất phát từ bộ gần nhất của bản 2 (h0 = 2, m = 2,4, r = 2,2, giá gốc A 240 … G 480), chỉnh `hp[1..5]` bằng tìm kiếm theo từng lớp (chia đôi hoặc bước 5%) để mỗi lớp rơi vào giữa dải đích, rồi quét giá gốc từng ô trong {×0,25; ×0,5; ×1; ×2} và r ∈ {1,6; 1,8; 2,0; 2,2} cho mục tiêu 2 và 5. Thời gian chạy tối đa 15 phút; nếu phải thu hẹp thì ghi rõ.

Tiêu chí:
1. `python codex/balance_v3.py --self-test` thoát mã 0 với ≥ 10 phép kiểm, giữ các phép bảo toàn của bản 2.
2. `python codex/balance_v3.py` tạo `codex/BALANCE_V3.md` (≤ 100 dòng) và `codex/balance_v3.json`.
3. `BALANCE_V3.md` dòng đầu: "Bộ số đạt N/5 mục tiêu". Có bảng "Dán vào CONFIG" gồm đúng: `hp` (5 số), `v`, giá gốc 7 ô A–G, `costGrow`. Có bảng thời gian 5 lớp và tổng chuyến, thời điểm 5 lần mua đầu tiên (giây, ô nào), và kết quả từng mục tiêu kèm số đo.
4. Nếu N < 5: nêu mục tiêu hỏng, hỏng bao nhiêu, vì sao hai mục tiêu xung đột (nếu có).

## Việc 3. Logic giờ làm việc `codex/schedule.js`

Mục đích: thợ làm theo giờ; tối đến lần lượt đi về nhà (cổng), sáng lần lượt đi ra. Lớp thuần, không canvas, không `Date.now`, không `Math.random`; thời gian là `tMs` của đồng hồ game. Con số nằm trong `SCHEDULE_CONFIG` ở đầu file. Xuất `{ Schedule, SCHEDULE_CONFIG }` qua `module.exports` và `window.Schedule`.

`SCHEDULE_CONFIG`: `dayMs` 240000; `duskAt` 0,70; `nightAt` 0,76; `dawnAt` 0,96 (phần của một ngày, ngày bắt đầu lúc sáng); `staggerMs` 1500; `startOffsetMs` 0.

Giao diện:
- `phaseAt(tMs)` trả `'work'` (0 ≤ p < duskAt), `'dusk'` (duskAt ≤ p < nightAt), `'night'` (nightAt ≤ p < dawnAt), `'dawn'` (dawnAt ≤ p < 1), với p = ((tMs + startOffsetMs) mod dayMs) / dayMs.
- `dayIndex(tMs)` trả số ngày nguyên đã qua.
- `leaveAt(i, n, day)`: mốc `tMs` thợ thứ i trong n thợ rời chỗ làm ở ngày `day` = đầu pha dusk của ngày đó + `i × staggerMs`, nhưng không muộn hơn đầu pha night trừ `staggerMs`.
- `returnAt(i, n, day)`: mốc thợ thứ i ra khỏi cổng = đầu pha dawn của ngày đó + `i × staggerMs`, không muộn hơn cuối ngày trừ `staggerMs`.
- `wantsHome(i, n, tMs)` trả `true` khi `leaveAt(i, n, day) ≤ tMs < returnAt(i, n, day)` với `day = dayIndex(tMs)`, ngược lại `false`.
- `light(tMs)` trả số trong [0, 1]: 1 suốt pha work; giảm tuyến tính về `nightLight` (khóa cấu hình, 0,35) trong pha dusk; giữ `nightLight` suốt pha night; tăng tuyến tính về 1 trong pha dawn.

Tiêu chí:
1. `node codex/schedule_test.js` thoát mã 0 với ≥ 12 phép kiểm, gồm: `phaseAt` tại 0, 167.999, 168.000, 182.400, 230.400, 239.999, 240.000 ms×1000 (tức giây) cho đúng pha; `leaveAt(0, 6, 0)` = 168.000 và `leaveAt(5, 6, 0)` = 175.500; `leaveAt(20, 30, 0)` = 180.900 (bị kẹp); `wantsHome` đúng ở 5 mốc quanh ranh giới; `light` = 1 tại 100 giây, = 0,675 ± 0,001 tại 175,2 giây, = 0,35 tại 200 giây; mọi hàm cho cùng kết quả ở `tMs` và `tMs + 240000` (trừ `dayIndex` và các mốc tuyệt đối).
2. `codex/SCHEDULE.md` ≤ 30 dòng: giao diện, bảng khóa, giả định.

## Báo cáo

Ghi `codex/BAO_CAO_3.md` ≤ 200 từ: mỗi việc ĐẠT hoặc CHƯA, lệnh đã chạy và kết quả, chỗ còn yếu, câu hỏi cho người viết gói việc.
