# Giờ làm việc của thợ

Dùng `const {Schedule} = require("./schedule")` trong Node hoặc `const {Schedule} = window.Schedule` trên trình duyệt. Tạo lịch bằng `const shifts = new Schedule()`. Truyền cùng đồng hồ game cho lịch, ánh sáng và trạng thái thợ.

| Hàm | Kết quả |
|---|---|
| `phaseAt(tMs)` | Pha hiện hành, lần lượt là `work`, `dusk`, `night`, `dawn`. |
| `dayIndex(tMs)` | Số ngày đã qua sau khi cộng độ lệch đồng hồ; ngày đầu có chỉ số 0. |
| `leaveAt(i,n,day)` | Mốc ms tuyệt đối thợ i rời việc trong ngày. |
| `returnAt(i,n,day)` | Mốc ms tuyệt đối thợ i ra khỏi cổng trong ngày. |
| `wantsHome(i,n,tMs)` | Đúng từ lúc rời việc tới ngay trước lúc ra cổng. |
| `light(tMs)` | Cường độ từ 0 đến 1; chuyển tuyến tính lúc chạng vạng và rạng đông. |

| Khóa SCHEDULE_CONFIG | Mặc định | Đơn vị / ý nghĩa |
|---|---:|---|
| dayMs | 240000 | Độ dài một ngày, ms |
| duskAt | 0,70 | Phần ngày bắt đầu chạng vạng |
| nightAt | 0,76 | Phần ngày bắt đầu đêm |
| dawnAt | 0,96 | Phần ngày bắt đầu rạng đông |
| staggerMs | 1500 | Khoảng cách giữa hai thợ, ms |
| startOffsetMs | 0 | Độ lệch cộng vào đồng hồ game, ms |
| nightLight | 0,35 | Cường độ ban đêm |

**Giả định.** Thợ có chỉ số nguyên từ 0 tới n−1 trong một danh sách ổn định. Thợ vượt số lượt còn trống cùng dùng lượt cuối. Đúng mốc chuyển pha thì áp dụng pha mới. Thời gian âm quy về ngày trước. Có thể tạo lịch riêng bằng `new Schedule({startOffsetMs: 41000})`. Lịch tính giờ rời việc và ra cổng, phần di chuyển do game xử lý.

Chạy `node codex/schedule_test.js` để kiểm các biên pha, ca thợ, ánh sáng và tính lặp qua ngày.
