<!-- Bản chữ xuất từ tài liệu thiết kế trên Claude (GDD v2 + mục 11 = bản v3 đang chờ bàn). Bản gốc: https://claude.ai/artifact/6bkJfcUUVq8rGvjFzy1xmb -->
# GDD v2 — Mỏ pha lê
 · 

## 1. Tóm tắt và trụ cột
Mỏ pha lê là game incremental ngắm cỗ máy tí hon: người chơi nuôi một dây chuyền đào, chở và nấu pha lê trong hang, qua nhiều chuyến đào ngắn, để phá Lõi Cổ Đại ở lớp tường thứ 5.

| Mục
 | Nội dung
 | 
| Thể loại
 | Idle/incremental dạng đồ chơi thị giác, có lượt chơi lặp (prestige)
 | 
| Nền tảng
 | PC/Steam, ngang 16:9, một cảnh duy nhất
 | 
| Thời lượng
 | Mỗi chuyến 35–50 phút; phá đảo sau 6–8 chuyến, khoảng 5–7 giờ; thêm 3–5 giờ thử thách và chế độ Zen
 | 
| Người chơi
 | Người thích game ngồi ngắm và tối ưu nhẹ, mở cửa sổ nhỏ chơi lúc làm việc
 | 
| Tham chiếu
 | (the) Gnorp Apologue về cấu trúc; khác biệt ở hình micro pixel có ánh sáng ấm và không khí thư giãn
 | 
| Tỉ lệ thao tác
 | 85% ngắm và chọn nâng cấp, 15% thao tác tay tự nguyện
 | 

### Ba trụ cột

- Nút thắt nối nút thắt. Mỗi nâng cấp gỡ một chỗ tắc và làm lộ chỗ tắc kế tiếp ở khâu khác; người chơi luôn nhìn thấy chỗ tắc ngay trên cảnh.

- Cỗ máy của riêng tôi. Mọi lựa chọn lớn đều loại trừ nhau trong một chuyến, nên hai người chơi ra hai dây chuyền khác nhau.

- Ngắm lâu không mệt. Cảnh luôn có nhịp tích tụ, vỡ oà, dọn dẹp; không có hình phạt, không có chớp gắt, bỏ đó mười phút vẫn không thiệt.
Phép thử: bỏ trụ cột 1 thì còn một bảng số tăng dần; bỏ trụ cột 2 thì ai cũng mua hết theo cùng thứ tự; bỏ trụ cột 3 thì thành game canh giờ.

## 2. Chuyến đào và vòng lặp cốt lõi
Một chuyến đào bắt đầu ở Lớp 1 với đội hình khởi đầu và kết thúc khi người chơi tự chọn Rút về; đào càng sâu thì mang về càng nhiều Mảnh Lõi.

### Ba vòng lặp lồng nhau

| Vòng
 | Nhịp
 | Diễn biến
 | Phần thưởng
 | 
| Dây chuyền
 | 20–60 giây
 | Thợ đào làm rơi quặng → Máy Bắn Đá ném về Đống → thợ khuân đưa lên băng chuyền → Lò đổi thành Tiền → mua nâng cấp cho khâu đang tắc
 | Tiền, thấy dây chuyền chạy mượt hơn
 | 
| Lớp tường
 | 8–15 phút
 | Vỡ một lớp → mưa quặng thưởng → chọn 1 trong 3 Bản Vẽ → lớp mới có luật vật lý mới
 | Bản Vẽ, nút thắt mới để gỡ
 | 
| Chuyến đào
 | 35–50 phút
 | Rút về → nhận Mảnh Lõi → mua Cây Lõi → chuyến sau khởi đầu mạnh hơn và có đồ chơi mới
 | Mảnh Lõi, nội dung mới
 | 

### Quy tắc của một chuyến

- Nút Rút về mở sau khi phá xong Lớp 1 của chuyến đó, nằm ở tab Lõi, hỏi lại một lần.

- Không có thua. Máu tường mỗi lớp tăng nhanh hơn sức đào trong chuyến, nên tiến độ chậm dần và Rút về trở thành lựa chọn có lợi.

- Thắng game: phá Lõi Cổ Đại ở Lớp 5. Sau đó mở chế độ Zen và các chuyến thử thách.

- Tiến độ mục tiêu: chuyến 1 tới Lớp 2; chuyến 2–3 tới Lớp 3; chuyến 4–5 tới Lớp 4; chuyến 6–8 phá Lõi.

- Trong 30 giây đầu của chuyến 1, người chơi có 2 thợ đào, 2 thợ khuân và Máy Bắn Đá đã dựng sẵn; món mua đầu tiên giá 20 Tiền đến trong vòng 40 giây.

### Năm lớp tường

| Lớp
 | Tên
 | Luật mới
 | Nút thắt sinh ra
 | 
| 1
 | Tinh Thể Xanh
 | Quặng nhẹ, dễ khuân
 | Tắc chân tường, rồi tắc Đống
 | 
| 2
 | Đá Nặng
 | Quặng Nặng to gấp đôi, thợ khuân chậm 60% khi mang
 | Tắc khâu khuân
 | 
| 3
 | Vỉa Băng
 | Quặng băng tự trượt trên mặt đất tới chân băng chuyền, bỏ qua Đống; Lò nguội nhanh gấp đôi
 | Đống đói nên ít Ngọc Đỏ; khó giữ Nhiệt
 | 
| 4
 | Vỉa Magma
 | Quặng nóng nổ nhẹ trong Đống, hất quặng quanh nó lên cao; mỗi viên nóng tính bằng 2 viên cho Nhiệt
 | Lò chạm trần công suất, quặng dồn trên băng chuyền
 | 
| 5
 | Lõi Cổ Đại
 | Rơi xen kẽ cả bốn loại quặng; tường có giáp, chỉ pháo và tia lửa Lò gây đủ sát thương
 | Cần cả dây chuyền cùng mạnh
 | 

