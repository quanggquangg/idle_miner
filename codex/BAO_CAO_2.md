# Báo cáo đợt 2 · Mỏ pha lê

| Việc | Kết quả nghiệm thu |
|---|---|
| Mô hình cân bằng | ĐẠT. `python codex/balance_v2.py --self-test` qua 16 phép kiểm, đối soát 72.029 sự kiện trong một chuyến. `python codex/balance_v2.py` quét đủ 1.296 bộ và xuất Markdown cùng JSON. |
| Âm thanh lò | ĐẠT. `node codex/audio_test.js` qua 14 phép kiểm. Chạy thêm `--browser` trên Chrome và Edge headless, bấm đủ năm nút, xác nhận Web Audio phát lệnh tạo tiếng và trang có 0 lỗi console. Phiên kiểm dùng `IDLE_MINE_TEST_NO_SANDBOX=1`. Chưa nghe trên loa thật. |
| Hiệu ứng trả thưởng | ĐẠT. `node codex/payoff_test.js` qua 13 phép kiểm, gồm bảo toàn giá trị, gộp khi đầy và đổi đích giữa lúc cuộn. |

Bộ gần nhất đạt 3/4 mục tiêu, tổng chuyến 47 phút 07 giây. Lớp 2 và 3 thiếu lần lượt 30,61 và 22,18 giây, lớp 5 vượt 87,41 giây. Kết quả dựa trên mô hình thợ đào lệch pha và người chơi mua ngay.

**Câu hỏi cho chủ studio.** Có cho phép chỉnh riêng máu lớp 2, 3 và 5 để đạt nhịp từng lớp không?
