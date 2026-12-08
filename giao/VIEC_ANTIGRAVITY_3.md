# Việc cho Antigravity — đợt 3 (08/12/2026)

Loại: Hình-Cảm giác. Thư mục dự án: `D:\Idle Mine`. Game "Mỏ pha lê": idle đào mỏ pixel art cỡ rất nhỏ (màn 384×216), ấm, êm mắt, nhân vật lùn dễ thương.

Đợt 2 của bạn đã nghiệm thu đạt 13/13 hình. Trả lời hai câu hỏi: bánh răng và lửa sẽ nhún theo thân lò (việc của người ghép); cán cuốc sát màu áo ở biến thể B để nguyên.

Đợt này vẽ hình cho tính năng "thợ làm theo giờ, tối về nhà ngủ" và vài hình dự phòng.

Ranh giới: chỉ ghi file trong `agy/`. Không sửa `src/`, `index.html`, `codex/`, các file `.md` ở gốc, và các file đợt 1, đợt 2 của bạn. Phụ thuộc: Không.

## Định dạng (như đợt 2)

Một file chữ `agy/sprites_dot3.txt`. Mỗi hình: dòng `@tên` (thêm ` e=XY` nếu có mã màu tự phát sáng), rồi các dòng điểm ảnh, mỗi ký tự một điểm, `.` là trong suốt, mọi dòng của một hình dài bằng nhau; nhiều khung ngăn bằng dòng `#frame`, mọi khung cùng khổ. Chỉ dùng 35 mã màu của `src/pal.json`. Viền ngoài hình bóng dùng `o`, trừ biểu tượng và hình ghi "không viền". Nhân vật quay mặt sang phải; game tự lật gương. Nguồn sáng từ trên bên trái.

Hình gốc trong `src/sprites.txt` (file đã cập nhật, đọc lại): `@loader_idle` (thợ xúc, 14×14, 2 khung), `@loader_scoop`, `@miner_ready`, `@carrier_walk`, `@lantern`. Hình của bạn: `miner_walk`, `miner_yawn` trong `agy/sprites_dot2.txt`; `home_gate_a`, `home_sign_b`, `sleep_z` trong `agy/sprites_nha_tho.txt`.

## Danh sách hình

| # | Tên | Khổ | Khung | Mô tả |
|---|---|---|---|---|
| 1 | `loader_walk` | 14×14 | 4 | Thợ xúc đi bộ về nhà, xẻng vác trên vai. Đầu, mũ, áo chép từ `@loader_idle` khung 0; chân và độ nhún theo đúng `miner_walk` của bạn; cán xẻng `h`, lưỡi `t`, `w` |
| 2 | `loader_yawn` | 14×14 | 2 | Thợ xúc ngáp: khung 0 đứng chống xẻng, khung 1 tay che miệng, mắt nhắm. Mũ giữ nguyên |
| 3 | `bell e=H` | 7×10 | 3 | Chuông báo giờ treo cạnh cổng nhà: giá treo gỗ `g`, `h`, chuông đồng `p`, `q`, `r`, một điểm sáng `H`. Khung 0 đứng yên, khung 1 lắc trái, khung 2 lắc phải |
| 4 | `clock_frame` | 13×13 | 1 | Khung đồng hồ ngày đêm trên giao diện: vành tròn màu `4`, `5`, lòng trong suốt 9×9 ở chính giữa (để đặt `ic_sun` hoặc `ic_moon`), nền vành `2`. Không viền `o` |
| 5 | `lantern_dim e=H` | bằng khổ phần đèn của `@lantern` | 1 | Đèn lồng ban đêm vặn nhỏ: chép phần đèn lồng (không lấy quầng sáng) của `@lantern`, lõi sáng đổi `I` thành `H`, `H` thành `G`. Ghi khổ bạn dùng vào ghi chú |
| 6 | `gate_window_night e=HI` | 25×34 | 2 | `home_gate_a` khung 1 (cửa đóng) về đêm: khung 0 đèn trong nhà còn sáng (như gốc), khung 1 đèn đã tắt (các ô kính đổi sang `2`, `3`, một ô còn ánh `G` mờ) |
| 7 | `sleep_z_big e=I` | 7×7 | 3 | Chữ z bay lên từ cổng, to hơn `sleep_z` để đọc được ở cỡ thật: nét dày 1 điểm, ruột 5×5, viền `o`. Ba khung: z nhỏ 3×3, z vừa 4×4, z lớn 5×5, cùng căn đáy trái |
| 8 | `rock_chunk_a`, `rock_chunk_b`, `rock_chunk_c` | 6×6, 8×7, 10×8 | 1 mỗi hình | Mảng pha lê vỡ rơi từ vách (dự phòng cho kiểu vách sập thành mảng): khối góc cạnh, màu a, b, c, d, một cạnh sáng `e`, viền `o` |

## Tiêu chí

1. `agy/sprites_dot3.txt` có đủ 10 hình đúng tên và số khung; khổ đúng bảng (riêng hình 5 theo khổ bạn ghi); mọi dòng trong một hình dài bằng nhau; không ký tự nào ngoài `.` và 35 mã của `src/pal.json`.
2. Hình 1 và hình 2 khung 0: đầu và mũ trùng từng điểm với `@loader_idle` khung 0 (hình 1 được dời cả khối 1 điểm theo nhịp bước). Bề ngang thân không đổi giữa các khung của hình 1.
3. Hình 6: mọi điểm ngoài các ô kính trùng với `home_gate_a` khung 1.
4. Hình 4: 81 điểm của ô 9×9 chính giữa đều là `.`.
5. Mỗi hình có ảnh xem trước phóng 8 lần trên nền `#2c3158` trong `agy/xem3/<tên>.png` (nhiều khung xếp ngang). Thêm `agy/xem3/00_bang_tong_hop.png` (mọi hình cỡ thật và ×4) và `agy/xem3/01_canh_dem.png`: ghép cỡ ×4 gồm cổng `gate_window_night` khung 0, biển `home_sign_b`, `bell`, `sleep_z_big`, một `loader_walk` và một `miner_walk` đang đi về phía cổng, trên nền `#12142a`.
6. (Định tính, bằng chứng là hai ảnh ghép) Ở cỡ thật vẫn nhận ra: thợ xúc khác thợ đào nhờ cái xẻng; chuông đang lắc; chữ z đọc được là z.

## Báo cáo

Ghi `agy/GHI_CHU_3.md` ≤ 200 từ: hình nào hài lòng, hình nào còn yếu và vì sao, khổ của hình 5, câu hỏi cho người viết gói việc.
