0/1296 bộ số đạt cả 4 mục tiêu

## Bộ số được chọn

Bộ gần nhất trong lưới đạt 3/4 mục tiêu. Ưu tiên chuyến hoàn tất, rồi số mục tiêu đạt, rồi tổng sai lệch chuẩn hóa nhỏ nhất.
Đồng hạng lấy bộ xuất hiện trước theo thứ tự trục h0, m, v, r, hệ số giá và hệ số riêng G.

## Dán vào CONFIG

| Khóa | Giá trị |
|---|---:|
| h0 | 2 |
| m | 2.4 |
| v | 2.25 |
| A | 240 |
| B | 480 |
| C | 720 |
| D | 360 |
| E | 600 |
| F | 600 |
| G | 480 |
| costGrow | 2.2 |

## Thời gian từng lớp và tổng chuyến

| Mốc | Giây | Đích (giây) | Lệch ngoài đích (giây) |
|---|---:|---:|---:|
| Lớp 1 | 359.94 | 180–360 | 0.00 |
| Lớp 2 | 449.39 | 480–900 | 30.61 |
| Lớp 3 | 457.82 | 480–900 | 22.18 |
| Lớp 4 | 569.76 | 480–900 | 0.00 |
| Lớp 5 | 987.41 | 480–900 | 87.41 |
| Cả chuyến | 2827.02 | 2.100–3.000 | 0.00 |

## Kết quả

1. CHƯA. Xem sai lệch từng mốc ở bảng trên.
2. ĐẠT. Hai ô chờ ≤120 giây trong 92.968% thời gian sau giây 60. Thiếu 0.000 điểm % so với 90%.
3. ĐẠT. Ví đủ giá cao nhất trong 0.000% chuyến. Vượt ngưỡng 5% là 0.000 điểm %.
4. ĐẠT. Khâu chậm nhất đổi 9 lần trong 3.000 giây đầu. Thiếu 0 lần.

**Đề xuất đổi luật.** Cho mỗi lớp sau hướng dẫn có hệ số máu riêng để chỉnh trực tiếp những lớp lệch nhịp trong bảng. Cần quét lại trước khi áp dụng.

## Giả định

- Quét đủ 1.296 bộ. h0={1;1,5;2;3}, m={1,35;1,8;2,4}, v={1;1,5;2,25}, r chung={1,4;1,8;2,2}, hệ số giá={1;4;12;36}, nhân riêng giá G thêm {0,5;1;2}.
- Mỗi lớp có 2.880 viên thường. Bắt đầu với 60 tiền, 120 viên lớp 1 ở đống. Mỗi viên giữ lớp xuất xứ theo FIFO. Bỏ tọa độ, ruby, hoạt cảnh vỡ và thời gian rơi từ vách xuống bãi.
- Thợ bổ lệch pha đều, mỗi nhát cách 0,64×0,85^C/(3+B) giây, gây 2+A sát thương. Giữ máu lẻ trong lớp, bỏ sát thương thừa khi đầy bãi hoặc vỡ lớp. Bãi đủ 280 thì dừng đồng hồ, dưới 260 mới chạy tiếp.
- Thợ xúc khóa máy trong lượt 0,5 giây. Ở giây 0,25 lấy min(8+4G, số đá, chỗ thìa), ở giây 0,5 đá vào thìa. Chốt sức xúc lúc lấy. Ưu tiên bắn nếu đủ điều kiện trước khi mở lượt xúc kế.
- Bãi rỗng liên tục 0,6 giây cho phép bắn thìa chưa đầy. Kiểm tổng đống + thìa + đang bay ≤2.000 trước khi kéo. Kéo/bật/hồi lần lượt 0,3/0,3/0,4 giây, đá rời thìa đầu pha bật, bay 0,9 giây.
- Thợ khuân đi 45 điểm mỗi chiều, vận tốc 26×1,2^F chốt ở đầu chặng, nạp 0,3 giây. Thợ chờ được lấy ngay khi đống có đá. Cộng floor(tổng giá trị viên trong mẻ) khi về lò, giá trị viên lớp k là v^(k−1).
- Mua tức thì ô rẻ nhất đã mở của khâu chậm nhất; nếu khâu đó hết ô, chọn rẻ nhất đang mở. Chờ đủ tiền cho ô đã chọn. Hòa giá lấy theo A–G. Giá thực, không làm tròn; trần 5 cấp/ô suốt chuyến. Ngừng mua khi phá xong lớp 5.
- Công suất lý thuyết gồm đào (3+B)(2+A)/(0,64×0,85^C×h0×m^(k−1)), máy (30+15G)/3, khuân (3+D)(5+2E)/(90/(26×1,2^F)+0,3). Đếm đổi tập khâu thấp nhất theo từng lần mua/đổi lớp, tới lúc phá lớp 5 hoặc 3.000 giây.
- Tích phân thời gian giữa sự kiện, gồm mốc hết hạn từng khoản thu sau 60 giây. Ô mua ngay vẫn được tính khi thu nhập bằng 0. Hết ô thì thiếu lựa chọn, đồng thời ví không tính là đủ giá cao nhất. Sự kiện trùng giờ xử lý theo thứ tự tạo.
- Thời gian lớp dừng ở nhát cuối. Tổng chuyến dừng khi giao đủ 14.520 viên hoặc cắt ở 6 giờ. Sai lệch thời gian chia cận dưới từng mốc; các mục tiêu khác chia ngưỡng tương ứng; mỗi lớp chưa xong cộng phạt 10.

Chi tiết cả lưới nằm trong `balance_v2.json`. Chạy lại bằng `python codex/balance_v2.py`.