## 3. Chiều sâu trong một chuyến
Ba cơ chế tạo lựa chọn loại trừ nhau trong chuyến: Bản Vẽ khi vỡ lớp, nhánh chuyên môn của từng khâu, và công tắc ưu tiên vận chuyển.

### 3.1 Bản Vẽ: chọn 1 trong 3

- Mỗi lần vỡ một lớp tường, thanh đáy hiện 3 thẻ Bản Vẽ rút ngẫu nhiên từ kho; người chơi lấy 1, hai thẻ còn lại mất trong chuyến này. Thẻ hiện ngay trên thanh đáy, không che cảnh.

- Bản Vẽ là nâng cấp đổi luật, không phải cộng phần trăm. Mỗi thẻ có tên, một dòng mô tả và hình xem trước.

- Kho khởi đầu có 9 Bản Vẽ; Cây Lõi mở thêm tới 21. Mỗi chuyến lấy tối đa 4 thẻ từ vỡ lớp, cộng thẻ mua ở Sạp Thợ Rèn.

- Sạp Thợ Rèn: sau mỗi lần vỡ lớp, bày 2 Bản Vẽ khác để mua bằng Ngọc Đỏ (giá 8, 12, 16, 20 theo số thẻ đã mua trong chuyến). Rút lại 3 thẻ: 3 Ngọc Đỏ, mỗi lớp một lần.

| Nhóm
 | Bản Vẽ khởi đầu (9)
 | Hiệu ứng
 | 
| Tường
 | Đập Cộng Hưởng
 | 15% nhát cuốc làm vỡ chùm 3 viên
 | 
| Tường
 | Thợ Đập Mạch
 | 1 thợ tự tìm và kích Mạch Sáng, mỗi 20 giây một lần
 | 
| Tường
 | Tia Lửa Lò
 | Khi Lửa Đỏ cháy, Lò bắn tia lửa vào tường, mỗi tia bằng 5 nhát cuốc
 | 
| Vận chuyển
 | Sóng Chấn Động
 | Đá từ Máy Bắn Đá rơi vào Đống hất 2–4 viên thẳng lên băng chuyền
 | 
| Vận chuyển
 | Khiêng Đôi
 | Hai thợ khuân cùng mang một Quặng Nặng với tốc độ thường
 | 
| Vận chuyển
 | Nén Cao Áp
 | Nén Đống chỉ tốn 12 viên thay vì 20
 | 
| Lò
 | Lò Giữ Nhiệt
 | Nhiệt tụt chậm bằng một nửa
 | 
| Lò
 | Lửa Đỏ Dai
 | Lửa Đỏ dài 9 giây thay vì 5
 | 
| Lò
 | Van Tự Điều Áp
 | Áp suất tự xả với đủ hiệu quả
 | Mười hai Bản Vẽ mở qua Cây Lõi gồm các món đổi cảnh: Cáp Treo Trần Hang, Pháo Bắn Tường, Máy Nghiền Đống, Ống Dẫn Hơi Nóng, Móc Nam Châm Đỏ, Đầu Đạn Xuyên Giáp, Nấu Hợp Kim, Bão Tiền (khi xả van, quặng trong Đống bay thẳng vào Lò), và 4 thẻ thiết kế sau khi chơi thử.

### 3.2 Nhánh chuyên môn
Mỗi khâu có một node số lượng nâng bằng Tiền. Khi node đó đạt cấp 5, người chơi chọn 1 trong 2 nhánh; nhánh kia khoá tới hết chuyến.

| Khâu
 | Nhánh A
 | Nhánh B
 | 
| Thợ đào
 | Cuốc Nhanh: vung nhanh hơn 50%, quặng rơi đều
 | Búa Tạ: chậm hơn 30%, mỗi nhát rơi 1 Quặng Nặng giá gấp 4
 | 
| Thợ khuân
 | Chạy Tiếp Sức: nhanh hơn 40%
 | Xe Đẩy: mang gấp 3, chậm hơn 25%
 | 
| Máy Bắn Đá
 | Bắn Nhanh: chu kỳ còn một nửa
 | Bắn Xa: 30% số quặng bay thẳng lên băng chuyền, bỏ qua Đống
 | 
| Băng chuyền
 | Đai Rộng: chứa gấp đôi
 | Đai Nhanh: tốc độ gấp đôi
 | 
| Lò
 | Lò Lớn: công suất nuốt +60%
 | Lò Tinh: giá mỗi viên +40%
 | Năm điểm rẽ cho 32 tổ hợp; kết hợp với Bản Vẽ để ra các lối chơi khác nhau, ví dụ Búa Tạ + Khiêng Đôi + Lò Tinh là lối ít viên, mỗi viên rất đắt.

### 3.3 Công tắc ưu tiên
Thợ khuân và cáp treo có một công tắc 3 nấc trên thanh đáy: Ngọc Đỏ trước, Cân bằng, Quặng trước. Đổi nấc có hiệu lực ngay và không tốn gì.

## 4. Chiều sâu qua nhiều chuyến
Mảnh Lõi mang về sau mỗi chuyến mua các node vĩnh viễn trong Cây Lõi; mỗi chuyến phải mở được ít nhất một món đồ chơi mới.

### 4.1 Mảnh Lõi

- Nhận khi Rút về, cộng dồn theo lớp đã phá trong chuyến: Lớp 1 cho 2, Lớp 2 cho 3, Lớp 3 cho 5, Lớp 4 cho 8, Lớp 5 cho 12. Phá tới hết Lớp 3 nhận 10.

- Thưởng lần đầu phá mỗi lớp: thêm 3.

- Mỗi chuyến thử thách hoàn thành: 5, một lần.

- Tới lúc phá đảo người chơi có khoảng 110–130 Mảnh Lõi; tổng giá Cây Lõi là 180, nên không ai mua hết trước khi phá đảo.

