# Việc cho Antigravity — đợt 2 (08/12/2026)

Loại: Hình-Cảm giác. Thư mục dự án: `D:\Idle Mine`. Game: "Mỏ pha lê", game idle đào mỏ pixel art cỡ rất nhỏ (màn 384×216), phong cách ấm, êm mắt, nhân vật lùn dễ thương.

Bạn đã làm đợt 1 (`agy/sprites_nha_tho.txt`). Đợt này vẽ hình cho hai tính năng sắp làm: (B) khoảnh khắc đá vào lò được cộng tiền, (C) thợ đi về nhà ngủ khi trời tối.

Ranh giới: chỉ ghi file trong `agy/`. Không sửa `src/`, `index.html`, `codex/`, các file `.md` ở gốc, và không sửa các file đợt 1 của bạn. Phụ thuộc: Không.

## Định dạng (giống đợt 1)

Một file chữ `agy/sprites_dot2.txt`. Mỗi hình: dòng `@tên` (thêm ` e=XY` nếu có mã màu tự phát sáng), rồi các dòng điểm ảnh, mỗi ký tự một điểm, `.` là trong suốt, mọi dòng của một hình dài bằng nhau. Nhiều khung ngăn bằng dòng `#frame`, mọi khung cùng khổ. Chỉ dùng 35 mã màu trong `src/pal.json`. Viền ngoài hình bóng dùng `o`, trừ các biểu tượng 9×9 và các hình ghi "không viền" (biểu tượng theo cách vẽ của `@ic_A`: không viền `o`). Nhân vật vẽ quay mặt sang phải như hình gốc; game tự lật gương khi cần. Nguồn sáng: từ trên bên trái, cộng lửa lò ấm ở bên trái cảnh.

Hình gốc để bám theo nằm trong `src/sprites.txt`: `@furnace` (54×48), `@fire` (8×8, 3 khung), `@miner_ready` (14×14), `@carrier_walk` (7×10, 4 khung), `@ic_G` (9×9), `@smoke2`. Cổng nhà: `@home_gate_a` trong `agy/sprites_nha_tho.txt` (25×34, 2 khung: khung 0 cửa mở tối, khung 1 cửa đóng có ô kính sáng). Lò bám theo `@furnace` đang có trong `src/sprites.txt`; nếu sau này nóc lò đổi, người viết gói việc tự chỉnh lại.

## Danh sách hình

| # | Tên | Khổ | Khung | Mô tả |
|---|---|---|---|---|
| 1 | `furnace_squash e=HI` | 54×50 | 2 | Lò bị "nhún" khi nuốt đá. Khổ cao hơn bản gốc 2 hàng, hình căn đáy (bản gốc đặt vào khổ này sẽ có 2 hàng trống ở trên). `@furnace` có ba hàng giống hệt nhau liền nhau (hàng 13, 14, 15 đếm từ 0). Khung 0 (lún): bỏ 2 trong 3 hàng đó, nên có 4 hàng trống ở trên. Khung 1 (bật): chép thêm 1 hàng đó, nên có 1 hàng trống ở trên. Sau đó được chỉnh tay tối đa 20 điểm mỗi khung để vành nóc và đai lò trông bị ép hoặc kéo. Không đổi cột nào |
| 2 | `fire_flash e=HI` | 12×12 | 3 | Lửa bùng to khi đá vào lò: bùng, to nhất, thu lại. Căn giữa đáy; màu F, G, H, I |
| 3 | `puff` | 9×7 | 4 | Cụm khói phụt khỏi ống khói: nhỏ đặc, nở, loãng, gần tan. Chỉ dùng s, t, w, không viền `o` |
| 4 | `ore_fly e=de` | 3×3 | 2 | Viên pha lê bay lên bộ đếm tiền, 2 khung lấp lánh nhẹ. Màu c, d, e |
| 5 | `ruby_burst e=TU` | 11×11 | 4 | Tia nổ nhỏ khi ruby vào lò: chấm, sao 4 cánh, sao 8 cánh thưa, vài chấm tàn. Màu S, T, U, không viền |
| 6 | `miner_walk e=H` | 14×14 | 4 | Thợ đào đi bộ về nhà, cuốc vác trên vai (cán `h` chéo qua vai, đầu cuốc `t`, `w` ở sau lưng phía trên). Đầu, mũ, đèn mũ, áo chép từ `@miner_ready` khung 0; chân bước theo nhịp `@carrier_walk`. Cả khối đầu và thân được nhún lên xuống 1 điểm; chân dài ngắn theo đó để ở khung chạm đất bàn chân nằm trên hàng 13. Bề ngang thân không đổi giữa các khung |
| 7 | `miner_yawn e=H` | 14×14 | 2 | Thợ đào ngáp trước khi về: khung 0 đứng (cuốc chống đất), khung 1 tay che miệng, mắt nhắm. Khung 1 được đổi các điểm mặt và tay; mũ và đèn mũ giữ nguyên |
| 8 | `home_gate_a_half e=HI` | 25×34 | 1 | Khung chuyển giữa cửa đóng và cửa mở của `home_gate_a`: cánh cửa hé một nửa, nửa còn lại là bên trong tối như khung 0, có một vệt sáng ấm H, I rộng 1–2 điểm ở mép cánh cửa |
| 9 | `ic_G2` | 9×9 | 1 | Biểu tượng nâng cấp máy bắn đá (thìa máy bắn có vài viên đá), thay biểu tượng súng cũ `@ic_G`. Cùng cách viền và độ đậm với `@ic_A` |
| 10 | `ic_mute_on`, `ic_mute_off` | 9×9 | 1 mỗi hình | Loa có sóng âm; loa gạch chéo |
| 11 | `ic_sun e=HI`, `ic_moon e=w` | 9×9 | 1 mỗi hình | Mặt trời và trăng khuyết cho đồng hồ ngày đêm |

## Tiêu chí

1. `agy/sprites_dot2.txt` có đủ 13 hình đúng tên, khổ, số khung ở bảng trên; mọi dòng trong một hình dài bằng nhau; không ký tự nào ngoài `.` và 35 mã của `src/pal.json`.
2. Hình 6 và hình 7 khung 0: đầu và mũ trùng từng điểm với `@miner_ready` khung 0 (hình 6 được dời cả khối lên xuống 1 điểm). Hình 8: mọi điểm ở cột 0–6 và 20–24, và ở hàng 0–7 và 31–33, trùng với `home_gate_a` khung 0.
3. Hình 1: 26 hàng đáy của cả hai khung trùng từng điểm với 26 hàng đáy của `@furnace`, trừ các điểm đã chỉnh tay; số màu không tăng so với `@furnace`.
4. Mỗi hình có ảnh xem trước phóng 8 lần trên nền `#2c3158` trong `agy/xem2/<tên>.png` (hình nhiều khung xếp ngang). Thêm `agy/xem2/00_bang_tong_hop.png` (mọi hình cỡ thật và ×4) và `agy/xem2/01_lo_3_khung.png` (lò gốc, lún, bật đặt cạnh nhau cùng vạch đáy, ×4).
5. (Định tính, bằng chứng là `00_bang_tong_hop.png`, bố cục tùy bạn) Nhìn ở cỡ thật (×1) vẫn nhận ra: lò lún rồi bật; thợ đang đi; cửa đang mở; loa bật và loa tắt khác nhau.

## Báo cáo

Ghi `agy/GHI_CHU_2.md` ≤ 200 từ: hình nào bạn hài lòng, hình nào còn yếu và vì sao, câu hỏi cho người viết gói việc.
