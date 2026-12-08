KẾT LUẬN: KHÔNG ĐẠT

## Sai lệch đã tái hiện

**1. Bọc đá rơi rộng hơn quy định.** Mục 2 và 5 của `goi-viec-vat-ly.md` đặt tâm x=190, độ rải ±4. `src/game.js:37` đặt `dropSpread: 10`, và `src/game.js:676` dùng trực tiếp giá trị này để chọn đích của từng viên.

- Tái hiện bằng `node codex/review_a.js`. Ở chuyến không mua, chạy 1.200 bước đầu và ghi đích của từng viên khi bọc xuất hiện. Trong 150 viên, 92 viên nhắm ngoài x=186–194. Hai cực đo được là 180 và 200.
- Sửa nhỏ nhất nếu giữ đặc tả hiện hành là đổi `pile.dropSpread` về 4, dựng lại trang và chạy lại lệnh kiểm. Nếu chủ studio duyệt ±10 để tạo dáng đống, cập nhật con số trong đặc tả và phép kiểm đi kèm.

## Kết quả trên bản dựng

Chrome headless tải trực tiếp `index.html?paused=1&t=…` từ dự án, với canvas thật và một trang mới cho mỗi kịch bản. SHA-256 của `index.html` là `e9de6057da00b1598471e2b9fc4595f9b35681183a32dfb966bff83fbb235a94`. 12/13 phép kiểm đạt; mã thoát 1 do độ rải. Tất cả phép kiểm bắt buộc trong đợt 3 đều đạt.

| Phép đo | Kết quả |
|---|---|
| Số đá ở mọi chặng | Mốc ban đầu và 20 mốc cách nhau 30 giây đến giây 600. Sai lệch lớn nhất 0 viên. Tổng từ 3.000 lên 5.880 khi vách thứ hai mở. |
| Đếm ô lưới đống | 21/21 mốc khớp tổng thường + ruby và khớp riêng số ruby. Đống lớn nhất ở các mốc này có 1.999 viên. |
| Tổng ruby | 2 viên ở vách đầu, 4 viên sau khi mở vách thứ hai. Trong chuyến có mua, sai lệch lớn nhất trong 36.000 bước bằng 0. |
| Tất định | Hai lần nạp ở giây 120 cho cùng state, flow và toàn lưới đống. 100 lần step(10) và một lần step(1000) cũng khớp cả ba. |
| Ánh sáng | Chọn new/off từ giây 0 rồi chạy tới giây 120, state, flow và lưới đống trùng nhau. |
| Hạt thiếu đỡ | Trong 1.200 bước đầu có 55 lượt ô có hạt mà ô ngay dưới trống. Chuỗi dài nhất ở một tọa độ là 1 bước; giới hạn là 10. |
| Mua A/B/C | Kiểm từng bước trong 600 giây. Đủ 15 lần mua, C5 tại giây 525. Bãi kể cả đang rơi đạt tối đa 280; đống tối đa 2.000. |

## Ba thay đổi của người điều phối

- **Mảnh phủ đống.** Ở giây 120 có 108 lần vẽ sprite trong `drawShards`. Số lần vẽ khớp danh sách hiện hình và mỗi tâm mảnh phủ đều có hạt thật. Xem `src/game.js:900`, `:904`, `:909`.
- **Hạt bám.** Khi ô dưới trống, mã cho rơi thẳng trước phép xét bám. Trên lưới thử có điểm tựa và hai đường chéo mở, ép ngưỡng bám 100% cho thấy hạt đứng yên và số lần gọi RNG mô phỏng là 0. Xem `src/game.js:441`, `:445`.
- **Thứ tự vẽ.** Ghi các lệnh vẽ thật ở giây 120 cho thứ tự đống → mảnh phủ → bãi → thợ xúc → ba thợ đào. Xem `src/game.js:1187`, `:1189`, `:1192`, `:1204`.

## Giới hạn kiểm chứng

Lưới công khai trả loại hạt theo ô; phép đo hạt treo theo dõi số bước liên tiếp ô thiếu đỡ tại cùng tọa độ. Chưa đánh giá độ dễ nhìn của sprite trên điện thoại hoặc phân vị thời gian khung hình. Lần kiểm này tập trung vào dòng đá và ba thay đổi nêu trong gói việc.