### 4.2 Cây Lõi: 24 node, 3 nhánh

| Nhánh
 | Số node
 | Ví dụ
 | Vai trò
 | 
| Khởi đầu
 | 7
 | Thêm 1 thợ đào lúc đầu chuyến (3 cấp); 200 Tiền khởi đầu; Máy Nghiền dựng sẵn; giữ 1 Bản Vẽ của chuyến trước
 | Rút ngắn phần đầu đã quen
 | 
| Cỗ máy
 | 10
 | Mỗi node thêm 1–2 Bản Vẽ mới vào kho, hoặc mở nhánh chuyên môn thứ ba cho một khâu
 | Nội dung mới
 | 
| Tinh thông
 | 7
 | Chọn 1 trong 4 thẻ thay vì 3; rút lại miễn phí 1 lần mỗi chuyến; giá trị quặng +20% (3 cấp); Mạch Sáng dồn tối đa 5
 | Sức mạnh và sự linh hoạt
 | 
- Giá mỗi node từ 3 đến 15 Mảnh Lõi. Nhánh Cỗ máy rẻ nhất, để chuyến 2 và chuyến 3 chắc chắn có đồ chơi mới.

- Cây Lõi chỉ mua ở màn giữa hai chuyến: cùng cảnh hang, lúc chưa có thợ.

- Ngoài 3 cấp giá trị quặng, không node nào chỉ cộng phần trăm.

### 4.3 Nhịp mở nội dung

| Chuyến
 | Lớp sâu nhất
 | Thứ mới xuất hiện
 | 
| 1
 | 2
 | Vòng lặp gốc, Bản Vẽ đầu tiên, Nén Đống, Xả Van, Quặng Nặng
 | 
| 2
 | 3
 | Máy Nghiền Đống, Cáp Treo, nhánh chuyên môn, Sạp Thợ Rèn
 | 
| 3
 | 3
 | Vỉa Băng trọn vẹn, Ống Dẫn Hơi Nóng, giữ 1 Bản Vẽ
 | 
| 4–5
 | 4
 | Pháo Bắn Tường, Vỉa Magma, Nấu Hợp Kim
 | 
| 6–8
 | 5
 | Lõi Cổ Đại, Đầu Đạn Xuyên Giáp, Bão Tiền
 | 

### 4.4 Sau khi phá đảo

- Sáu chuyến thử thách lúc ra mắt: Không Thợ Đào (chỉ pháo và tia lửa), Một Thợ Khuân, Mỏ Băng (cả 5 lớp là băng), Không Bản Vẽ, Lò Nhỏ (công suất một nửa), Chạy Nhanh (phá Lớp 3 trong 20 phút). Mỗi thử thách cho 5 Mảnh Lõi và một món trang trí cho hang.

- Chế độ Zen: dây chuyền đã phá đảo chạy vô hạn, không mục tiêu, tắt mọi thao tác tay; dùng như cảnh nền.

## 5. Kinh tế và Lò
Trong chuyến có hai tài nguyên: Tiền để nâng số lượng và tốc độ, Ngọc Đỏ để mua thêm lựa chọn. Các con số dưới đây là mục tiêu thiết kế; giá trị cuối lấy từ mô hình cân bằng.

### 5.1 Tài nguyên

| Tài nguyên
 | Phạm vi
 | Nguồn
 | Tiêu vào
 | 
| Tiền
 | Trong chuyến, mất khi Rút về
 | Mọi viên quặng vào Lò
 | Node số lượng, tốc độ, công suất của 5 khâu
 | 
| Ngọc Đỏ
 | Trong chuyến, mất khi Rút về
 | Nén Đống và Mạch Sáng; chỉ tính khi được đưa vào Lò
 | Sạp Thợ Rèn, rút lại thẻ
 | 
| Mảnh Lõi
 | Vĩnh viễn
 | Rút về, chuyến thử thách
 | Cây Lõi
 | 

### 5.2 Quặng, tường và giá node

- Cứ mỗi lượng sát thương bằng 0,2% máu của lớp thì rơi 1 viên quặng: mỗi lớp rơi đúng 500 viên, cộng 60 viên mưa thưởng khi vỡ.

- Giá gốc mỗi viên theo lớp: 5, 25, 120, 600, 3.000 Tiền.

- Máu Lớp 1 là 3.600; mỗi lớp sau gấp khoảng 6 lần lớp trước. Một thợ đào gây 1 máu mỗi nhát, 0,64 giây một nhát.

- Node Tiền không có trần cứng: mỗi lớp mới mở thêm 5 cấp cho mọi node Tiền; giá tăng 1,5–1,6 lần mỗi cấp. Mọi phần trăm trong node là cộng dồn trên giá trị gốc, trừ khi ghi rõ là nhân.
Mục tiêu cân bằng, kiểm bằng mô hình trước khi build:

- Tại mọi lúc có ít nhất 2 node Tiền mua được trong 30–120 giây thu nhập.

- Không quá 5% thời gian chuyến người chơi đủ Tiền mua mọi node đang mở.

- Lần đầu chạm một lớp, phá nó mất 8–15 phút.

### 5.3 Lò
Tiền mỗi viên = giá gốc × Nhiệt × Lửa Đỏ × Hợp Kim × nâng cấp giá trị.

- Công suất: Lò nuốt 2 viên mỗi giây lúc khởi đầu. Quặng tới nhanh hơn thì xếp hàng trên băng chuyền; băng chuyền đầy thì thợ khuân đứng chờ. Không có quá tải, không dừng máy.

- Nhiệt: đo mức dùng công suất trong 10 giây gần nhất. Dùng 0% cho hệ số 1,0; dùng 100% cho hệ số 3,0; tăng giảm mượt. Nâng công suất làm Nhiệt tụt cho tới khi dòng quặng theo kịp, nên Lò luôn là một nút thắt sống.

