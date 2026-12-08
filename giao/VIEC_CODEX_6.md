# Việc cho Codex — đợt 6 (09/12/2026): soát chéo bản "nhà thợ, giờ ngủ"

Loại: Logic. Thư mục dự án: thư mục gốc của kho (có `index.html`, `src/`, `evidence/`). Game "Mỏ pha lê" (idle đào mỏ pixel, web, `index.html` dựng từ `src/` bằng `python src/build.py`).

Ranh giới: chỉ ghi file trong `codex/`. Không sửa `src/`, `index.html`, `agy/`, `evidence/`, các file `.md` ở gốc. Chỉ dùng Python 3.10+ thư viện chuẩn và Node, không cài gói. Phụ thuộc: Không.

Bạn là người kiểm độc lập như các đợt trước: chỉ tin mã và kết quả tự chạy. Đặc tả: `goi-viec-nha-tho.md` (mục 1b thắng các mục sau). Sau khi agent thực thi nộp, người điều phối đã ghép thêm 8 hoạt cảnh mèo của bạn (`updateKitty`, `drawKitty` trong `src/game.js`): soát kỹ phần này không ảnh hưởng mô phỏng.

Móc thử trong `window.__demo`: `step(ms)`, `state`, `flow()`, `wall()`, `workers()`, `clock()`, `gate()`, `caps()`, `payoff()`, `setSchedule(bool)`, `give(pha lê, ruby)`, `buy(id)`, `kitty()`, `kittyGo()`. Tham số URL: `?paused=1&t=<giây>`, `sleep=0`.

Tiêu chí:
1. `node codex/review_c.js` thoát mã 0 khi mọi phép đạt, in từng phép ĐẠT hoặc KHÔNG kèm số đo.
2. Có ít nhất các phép sau:
   - Khởi đầu: t = 0 có đúng 1 thợ đào, 1 thợ xúc, 1 thợ khuân, đều ở chỗ làm.
   - Giá: giá cấp đầu A 30, B 160, C 1440, D 80, E 60, F 2400, G 960; giá B cấp kế 256, D 128, A 66; C không mua được khi B = 0.
   - Bảo toàn qua hai ngày đêm: 48 mốc cách 10 giây từ t = 0 tới 480 s (không mua gì), tổng mọi chặng của `flow()` = 120 + 2.880 × số vách.
   - Đêm: trong mọi mẫu mỗi giây của hai khoảng 200–228 s và 440–468 s, mọi thợ ở `'home'`, `wall().removed` và `flow().delivered` không đổi.
   - Không ai dịch chuyển tức thời: lấy mẫu mỗi 1/60 giây trong 150–260 s (sau khi `give` và mua B ba lần, D hai lần trước t = 150): toạ độ x, y của mỗi thợ không ở `'home'` đổi không quá 2 điểm giữa hai mẫu kề nhau, trừ bước xuất hiện tại cửa.
   - Thợ mua trong đêm: `buy('B')` lúc t = 210 s không làm ai rời nhà trước đầu pha `dawn`.
   - Tất định: hai lần `?paused=1&t=300` cho `state`, `flow()`, `workers()` giống hệt.
   - Mèo không ảnh hưởng mô phỏng: hai chuyến tới t = 300 s, một chuyến gọi `kittyGo()` mỗi 5 giây, cho cùng `state`, `flow()`, `workers()`.
   - Âm thanh đã tắt: sau khi bấm chuột vào canvas và gõ phím, không có `AudioContext` nào được tạo; trang không có `#bMute`.
   - Bộ đếm: ngay bước sau một lần `buy`, `payoff().shownC == state.crystals`.
3. `codex/REVIEW_C.md` ≤ 80 dòng: dòng đầu `KẾT LUẬN: ĐẠT` hoặc `KHÔNG ĐẠT`; tối đa 10 lỗi (dòng mã, cách tái hiện, cách sửa nhỏ nhất); tối đa 5 rủi ro; điều chưa kiểm được.
4. Ghi `codex/BAO_CAO_6.md` ≤ 150 từ: kết quả, lệnh đã chạy, chỗ còn yếu.
