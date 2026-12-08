# Báo cáo đợt 4 · Mỏ pha lê

| Việc | Kết quả |
|---|---|
| Soát lò trả thưởng | CHƯA. `node codex/review_b.js` đạt 7/9, mã thoát 1. Mẻ 40 viên còn 12 viên trên băng sau 8 giây; đến 10,367 giây nhận đủ 50 pha lê. Bộ đếm vượt biên ví 600 ms ở 662 mẫu, lệch tối đa 76. `node codex/review_a.js` đạt 13/13 sau khi cập nhật độ rải ±10 đã duyệt và phép đo mảnh vẽ qua canvas đệm. |
| Cân bằng V4 | ĐẠT. `python codex/balance_v4.py --self-test` qua 23 phép. `python codex/balance_v4.py` thử 4.393 cấu hình trong 160,3 giây, 406 bộ đạt 5/5. Bộ chọn giữ ba thợ ban đầu đến giây 15,05, mua 5 lần trong hai phút. Chuyến dài 53 phút 15 giây; kiểm lại 49.101 sự kiện, bảo toàn đá và tiền. |

Toàn bộ thợ ngủ 20,27% thời gian. Năng suất giảm 25,45% so với cùng cấu hình làm liên tục. Số liệu dựa trên mô hình mua ngay, chưa đo qua người chơi.

**Câu hỏi cho chủ studio.** Mốc 8 giây cho 40 viên là yêu cầu tốc độ băng hay chỉ là thời điểm kiểm đủ tiền?