- Lửa Đỏ: mỗi viên Ngọc Đỏ vào Lò cộng 1 Ngọc Đỏ, thưởng Tiền bằng 20 viên quặng của lớp hiện tại, và bật Lửa Đỏ 5 giây với hệ số 2,0 cho quặng thường. Thời gian cộng dồn tối đa 15 giây.

- Hợp Kim (Bản Vẽ): trong lúc Lửa Đỏ, nếu 10 viên liên tiếp gồm ít nhất 2 loại quặng thì hệ số 1,5 trong 10 giây.

- Áp Suất: đầy sau khoảng 50 viên được nuốt; dùng cho Xả Van ở mục 6.

### 5.4 Nén Đống

- Mở từ Lớp 2 của chuyến đầu tiên, không cần mua.

- Khi Đống có từ 40 viên, cứ 10 giây Đống nén 20 viên ở đáy thành 1 Ngọc Đỏ nổi lên mặt Đống. 20 viên đó mất, không thành Tiền.

- Đánh đổi là 20 viên quặng lấy 1 Ngọc Đỏ. Người chơi điều khiển bằng cách để Đống cao hay dọn sạch, và bằng công tắc ưu tiên.

- Nhịp mục tiêu: 1 Ngọc Đỏ mỗi 45–90 giây ở giữa chuyến; cả chuyến khoảng 30–50 viên, đủ mua 2–3 Bản Vẽ ở Sạp Thợ Rèn.

## 6. Thao tác tay và giọng điệu
Thao tác tay là phần thưởng tự nguyện: bỏ lỡ không mất gì, làm thì được nhiều hơn. Không có cơ chế nào phạt người chơi vì rời mắt.

### 6.1 Hai thao tác tay

| Thao tác
 | Xuất hiện
 | Nếu không bấm
 | Nếu bấm
 | 
| Mạch Sáng (click vết nứt sáng trên tường)
 | Một vết mới mỗi 45 giây
 | Vết nằm chờ, dồn tối đa 3 (5 khi có node Tinh thông)
 | Vỡ chùm 10 viên quặng và 1 Ngọc Đỏ; hitstop 40 ms
 | 
| Xả Van (phím Space hoặc click van trên Lò)
 | Áp Suất đầy sau khoảng 50 viên
 | Sau 10 giây tự xả với 60% hiệu quả
 | Fever 10 giây: mọi thợ, băng chuyền, cáp treo nhanh hơn 60%
 | 
- Click một anh thợ: anh ấy nhảy lên một cái. Không có tác dụng gì ngoài vui.

- Game chạy tiếp khi cửa sổ mất tiêu điểm. Không có tiến độ khi tắt game.

### 6.2 Ngân sách cường độ

| Hiệu ứng
 | Giới hạn
 | 
| Rung màn
 | Chỉ khi vỡ lớp tường: 2 điểm ảnh, 300 ms
 | 
| Hitstop
 | Chỉ khi người chơi tự bấm (Mạch Sáng) và khi vỡ lớp: 40–80 ms
 | 
| Chớp sáng toàn cảnh
 | Không có. Độ sáng trung bình cảnh đổi không quá 1,5% giữa hai khung liên tiếp
 | 
| Lò nhún
 | Tối đa 3 lần mỗi giây; vượt ngưỡng chuyển sang trạng thái cháy đều
 | 
| Số tiền bay
 | Dưới 4 viên mỗi giây thì mỗi viên một số; từ 4 viên trở lên gom mỗi 0,25 giây thành một số cộng dồn trên nóc Lò
 | 
| Nổ Magma
 | Hất quặng lên cao, không gây sát thương, không dừng máy
 | Phần Cài đặt có ba công tắc: tắt rung màn, tắt hitstop, giảm chớp.

### 6.3 Đời sống của thợ

- Thợ mang Ngọc Đỏ giơ cao qua đầu, có hạt sáng.

- Thợ mang Quặng Nặng bước chậm, đổ mồ hôi.

- 1–2% lượt khuân, thợ vấp lăn một vòng rồi chạy tiếp; không mất quặng.

- Khi vỡ lớp hoặc Fever, cả đội nhảy mừng 0,4 giây.

- Thợ khuân nhiều nhất chuyến đội một chiếc mũ khác màu.

## 7. Hình ảnh, âm thanh và kỹ thuật
Hình ảnh là micro pixel trên một lưới duy nhất với ánh sáng 2D ấm; các quy tắc dưới đây đã chạy được trong bản demo web.

### 7.1 Hình ảnh

- Cả cảnh vẽ trên lưới 384×216 rồi phóng theo hệ số nguyên. Không xoay, không co giãn sprite; vật xoay vẽ tay từng khung.

- Sprite dùng một bảng 35 màu chung, bóng lệch sắc, một màu viền.

- Nhân vật tỉ lệ lùn: thợ khuân 7×10 điểm ảnh, đầu to, chân ngắn. Cùng một người giữ nguyên cỡ ở mọi khung.

- Ánh sáng tính mượt cho từng điểm ảnh trên lưới. Hai nguồn chính: lửa Lò ấm bên trái, vách pha lê lạnh bên phải. Vùng tối ngả tím xanh, không đen.

- Nhịp chậm của cảnh: lửa thở, pha lê đập nhịp 6–11 giây, khe trời đổi màu theo vòng 4 phút, sự kiện nhỏ mỗi 25–60 giây (giọt nước, dơi, tàn lửa).

- Thông tin nằm trên vật thể: màu và độ sáng lửa cho biết Nhiệt; van rung khi Áp Suất đầy; đáy Đống đỏ lên khi sắp nén; vết nứt lan theo máu tường.

### 7.2 Giao diện

- Thanh đáy luôn hiện, không có popup che cảnh: cây nâng cấp 2 hàng với 4 tab ở trái, 3 ô tài nguyên ở phải.

