KẾT LUẬN: KHÔNG ĐẠT

## Hai tiêu chí chưa đạt

**1. Mẻ 40 viên chưa vào hết lò ở giây thứ 8.** `src/game.js:26` đặt tốc độ băng 20, `:769` xếp viên cuối ở u=−156, `:781` chiếu tốc độ theo độ dốc và `:784` giao khi u≥38.

- Tái hiện bằng `node codex/review_b.js`. Cấp tiền, mua đủ A/B/D/E/F/I, tắt đào và khuân, chờ dòng cũ hết rồi thêm 40 viên thường. Giá mỗi viên 1,25, dư ban đầu 0. Sau 8 giây có 28 viên tới lò, ví tăng 35 so với yêu cầu 50; 12 viên vẫn còn trên băng.
- Ở giây 10,367, cả 40 viên đã giao, ví tăng đúng 50, dư 0 và sai lệch bảo toàn bằng 0. Thời gian lý thuyết của viên cuối là 194 / (20×40/√1825) ≈ 10,36 giây.
- Sửa nhỏ nhất cho phép đo tiền là chờ `flow().belt` về 0, với timeout 12 giây. Nếu 8 giây là yêu cầu nhịp chơi, tăng tốc độ băng từ 20 lên ít nhất 26 và kiểm lại nhịp nhận thưởng.

**2. Bộ đếm tiếp tục chạy từ số cũ khi ví thay đổi dồn dập.** `src/game.js:810` đặt đích mới mỗi lần ví đổi; `src/payoff.js:49` lấy số đang hiển thị làm điểm đầu, `:51` khởi động lại 600 ms và `:58` nội suy từ điểm đó.

- Tái hiện trong chuyến 300 giây, mua A/B/D ngay khi đủ và lấy mẫu sau mỗi bước 1/60 giây. Vi phạm đầu tiên ở giây 20,317: ví trong cửa sổ 600 ms chỉ từ 0 đến 2, số hiển thị là 12. Có 662 mẫu vượt dung sai ±1; khoảng cách lớn nhất đến biên thực là 76 pha lê.
- Sửa nhỏ nhất là lưu các lần ví đổi trong cửa sổ 600 ms, giữ cả giá trị đang có ở đầu cửa sổ, rồi kẹp kết quả nội suy vào min/max của cửa sổ. Kiểm lại lúc mua liên tiếp và lúc vừa mua vừa nhận tiền.

## Các phép đạt trên Chrome headless

| Phép đo | Kết quả |
|---|---|
| Tiền theo viên | Từ giây 0 đến 600, số dư ví khớp 21/21 mốc. 2.093 viên thường đã vào lò. |
| Bảo toàn và băng từng viên | Sai số tổng tất cả chặng bằng 0; trừ lượng thử thêm ở phép cô lập. Số vật trên băng khớp từng loại ở cả 21 mốc. |
| Số bay | Tối đa 3 số qua 18.000 bước; A/B/D đều đã mua tới cấp 5. |
| Nhịp nhún | Trong mọi cửa sổ trượt 60 giây của chuyến mua, tối đa 148 nhịp thường (trần 201). Tổng 629 nhịp, gồm 3 nhịp ruby. |
| Âm thanh và tất định | Bật Web Audio rồi mute từ giây 0 cho cùng state và flow sau 120 giây. Hai lần nạp trực tiếp ở giây 120 trùng cả state, flow và payoff. |

Lệnh kiểm trả mã 1, với 7/9 phép đạt. Bản dựng đo có SHA-256 `3eaca0bf53bf823ac60fad94981888a3cd89614418236c52b6780a7ecc41f623`. Số đo bộ đếm gồm cả số dư trước và sau giao dịch trùng thời điểm. Chưa nghe trên loa thật hoặc đo thời gian khung hình trên điện thoại.
