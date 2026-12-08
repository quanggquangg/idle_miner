Bộ số đạt 5/5 mục tiêu

## Dán vào CONFIG

| Khóa | Giá trị |
|---|---:|
| hp | 0.5, 10.4778, 18.76487, 22.74608, 25.00858 |
| v | 2.25 |
| A | 30 |
| B | 160 |
| C | 1440 |
| D | 80 |
| E | 60 |
| F | 2400 |
| G | 960 |
| costGrow | 2.2 |
| costGrow B | 1.6 |
| costGrow D | 1.6 |

## Thời gian chuyến

| Mốc | Giây | Đích (giây) | Lệch ngoài dải |
|---|---:|---:|---:|
| Lớp 1 | 364.31 | 240–420 | 0.00 |
| Lớp 2 | 668.00 | 480–900 | 0.00 |
| Lớp 3 | 740.90 | 480–900 | 0.00 |
| Lớp 4 | 732.07 | 480–900 | 0.00 |
| Lớp 5 | 685.58 | 480–900 | 0.00 |
| Cả chuyến | 3195.00 | 2.400–3.300 | 0.00 |

## Tám lần mua đầu

| Lần | Giây | Ô | Cấp | Giá |
|---:|---:|---|---:|---:|
| 1 | 15.05 | D | 1 | 80 |
| 2 | 37.62 | E | 1 | 60 |
| 3 | 75.23 | D | 2 | 128 |
| 4 | 97.80 | E | 2 | 132 |
| 5 | 101.56 | A | 1 | 30 |
| 6 | 131.65 | D | 3 | 204.8 |
| 7 | 139.18 | A | 2 | 66 |
| 8 | 169.27 | E | 3 | 290.4 |

## Biên chế cuối từng phút

| Phút | Thợ đào | Thợ khuân |
|---:|---:|---:|
| 1 | 1 | 2 |
| 3 | 1 | 4 |
| 5 | 3 | 4 |
| 10 | 5 | 5 |
| 20 | 6 | 5 |

Gồm cả thợ đang nghỉ; luôn có thêm 1 thợ xúc.

## Nghiệm thu

1. ĐẠT. Thời gian 5 lớp và tổng chuyến ở bảng trên; giao 14,520 viên.
2. ĐẠT. Có ≥2 ô chờ ≤120 giây trong 92.556% thời gian sau giây 60 (đích ≥90%).
3. ĐẠT. Ví đủ giá cao nhất trong 0.000% chuyến (đích ≤5%).
4. ĐẠT. Đổi khâu chậm nhất 6 lần trong 3.000 giây đầu (đích ≥6).
5. ĐẠT. Mua lần đầu ở giây 15.05 (≤20), 5 lần đến giây 120 (≥4), 3 ô khác nhau trong 5 lần đầu (≥3).

Toàn bộ thợ nghỉ thực tế 647.61 giây, chiếm 20.269% chuyến. Loại khỏi khoảng này thời gian thợ khuân còn giao nốt hàng.

## So với V3

- V3 hoàn tất trong 2879.86 giây; V4 3195.00 giây, chênh +315.15 giây.
- Lớp hướng dẫn V3 269.91 giây; V4 364.31 giây.
- Năm ô mua đầu V3 A → A → A → C → B; V4 D → E → D → E → A.
- Lượt mua thứ tư V3 ở 199.36 giây; V4 ở 97.80 giây.
- Đối chứng V4 cùng giá/máu/luật mua, cho làm liên tục: 2381.75 giây. So sánh cùng 14.520 viên, giờ ngủ làm năng suất giao trung bình giảm 25.45% (từ 6.096 xuống 4.545 viên/giây).

## Phương pháp và giả định

- Khởi đầu 1 đào + 1 xúc + 1 khuân. Ô A/B/D tự mở, các nhánh B→C→G và D→E→F. Mức mua ghi ngay tại t=0 nếu đủ 60 tiền ban đầu. Chọn ô rẻ nhất của khâu có công suất danh định nhỏ nhất như V3.
- Chỉ số trong ngày tính lại theo biên chế hiện tại khi tuyển. Chu kỳ bổ gộp theo số thợ đang làm, giữ phần chu kỳ đã làm khi đổi ca hoặc nâng cấp. Khi đống đầy, thợ chờ vẫn được tính là đang trong ca.
- Người xúc dừng xúc và kéo máy khi về nghỉ. Đá đã rời xẻng/bọc tiếp tục bay, pha hồi tự động chạy tiếp. Thợ khuân ra đống tạm dừng tại chỗ, thợ đã mang đá được hoàn tất chuyến về.
- Mốc bắt đầu ca/nghỉ xử lý trước hành động trùng giờ. Nút thắt dùng công suất khi đủ biên chế như V3, chỉ đếm đổi do mua hoặc sang lớp. Cửa sổ thu nhập thực nhận 60 giây vẫn trôi suốt đêm. Giữ FIFO, trần kho, làm tròn tiền theo mẻ trong mô hình V3.
- Quét thu hẹp: neo giá (60, 40, 360, 30, 300, 1200, 480), hệ số từng ô ×0,25/0,5/1/2/4, r chung 1,6/1,8/2/2,2, B và D độc lập 1,6/2,2/3. Lấy mẫu 1.600 bộ có seed, chỉnh hp từng lớp trên bước 5%, rồi tìm lân cận. Không vét cạn tích Descartes.
- Quét bổ sung 1.000 mẫu với giá D=65/70/75/80, chỉnh lại máu và tìm lân cận cho nhóm có lượt mua đầu sau giây 0. Khi đồng số mục tiêu và mức sai lệch, ưu tiên ít lượt tuyển ở giây 0 để giữ cảnh mở đầu ít thợ.
- Tổng 4393 mô phỏng khác nhau, 406 đạt đủ, trong 160.3 giây. Tiếp theo chọn theo khoảng cách tới nhịp 330/680/680/680/680 giây và biên cho mục tiêu 2. Kết quả từng bộ trong balance_v4.json.