- Rê chuột vào node: tên và một dòng mô tả hiện trên một dải chữ ngay phía trên thanh đáy.

- Ô Tiền chạy số mượt trong 0,3–0,5 giây và nảy 1 điểm ảnh khi có khoản lớn.

- Ngôn ngữ lúc ra mắt: tiếng Anh và tiếng Việt.

### 7.3 Âm thanh

- Tối đa 4 tiếng cuốc cùng lúc, âm trầm ấm.

- Tiếng Lò nuốt quặng leo theo thang ngũ cung khi các viên vào cách nhau dưới 1 giây; ngắt nhịp thì về nốt gốc.

- Ngọc Đỏ có tiếng riêng: trầm kèm một tiếng chuông.

- Vỡ lớp tường có một tiếng trầm dày; Xả Van có tiếng còi mỏ và hơi nước.

- Có nút tắt tiếng và thanh âm lượng riêng cho nhạc và hiệu ứng.

### 7.4 Kỹ thuật

| Hạng mục
 | Ngưỡng
 | 
| Hiệu năng
 | 60 khung/giây ở 1080p trên laptop đồ hoạ tích hợp
 | 
| Tải cảnh
 | Dưới 3 giây từ lúc mở game tới lúc chơi
 | 
| Giới hạn trên màn
 | 400 viên quặng, 40 thợ; vượt số đó thì gộp hình, mô phỏng vẫn tính đủ
 | 
| Lưu
 | Tự lưu mỗi 30 giây và khi thoát; mở lại đúng trạng thái chuyến đang dở
 | 
| Cửa sổ
 | Chạy được ở cửa sổ nhỏ từ 768×432; chạy tiếp khi mất tiêu điểm
 | 
| Mô phỏng
 | Bước cố định, cùng hạt giống cho cùng kết quả, để kiểm thử tự động
 | 

## 8. Lộ trình và chỉ số thành công
Năm mốc, mỗi mốc là một bản chơi được; hai cổng chơi thử quyết định có làm tiếp hay không.

| Mốc
 | Nội dung
 | Cơ chế giao
 | Cổng duyệt
 | 
| M1. Lò ra Tiền
 | Khâu Lò hoàn chỉnh trên demo hiện có: công suất, Nhiệt, Lửa Đỏ, số tiền bay gom nhịp, ô Tiền chạy số, âm thanh ngũ cung
 | Mục 5.3, 6.2, 7.3
 | Chủ studio duyệt cảm giác
 | 
| M2. Một chuyến tối thiểu
 | Lớp 1 và 2, Nén Đống, Xả Van, Mạch Sáng, Rút về, Mảnh Lõi, 6 node Cây Lõi
 | Mục 2, 4.1, 5.4, 6.1
 | Chơi thử 5 người: xem cổng A
 | 
| M3. Lựa chọn
 | 9 Bản Vẽ, Sạp Thợ Rèn, 5 điểm rẽ nhánh, công tắc ưu tiên
 | Mục 3
 | Chơi thử 5 người: xem cổng B
 | 
| M4. Đủ nội dung
 | Lớp 3–5, Cáp Treo, Pháo, Máy Nghiền, 12 Bản Vẽ mở khoá, đủ 24 node Cây Lõi, màn thắng
 | Mục 2, 3.1, 4.2
 | Cân bằng bằng mô hình và 2 lượt chơi trọn 6 giờ
 | 
| M5. Sau phá đảo và hoàn thiện
 | 6 chuyến thử thách, Zen, đời sống của thợ, cài đặt, lưu, hai ngôn ngữ
 | Mục 4.4, 6.3, 7
 | Bản ứng viên phát hành
 | 
- Cổng A (sau M2): ít nhất 4 trong 5 người tự bắt đầu chuyến thứ hai; thời gian chơi lần đầu có trung vị từ 25 phút.

- Cổng B (sau M3): hai người bất kỳ kết thúc chuyến với bộ Bản Vẽ và nhánh khác nhau; ít nhất 3 trong 5 người nói được vì sao họ chọn như vậy.

- Không qua cổng A thì quay lại sửa vòng lặp gốc, không làm M3.

### Chỉ số sau phát hành

| Chỉ số
 | Mục tiêu
 | Trụ cột liên quan
 | 
| Thời gian chơi trung vị
 | Từ 3 giờ
 | Ngắm lâu không mệt
 | 
| Tỉ lệ phá đảo
 | Từ 25% người mua
 | Nút thắt nối nút thắt
 | 
| Tỉ lệ bắt đầu chuyến thứ hai
 | Từ 70%
 | Cỗ máy của riêng tôi
 | 
| Tỉ lệ hoàn tiền
 | Dưới 8%
 | Cả ba
 | 

## 9. Ngoài phạm vi, giả định và câu hỏi mở
Bản đầu chỉ có một mỏ, một cảnh, trên PC; năm giả định dưới đây do người soạn tự chốt và cần chủ studio duyệt.

### Ngoài phạm vi bản đầu

| Hạng mục
 | Xử lý
 | 
| Nhiều mỏ, bản đồ thế giới
 | Để sau phát hành
 | 
| Công thức hợp kim nhiều bước, đơn đặt hàng
 | Để sau phát hành
 | 
| Cổ vật và bộ sưu tập
 | Để sau phát hành
 | 
| Bản mobile
 | Để sau phát hành; cần thiết kế lại điều khiển và mô hình doanh thu
 | 
| Tiến độ khi tắt game
 | Cắt
 | 
| Cốt truyện, hội thoại
 | Cắt
 | 
| Nhiều người chơi, bảng xếp hạng
 | Cắt
 | 

### Giả định cần duyệt

- Nền tảng đầu tiên là PC/Steam, bán một lần, không quảng cáo, không mua trong game.

- Game chuyển từ một lượt liền 3–5 giờ sang nhiều chuyến 35–50 phút có Cây Lõi vĩnh viễn.

