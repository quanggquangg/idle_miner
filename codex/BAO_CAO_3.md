# Báo cáo đợt 3 · Mỏ pha lê

| Việc | Kết quả |
|---|---|
| Soát dòng đá | CHƯA đạt đặc tả. `node codex/review_a.js` chạy Chrome headless, 12/13 phép đạt, mã thoát 1. Mọi phép bắt buộc đều đạt. Phép đối chiếu bổ sung ghi nhận 92/150 viên nhắm ngoài dải x=186–194. Xem `REVIEW_A.md` để tái hiện và sửa. |
| Cân bằng V3 | ĐẠT 5/5. `python codex/balance_v3.py --self-test` qua 20 phép. `python codex/balance_v3.py` thử 2.086 cấu hình trong 87,8 giây, tìm được 433 cấu hình đạt. Chạy lại bộ chọn, bảo toàn đá và tiền qua 72.595 sự kiện. |
| Lịch làm việc | ĐẠT. `node codex/schedule_test.js` qua 23 phép, gồm mốc đổi pha, giờ đi/về, ánh sáng, lệch đồng hồ và chuyển ngày. |

Chuyến mẫu dài 48 phút. Tỷ lệ có hai lựa chọn nâng cấp là 90,39%, cao hơn ngưỡng 0,39 điểm phần trăm. Mô hình giả định mua ngay và chưa tính lịch nghỉ của thợ. Chưa đo nhịp này trên người chơi.

**Câu hỏi cho chủ studio.** Giữ độ rải điểm rơi ±10 của bản dựng hay đưa về ±4 theo đặc tả?
