# Hiệu ứng trả thưởng

Nạp `payoff.js` rồi lấy hai lớp từ `window.Payoff`. Trong Node, dùng `require("./payoff")`. Mỗi đối tượng nhận thời gian game tăng dần, đơn vị ms.

| Giao diện | Kết quả |
|---|---|
| `new FloatBatcher()` | Danh sách số bay ban đầu rỗng. |
| `add(value, tMs, isRuby = false)` | Thêm hoặc gộp thưởng rồi trả danh sách đang sống. |
| `live(tMs)` | Trả bản sao các số còn sống theo thứ tự sinh, mỗi số có `value, ruby, bornMs, bumpMs`. |
| `new RollingCounter(initial = 0)` | Khởi tạo số nguyên hiển thị. |
| `set(target, tMs)` | Bắt đầu cuộn từ số đang hiển thị. Gọi lại cùng đích giữ tiến độ. |
| `value(tMs)` | Giá trị nguyên nội suy tuyến tính, làm tròn gần nhất. |
| `punch(tMs)` | Cường độ nhấn từ 1 về 0 khi đích tăng. Đích giảm hủy nhịp nhấn. |

| Khóa PAYOFF_CONFIG | Mặc định | Ý nghĩa |
|---|---:|---|
| mergeMs | 250 | Cửa sổ gộp tính từ lúc sinh, gồm cả mốc 250 ms. |
| lifeMs | 600 | Hết hạn đúng mốc 600 ms kể từ lúc sinh. |
| maxLive | 3 | Số mục còn sống tối đa. |
| rollMs | 600 | Thời gian cuộn tối đa sau lần đổi đích. |
| punchMs | 120 | Thời gian nhấn tuyến tính. |

Giả định có hai loại thưởng, giá trị hữu hạn trong miền số nguyên an toàn của JS. Khi đầy và thiếu loại mới, hai mục cũ nhất cùng loại gộp vào mục mới hơn, giữ giờ sinh của mục đó và cập nhật giờ nhấn. Khi trùng giờ sinh, thứ tự gọi quyết định mục mới nhất.

Để đối soát, cộng giá trị hiện còn sống với giá trị đã hết hạn, mỗi phần thưởng chỉ đếm một lần. Mỗi snapshot là toàn bộ trạng thái ở thời điểm gọi. Kiểm bằng `node codex/payoff_test.js`.