- Ngọc Đỏ và Tiền mất khi Rút về; chỉ Mảnh Lõi và Cây Lõi được giữ.

- Không có hình phạt nào trong game, kể cả quá tải Lò ở Vỉa Magma.

- Các node mở bằng Ngọc Đỏ và Mảnh Lõi của bản trước trở thành Bản Vẽ.

### Câu hỏi mở

- Giá bán và vùng giá.

- Engine của bản phát hành: giữ web đóng gói hay chuyển Unity.

- Tên game chính thức.

- Bốn Bản Vẽ còn trống trong kho 21 thẻ: thiết kế sau cổng B.

- Máu tường Lớp 2–5, giá node, sát thương pháo và tia lửa: lấy từ mô hình cân bằng.

## 10. Nhật ký thay đổi

| Ngày
 | Thay đổi
 | 
| 8/12/2026
 | Bản v2: chuyển sang nhiều chuyến đào ngắn có Cây Lõi vĩnh viễn; thêm Bản Vẽ chọn 1 trong 3, nhánh chuyên môn, công tắc ưu tiên
 | 
| 8/12/2026
 | Nhiệt tính theo mức dùng công suất Lò thay cho khoảng cách 1,5 giây giữa hai viên
 | 
| 8/12/2026
 | Nén Đống tiêu 20 viên quặng cho mỗi Ngọc Đỏ; Mạch Sáng nằm chờ và dồn; Xả Van tự xả khi không bấm
 | 
| 8/12/2026
 | Bỏ quá tải Lò; thêm ngân sách cường độ hiệu ứng và ba công tắc trợ năng
 | 
| 8/12/2026
 | Node Tiền mở thêm 5 cấp mỗi lớp; mỗi lớp rơi đúng 500 viên; Mảnh Lõi thành tiền tệ giữa các chuyến
 | 
| 8/12/2026
 | Đổi tên Mạch Băng, Mạch Magma thành Vỉa Băng, Vỉa Magma để không lẫn với Mạch Sáng; thống nhất gọi "thợ"
 | 
| 8/12/2026
 | Thêm các mục hình ảnh, kỹ thuật, ngoài phạm vi, giả định, chỉ số thành công
 | 

## 11. Bản v3 (08/12/2026): chiều sâu hệ thống — CHỜ DUYỆT
Chủ studio yêu cầu: chiều sâu phải nằm trong chính dây chuyền sản xuất, người chơi phải tính toán, có đích nhỏ và đích lớn, và mỗi nâng cấp phải thấy được. Mục này thay mục 5 (kinh tế và lò) và bổ sung mục 2, 3. Đã chốt: mức "Nặng"; người chơi tự chia thợ; nhánh chuyên môn và Bản Vẽ hoãn tới sau chuỗi luyện; khởi đầu 1 thợ đào, 1 thợ khuân, 1 thợ xúc; giữ nhà thợ và giờ ngủ. Mọi con số dưới đây là số khởi điểm, Codex sẽ mô hình hoá trước khi làm.

### 11.1 Đích nhỏ và đích lớn: mỏ 5 tầng

- Mỏ là một đường hầm đào dần sang phải, gồm 5 tầng quặng. Đích lớn của một ván: phá Lõi Cổ Đại ở cuối tầng 5.

- Đích nhỏ: xong một tầng. Thanh tiến độ tầng luôn hiện ("Tầng 2: 37%"). Mỗi tầng gồm 3 vách liên tiếp.

- Xong một tầng là một sự kiện: thợ tháo giàn giáo, đẩy máy bắn đá và khiêng đồ sang chỗ mới (khoảng 10 giây, có hoạt cảnh), rồi dựng lại sát vách mới. Đường hầm dài thêm 64 điểm mỗi tầng.

- Hệ quả phải tính: đường từ vách về lò xa dần (tầng 1: 190 điểm; tầng 5: 446 điểm), vách cứng dần, nên người chơi phải đầu tư vận chuyển: đường ray và xe goòng mở ở tầng 2, trạm trung chuyển ở tầng 4.

- Cảnh rộng hơn một màn hình: máy quay cuộn ngang, tự bám theo nơi đang có việc, người chơi kéo để xem; có nút về lò và nút tới vách.

- Phần thưởng mỗi tầng: mở một công thức mới, một nhóm nâng cấp mới và một huy hiệu.

| Tầng
 | Vách cứng gấp
 | Đường về lò
 | Thứ mới
 | Thời lượng đích
 | 
| 1
 | 1
 | 190
 | Lò nung theo mẻ, sàng quặng
 | 6 phút
 | 
| 2
 | 2,5
 | 254
 | Bàn rèn, đường ray và xe goòng
 | 10 phút
 | 
| 3
 | 6
 | 318
 | Máy dập tiền, đơn hàng, phôi hồng
 | 14 phút
 | 
| 4
 | 14
 | 382
 | Trạm trung chuyển, tay nghề bậc cao
 | 18 phút
 | 
| 5
 | 30
 | 446
 | Lõi Cổ Đại
 | 22 phút
 | 

### 11.2 Chuỗi luyện
Đá không còn thành tiền ngay. Dây chuyền: vách → bãi → máy bắn đá → đống quặng thô → bàn sàng → lò nung → bàn rèn → máy dập tiền hoặc bảng đơn hàng.

| Trạm
 | Vào
 | Ra
 | Thời gian
 | Thợ
 | 
| Bàn sàng
 | 1 quặng thô
 | pha lê, than, đá thải hoặc ruby
 | 0,4 giây mỗi viên
 | thợ sàng
 | 
| Lò nung
 | 20 pha lê + 1 than
 | 4 phôi (5 nếu lửa đẹp, 3 nếu quá lửa)
 | 8 giây mỗi mẻ
 | thợ thổi bễ giữ nhiệt
 | 
| Bàn rèn
 | 5 phôi
 | 1 thỏi
 | 6 giây
 | thợ rèn
 | 
