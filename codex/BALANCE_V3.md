Bộ số đạt 5/5 mục tiêu

## Dán vào CONFIG

| Khóa | Giá trị |
|---|---:|
| hp | 1.81405, 9.97886, 21.72268, 38.90352, 44.91181 |
| v | 2.25 |
| A | 60 |
| B | 480 |
| C | 360 |
| D | 720 |
| E | 1200 |
| F | 1200 |
| G | 480 |
| costGrow | 2.2 |

## Nhịp chuyến

| Mốc | Giây | Đích (giây) | Lệch ngoài dải (giây) |
|---|---:|---:|---:|
| Lớp 1 | 269.91 | 180–360 | 0.00 |
| Lớp 2 | 650.88 | 480–900 | 0.00 |
| Lớp 3 | 655.09 | 480–900 | 0.00 |
| Lớp 4 | 645.20 | 480–900 | 0.00 |
| Lớp 5 | 655.94 | 480–900 | 0.00 |
| Cả chuyến | 2879.86 | 2.100–3.000 | 0.00 |

## Năm lần mua đầu tiên

| Lần | Giây | Ô | Cấp mới |
|---:|---:|---|---:|
| 1 | 0.00 | A | 1 |
| 2 | 33.85 | A | 2 |
| 3 | 109.08 | A | 3 |
| 4 | 199.36 | C | 1 |
| 5 | 319.73 | B | 1 |

## Kết quả

1. ĐẠT. Cả chuyến 2879.86 giây, độ lệch từng mốc ở bảng trên.
2. ĐẠT. Hai ô chờ ≤120 giây trong 90.39% thời gian sau giây 60, yêu cầu ≥90%.
3. ĐẠT. Ví đủ giá cao nhất trong 0.000% chuyến, trần 5%.
4. ĐẠT. Khâu chậm nhất đổi 7 lần, yêu cầu ≥6 lần trước giây 3.000.
5. ĐẠT. Lần mua 1 ở 0.00 giây (≤30), lần 3 ở 109.08 giây (≤120).

## Phạm vi tìm kiếm và giả định

- Khởi đầu với hp[k]=2×2,4^(k−1) và bộ giá V2. Tìm từng lớp bằng chia đôi trên thang nhân 1,05; giữ kết quả gần đích nhất đã đo. Sau khi quét giá, chỉnh lại máu cho năm bộ giá có giao dịch đầu chuyến đạt yêu cầu.
- Nhắm 270 giây cho lớp 1, 660 giây cho mỗi lớp sau. Trung điểm đúng của năm dải cộng lại là 3.030 giây, đã vượt trần 3.000 giây trước khi thu gom.
- Quét 856/65.536 tổ hợp giá và r tại bảng máu đã chỉnh. Mỗi ô thử đủ ×0,25/0,5/1/2 và cả bốn r. Quét từng trục và lấy mẫu tổ hợp hỗn hợp với seed 20261208 để giữ giới hạn 15 phút.
- Lô đầu 32 bộ mất 1.09 giây với 8 tiến trình. Tổng 2086 bộ khác nhau kể cả lượt chỉnh máu; 433 bộ đạt 5/5. Thời gian tìm 87.8 giây.
- Sau bước chỉnh lại máu, thử thêm 1002 bộ lân cận bằng cách đổi một giá, r hoặc máu một lớp để kiểm tác động ngược lên thu nhập và thời điểm mua.
- Cuối cùng tinh chỉnh từng lớp cho 3 bộ giá đã đạt cả năm mục tiêu. Giữ lại cả các nghiệm trung gian để so sánh.
- Xếp hạng theo hoàn tất chuyến, số mục tiêu đạt, độ lệch ngưỡng chuẩn hóa, khoảng cách tới nhịp nhắm và tỷ lệ có hai ô. Dữ liệu từng lượt ở `balance_v3.json`.
- Giữ giả định vận chuyển, thu tiền, đo nút thắt và mua ngay như BALANCE_V2.md. Mua ở giây 0 tính vào 30 giây đầu. Lớp kết thúc lúc vỡ vách; chuyến kết thúc khi đủ 14.520 viên về lò. Mô hình kinh tế này chưa đưa lịch làm việc vào.
