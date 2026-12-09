KẾT LUẬN: KHÔNG ĐẠT

Ngày kiểm: 09/12/2026. Đặc tả: goi-viec-nha-tho.md, ưu tiên mục 1b; phần mèo theo yêu cầu đợt 6.
Chỉ tạo codex/review_c.js, codex/REVIEW_C.md, codex/BAO_CAO_6.md; không sửa game, không tạo ảnh.
Lệnh: node codex/review_c.js — 15/16 phép ĐẠT, 1 KHÔNG, mã thoát 1.
Lệnh: node --check codex/review_c.js — đạt, mã thoát 0.

Phương pháp: Node v24.21.0, chỉ thư viện chuẩn; chạy nguyên hai script từ index.html trong VM độc lập.
Không thay hàm mô phỏng; dùng DOM/canvas giả lập và gọi __demo. Mỗi phép có môi trường mới.
C00 dựng nội dung trong bộ nhớ để đối chiếu nguồn; không gọi src/build.py và không ghi index.html.
Các mã C00–C15 dưới đây là mã của bộ kiểm này, không trùng hệ C1–C14 của evidence/check.py.

Lỗi đã xác nhận (2):
1. Sai máu vách — src/game.js:8; bản dựng index.html:291.
   Tái hiện: tại ?paused=1&t=0 gọi __demo.caps(), hoặc chạy C12 của bộ kiểm.
   Thực tế: [0.375,7.85835,14.07365,17.05956,18.75644]; yêu cầu: [0.5,10.4778,18.76487,22.74608,25.00858].
   Sai số lớn nhất 6.25214; máu đầu 0.375 thay vì 0.5. Chạy thật sang lớp 2 cũng trả 7.85835 thay vì 10.4778.
   Sửa nhỏ nhất: thay đúng 5 số ở CONFIG.wall.hp rồi dựng lại index.html; việc sửa nằm ngoài quyền lượt này.
2. Hoạt cảnh liếm chân không thể chạy — src/game.js:974 (cấu hình cat_lick tại :79).
   Tái hiện: C13 lấy mẫu 18.000 khung, kittyGo mỗi 300 khung; thấy ear/wake/stretch/sit/look/walk/curl, không thấy lick.
   Mã xác nhận queue luôn có look, không có đường gán lick; đây không chỉ là thiếu mẫu ngẫu nhiên.
   Sửa nhỏ nhất: cho phần tử look đầu của queue chọn PR() < 0.5 ? 'lick' : 'look'; chạy lại C09/C13.
   C13 chỉ chấm tính hợp lệ/tách mô phỏng; danh sách hoạt cảnh chưa gặp là chẩn đoán, không áp hạn 300s cho RNG.

Số đo tự chạy:
| Phép | Kết quả |
|---|---|
| C01–C03 | t=0: 1 đào, 1 xúc, 1 khuân, đều post; giá/điều kiện C/E/F/G/I đúng; giá kế B/D/A=256/128/66. |
| C04 | t=0 cộng 48 bước 10s = 49 mẫu tới 480s; không mua; tổng 3000, số vách 1, sai số 0. |
| C05 | Mỗi đêm 29 mẫu: mọi thợ home; removed=1402/2568; delivered=(180,0)/(415,1), đều không đổi. |
| C06 | B3/D2 trước 150s; 6600 bước, 26336 so sánh; max Δx=0.433333, Δy=1; chỉ miễn bước xuất hiện tại cửa. |
| Lịch trong C06 | Trễ rời post tối đa 2.016667s ≤8s; vào nhà hết 184.216667s; trễ ra tối đa 0.016667s; ở post hết lúc 256s. |
| Giao hàng trong C06 | carried=0 khi mọi thợ khuân home; removed từ 1960 ở 200s lên 2110 ở 256s. |
| C07 | Mua B tại 210s; kiểm 1801 mẫu; lần đầu ra 230.416667s, pha dawn. |
| C08–C09 | Hai URL t=300 giống hệt; 60 lần kittyGo, 60 mốc so sánh, cả ánh sáng off/new đều giữ state/flow/workers. |
| C13 | Render mỗi khung trong 300s vẫn cùng kết quả; mèo khác đối chứng ở 56/60 mốc C09, nên tác động thử có hiệu lực. |
| C10 | Không #bMute; 4 sự kiện chuột + 3 phím/môi trường: 0 AudioContext, cả chuẩn và webkit; đối chứng sfxInit tạo 1. |
| C11 | Ngay bước sau mua A/B/D: shownC=crystals=100030/99900/99980; không giao hàng cùng bước, đúng 1b.15. |
| C12 | Không đạt bảng máu; hệ số giá trị lớp 2 đúng 2.25; bảo toàn sau thay vách đúng 5880 viên/2 vách. |
| C14–C15 | Trần 6 đào/6 khuân; sleep=0 tại 250s gỡ 2085 ô so với 1504; tắt ngủ vẫn giữ đồng hồ night. |

Rủi ro (2):
- drawKitty tại src/game.js:991 khởi tạo sim.kitty và dùng PR khi vẽ lần đầu; có thể đổi hoạt cảnh môi trường theo nhịp render. Các đối chứng chưa thấy ảnh hưởng mô phỏng.
- Chuột/phím và canvas trong bộ kiểm là giả lập; kết quả âm thanh không thay thế thao tác đầu vào trên trình duyệt thật.

Chưa kiểm: trình duyệt thật/Web Audio thật, bảng màu và chất lượng hình, độ chồng sprite, L12/B9 ≤6ms, toàn bộ phép cũ và mọi tổ hợp mua sát chuyển pha.
Không chạy evidence/check.py vì nó dùng Playwright/Pillow ngoài thư viện chuẩn và ghi ảnh vào evidence/; không dựng lại game do ranh giới chỉ ghi codex/.
SHA-256 index.html sau chuẩn hóa LF: 7b5d38944d06c228a1d6ba64122d0491c40993c9bf6ded0740f2475db77ab1bd.