| Máy dập tiền
 | 1 thỏi
 | 10 vàng
 | 2 giây
 | không cần
 | 
- Tỉ lệ trong vách theo tầng: tầng 1 có 80% pha lê, 12% than, 8% đá thải; tầng 5 có 55% pha lê, 15% than, 30% đá thải. Mỗi vách vẫn có 2 ruby.

- Đá thải chiếm chỗ: phải khuân ra bãi thải (cạnh cổng), 50 viên đá thải bán được 1 vàng. Không sàng thì đá thải vào lò làm mẻ ra ít phôi hơn.

- Nhiệt lò từ 0 đến 100. Mỗi mẻ tốn 25 nhiệt; mỗi than cho 30 nhiệt; thợ thổi bễ cho 4 nhiệt mỗi giây. Vùng nung được: 40–100; vùng lửa đẹp: 60–85 (thêm 1 phôi); trên 95: quá lửa (mất 1 phôi). Nhiệt tự tụt 1 mỗi giây.

- Công thức mở theo tầng: phôi hồng (20 pha lê + 1 ruby + 2 than → 4 phôi hồng; thỏi hồng dập được 50 vàng); hợp kim lõi ở tầng 5.

- Thỏi có hai công dụng: dập thành vàng, hoặc làm vật liệu cho nâng cấp lớn. Đây là quyết định lặp lại suốt ván.

### 11.3 Thợ: phân công và tay nghề

- Sáu khâu: đào, xúc, khuân, sàng, thổi bễ, rèn. Thanh phân công có nút cộng trừ cho từng khâu; tổng bằng số thợ đang có. Đổi khâu thì thợ đi bộ tới chỗ mới.

- Mỗi thợ có tên và tay nghề riêng cho từng khâu, bậc 1 đến 5, lên bậc theo số việc đã làm ở khâu đó (bậc 2 sau 100 việc, bậc 5 sau 2.500). Mỗi bậc nhanh hơn 8%. Chuyển thợ sang khâu mới thì bắt đầu từ bậc của khâu mới, nên chuyển qua lại có giá.

- Mua thợ bằng vàng; thợ mới bước ra từ cổng nhà. Giờ ngủ giữ như đã bàn.

### 11.4 Đơn hàng

- Bảng đơn hàng mở ở tầng 3, luôn có 3 đơn. Ví dụ: "3 thỏi trong 120 giây: 45 vàng", "2 thỏi hồng trong 300 giây: 150 vàng và 1 ruby".

- Giao đúng hạn được hơn dập tiền khoảng 50%. Trễ hạn thì đơn biến mất, không bị phạt. Giao liên tiếp 3 đơn đúng hạn được thưởng thêm.

### 11.5 Nâng cấp phải thấy được

- Mỗi lần nâng cấp có ba lớp phản hồi: hiệu ứng tại chỗ (lóe sáng, bụi, thợ reo), ô nâng cấp trên giao diện nảy và đổi khung, và một dòng báo ngắn kèm tiếng.

- Mỗi nâng cấp có 3 bậc hình: cuốc sắt, cuốc thép, cuốc pha lê; lò nhỏ, lò hai ống khói, lò lớn có bễ; băng chuyền gỗ, băng chuyền sắt; xe goòng gỗ, xe goòng sắt. Đạt bậc mới thì hình trong cảnh đổi hẳn.

- Nâng cấp chia theo trạm, mỗi trạm 3–4 nâng cấp; món lớn tốn thỏi, không chỉ vàng; nhóm sau chỉ mở khi xong tầng tương ứng. Mục tiêu: không thể mua hết trong một tầng.

### 11.6 Thành tựu

- Sổ thành tựu 24 mốc, ví dụ: Thỏi đầu tiên; 10 mẻ lửa đẹp liên tiếp; Xong tầng 1 trong 6 phút; 100 đơn hàng; Thợ bậc 5 đầu tiên; Phá Lõi.

- Đạt mốc: thẻ nhỏ trượt vào góc trên, có huy hiệu và tiếng, tự tắt sau 4 giây, không che dây chuyền. Mỗi mốc thưởng 1–3 ruby.

### 11.7 Thứ tự làm

| Mốc
 | Nội dung
 | Ai làm
 | 
| E0
 | Mô hình kinh tế của chuỗi luyện và 5 tầng; danh sách hình
 | Codex; Antigravity
 | 
| E1
 | Chuỗi luyện lõi: sàng, lò theo mẻ có nhiệt và than, rèn, dập tiền, phân công thợ, khởi đầu 3 thợ
 | Opus
 | 
| E2
 | Mỏ 5 tầng: cảnh cuộn ngang, dời trại, xe goòng, đích tầng và Lõi
 | Opus
 | 
| E3
 | Nâng cấp theo trạm có 3 bậc hình và hiệu ứng; thành tựu
 | Opus
 | 
| E4
 | Đơn hàng, tay nghề, nhà thợ và giờ ngủ
 | Opus
 | 
| E5
 | Nhánh chuyên môn và Bản Vẽ viết lại theo chuỗi mới
 | Opus
 | Sau mỗi mốc: Codex soát chéo, chủ studio chơi thử và duyệt.

### 11.8 Rủi ro và điều phải đánh đổi

- Trụ cột "một cảnh duy nhất" và "ngắm cỗ máy" của mục 1 đổi thành "quản lý dây chuyền trong đường hầm dài". Game cần người chơi để ý nhiều hơn.

- Màn 384×216 quá chật cho phân công, đơn hàng, thành tựu: các bảng nhiều chữ sẽ là khung chữ quanh cảnh, không vẽ trong cảnh, cho tới khi có bộ chữ pixel tiếng Việt.

- Hiệu năng đang sát ngưỡng (5,4–5,7 ms mỗi khung, ngưỡng 6); cảnh cuộn ngang và thêm trạm buộc phải tối ưu phần ánh sáng trong E2.

- Hiệu ứng cộng tiền theo từng viên vừa làm sẽ chuyển sang lúc mẻ ra lò và lúc dập tiền.

- Khối lượng: 5 gói Opus, mỗi gói có soát chéo; cần khoảng 40 hình mới.

### 11.9 Thời kỳ: chế tạo phát minh để đổi cách chơi
Chủ studio yêu cầu thêm: người chơi chế tạo được món đồ mới, mỗi món lớn mở một thời kỳ mới làm dây chuyền hiện đại hơn và đổi cách chơi. Thời kỳ là xương sống của cả ván, gắn với 5 tầng ở mục 11.1: mỗi tầng có một loại quặng mới, quặng đó làm ra linh kiện, linh kiện lắp thành một Phát Minh, Phát Minh mở thời kỳ kế.

| Thời kỳ
 | Mở bằng
 | Quặng mới
 | Dây chuyền đổi thế nào
 | Người chơi phải tính gì
 | 
| 1. Thủ công
 | có sẵn
 | pha lê, than
 | Mọi việc bằng tay: cuốc, xẻng, khuân vác, lò đất
 | Chia 3–6 thợ cho 6 khâu; giữ lửa lò
 | 
| 2. Cơ khí
 | Phát Minh "Bánh Xe Nước" (8 thỏi + 6 bánh răng)
 | đồng
 | Đường ray và xe goòng thay khuân vác đường dài; búa máy ở bàn rèn; băng chuyền gỗ
 | Đặt ray tới đâu, mấy xe; thợ khuân dư chuyển sang khâu khác
 | 
| 3. Hơi nước
 | Phát Minh "Nồi Hơi" (12 thỏi đồng + 8 ống + 4 pít-tông)
 | sắt
 | Máy khoan hơi thay một nhóm thợ đào; băng chuyền chạy bằng hơi
 | Than giờ chia cho lò và nồi hơi; giữ áp suất trong vùng an toàn
 | 
| 4. Điện
 | Phát Minh "Máy Phát" (10 thỏi sắt + 20 dây đồng + 2 nam châm)
 | thạch anh
 | Đèn điện cho làm ca đêm; lò điện giữ nhiệt tự động; cánh tay máy xếp quặng
 | Công suất điện có hạn: bật máy nào, tắt máy nào; quá tải thì sập cầu dao
 | 
| 5. Pha lê
 | Phát Minh "Lõi Cộng Hưởng" (từ Lõi Cổ Đại)
 | lõi
 | Dây chuyền tự chạy hoàn toàn, thợ thành người trông máy
 | Phần thưởng cuối: chế độ ngắm, không còn gì phải lo
 | 
- Bàn chế tạo (mở ở tầng 2): thỏi thành linh kiện theo công thức, ví dụ 1 thỏi → 2 bánh răng (4 giây); 2 thỏi đồng → 3 ống (5 giây); 1 thỏi đồng → 4 dây đồng (3 giây); 1 ống + 1 bánh răng → 1 pít-tông (8 giây). Linh kiện dùng để lắp máy, nâng cấp trạm và làm Phát Minh.

- Lắp một Phát Minh là đích giữa của mỗi tầng: thanh tiến độ riêng, khi xong có màn chuyển thời kỳ khoảng 8 giây (cảnh tối lại, máy mới dựng lên, nhạc đổi, giao diện đổi khung theo thời kỳ).

- Mỗi thời kỳ bỏ bớt một nỗi lo cũ và thêm một nỗi lo mới, để người chơi không phải ôm hết mọi thứ cùng lúc: sang Cơ khí thì hết lo khuân đường dài; sang Hơi nước thì bớt lo số thợ đào nhưng phải lo áp suất; sang Điện thì lò tự giữ nhiệt nhưng phải lo công suất.

- Hình của cả cảnh đổi theo thời kỳ: giàn giáo gỗ thành giàn sắt, đèn lồng thành đèn điện, lò đất thành lò gạch rồi lò thép. Đây cũng là cách thực hiện mục 11.5.

### 11.10 Thứ tự làm sau khi có thời kỳ (thay bảng ở 11.7)

| Mốc
 | Nội dung
 | Ai làm
 | 
| E0
 | Mô hình kinh tế Thời kỳ 1 và 2; bảng công thức; danh sách hình
 | Codex; Antigravity
 | 
| E1
 | Thời kỳ 1 trọn vẹn: sàng, lò theo mẻ có nhiệt và than, rèn, dập tiền, phân công thợ, khởi đầu 3 thợ
 | Opus
 | 
| E2
 | Mỏ nhiều tầng: cảnh cuộn ngang, dời trại, đích tầng
 | Opus
 | 
| E3
 | Bàn chế tạo, Phát Minh "Bánh Xe Nước", màn chuyển sang Thời kỳ 2, xe goòng và búa máy
 | Opus
 | 
| E4
 | Nâng cấp theo trạm có 3 bậc hình và hiệu ứng; thành tựu; đơn hàng; tay nghề
 | Opus
 | 
| E5
 | Thời kỳ 3 (Hơi nước)
 | Opus
 | 
| E6
 | Thời kỳ 4 (Điện), Thời kỳ 5 và Lõi
 | Opus
 | 
| E7
 | Nhà thợ và giờ ngủ; nhánh chuyên môn và Bản Vẽ viết lại
 | Opus
 | Sau E3 là lần chơi thử quan trọng nhất: nếu việc chuyển từ Thủ công sang Cơ khí chưa làm người chơi thấy "sang trang", phải sửa trước khi làm ba thời kỳ sau.
Nhật ký thay đổi, 08/12/2026 (v3): thêm mục 11, chiều sâu hệ thống (mỏ 5 tầng, chuỗi luyện 4 trạm, phân công và tay nghề thợ, đơn hàng, nâng cấp thấy được, thành tựu). Chờ chủ studio duyệt.
