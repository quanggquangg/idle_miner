# Việc cho Antigravity — đợt 4 (08/12/2026)

Loại: Hình-Cảm giác. Thư mục dự án: `D:\Idle Mine`. Game "Mỏ pha lê": idle đào mỏ pixel art cỡ rất nhỏ (màn 384×216), ấm, êm mắt, cozy.

Đợt 3 của bạn đã nghiệm thu đạt 10/10 hình. Trả lời câu hỏi: `lantern_dim` 5×6 là đủ, người ghép tự vẽ bù (4, 3); `rock_chunk_*` thêm `e=e` cho cạnh sáng (người ghép tự thêm, bạn không cần sửa).

Đợt này làm ba nhóm: (A) đá quý ruby cho ra dáng đá quý, (B) mảnh pha lê đa dạng hơn cho đống đá, (C) đồ trang trí cozy quanh nhà thợ.

Bối cảnh nhóm A: chủ studio chê viên ruby trong vách chỉ là một chấm đỏ, không giống đá quý. Người điều phối đã vẽ tạm `@ruby_gem` (7×6) trong `src/sprites.txt`; bạn vẽ bản đẹp hơn hẳn để thay.

Ranh giới: chỉ ghi file trong `agy/`. Không sửa `src/`, `index.html`, `codex/`, các file `.md` ở gốc, và các file đợt trước của bạn. Phụ thuộc: Không.

## Định dạng (như các đợt trước)

Một file chữ `agy/sprites_dot4.txt`. Mỗi hình: dòng `@tên` (thêm ` e=XY…` liệt kê các mã màu tự phát sáng), rồi các dòng điểm ảnh, mỗi ký tự một điểm, `.` là trong suốt, mọi dòng của một hình dài bằng nhau; nhiều khung ngăn bằng dòng `#frame`, mọi khung cùng khổ. Chỉ dùng 35 mã màu của `src/pal.json`. Nguồn sáng từ trên bên trái. Đồ vật có viền `o`, trừ hình ghi "không viền".

Hình gốc để bám theo trong `src/sprites.txt` (file đã cập nhật, đọc lại): `@ruby_gem`, `@ruby` (5×5), `@shard3`, `@shard4`, `@shard5`, `@star`, `@lantern`. Dải đỏ của bảng màu: `R` (tối nhất), `S`, `T`, `U` (hồng sáng); điểm lóe trắng dùng `w` hoặc `I`. Dải pha lê: `a`, `b`, `c`, `d`, `e`.

## Danh sách hình

| # | Tên | Khổ | Khung | Mô tả |
|---|---|---|---|---|
| 1 | `ruby_gem_a e=RSTUw` | 7×6 | 4 | Ruby cắt kiểu kim cương (mặt bàn phẳng trên, nhọn dưới), viền bằng `R` (không dùng `o`). Có các mặt cắt rõ: mặt trái trên sáng `U`, giữa `T`, phải và dưới `S`. Khung 0 đứng yên; khung 1–3 một vệt sáng `w` rộng 1 điểm quét chéo từ trái trên xuống phải dưới |
| 2 | `ruby_gem_b e=RSTUw` | 9×8 | 4 | Ruby lớn cắt kiểu bát giác (emerald cut): mặt bàn chữ nhật ở giữa, bốn góc vát. Cùng cách viền, cùng 4 khung quét sáng |
| 3 | `ruby_gem_c e=RSTUw` | 7×9 | 4 | Ruby hình giọt nước (nhọn trên, tròn dưới). Cùng cách viền, cùng 4 khung quét sáng |
| 4 | `ruby_tumble e=STU` | 5×5 | 4 | Viên ruby đang rơi, lộn vòng: 4 khung xoay 90 độ mỗi khung, bám hình `@ruby`. Không viền |
| 5 | `shard3_b`, `shard3_c` | 3×3 | 1 mỗi hình | Hai biến thể của `@shard3`, khác hướng mặt sáng. `e=de`. Không viền |
| 6 | `shard4_b`, `shard4_c` | 4×4 | 1 mỗi hình | Hai biến thể của `@shard4`: một mảnh nghiêng trái, một mảnh dẹt. `e=de`. Không viền |
| 7 | `shard5_b`, `shard5_c` | 5×5 | 1 mỗi hình | Hai biến thể của `@shard5`: một mảnh nhọn dựng đứng, một cụm hai tinh thể dính nhau. `e=de`. Không viền |
| 8 | `ore_bit`, `ore_bit_ruby` | 2×2 | 1 mỗi hình | Viên đá nhỏ trên băng chuyền: pha lê (`d`, `c`, `c`, `b`), ruby (`U`, `T`, `T`, `S`). `e=d` và `e=TU`. Không viền |
| 9 | `campfire e=GHI` | 9×10 | 4 | Đống lửa trại nhỏ trước nhà thợ: ba khúc củi `g`, `h`, `n` xếp chụm, vài hòn đá kê `3`, `4`, ngọn lửa F, G, H, I đổi dáng qua 4 khung, không nháy sáng tối đột ngột |
| 10 | `stool` | 5×4 | 1 | Ghế đẩu gỗ `g`, `h`, `p` |
| 11 | `clothesline` | 23×9 | 2 | Dây phơi căng giữa hai cọc gỗ, treo ba món: áo xanh `u`, `v`, khăn đỏ `x`, `y`, tất trắng `t`, `w`. Khung 1 đồ phơi đung đưa lệch 1 điểm |
| 12 | `cat_sleep` | 9×5 | 2 | Mèo cuộn tròn ngủ, lông màu `n`, `p`, `q`, viền `o`. Khung 1 lưng phồng lên 1 điểm (thở) |
| 13 | `mushroom_glow e=de` | 5×5 | 2 | Cụm hai nấm hang phát sáng xanh: thân `3`, `4`, mũ `c`, `d`, chấm `e`. Khung 1 sáng hơn một bậc. Không viền |

## Tiêu chí

1. `agy/sprites_dot4.txt` có đủ 18 hình đúng tên, khổ, số khung; mọi dòng trong một hình dài bằng nhau; không ký tự nào ngoài `.` và 35 mã của `src/pal.json`.
2. Hình 1–3: khung 0 không có mã `w`; mỗi khung 1–3 có từ 1 đến 3 điểm `w`; hình bóng (tập điểm khác `.`) giống nhau ở cả 4 khung.
3. Hình 4: cả 4 khung có cùng số điểm khác `.`.
4. Hình 5–7: mỗi biến thể dùng tối đa 4 màu và khác bản gốc cùng cỡ ít nhất 3 điểm.
5. Hình 12: hai khung khác nhau tối đa 8 điểm.
6. Mỗi hình có ảnh xem trước phóng 8 lần trên nền `#2c3158` trong `agy/xem4/<tên>.png` (nhiều khung xếp ngang). Thêm ba ảnh ghép:
   - `agy/xem4/00_bang_tong_hop.png`: mọi hình cỡ thật và ×4.
   - `agy/xem4/01_ruby_trong_vach.png`: ba kiểu ruby (khung 0 và khung 2) đặt trên một mảng nền pha lê 20×40 tô các sọc dọc `d`, `c`, `e`, `c`, `b` (giống phiến pha lê của game), cỡ thật và ×8.
   - `agy/xem4/02_dong_da.png`: một đống tam giác rộng 60 cao 30 tô nền `b`, rải 80 mảnh trộn đều 9 loại (3 gốc + 6 biến thể), cạnh một đống y hệt chỉ rải 3 loại gốc, ×4.
7. (Định tính, bằng chứng là ba ảnh ghép) Ở cỡ thật: ruby đọc ra là đá quý có mặt cắt chứ không phải chấm đỏ; đống 9 loại trông tự nhiên hơn đống 3 loại mà không rối; lửa trại, mèo, dây phơi nhận ra được.

## Báo cáo

Ghi `agy/GHI_CHU_4.md` ≤ 200 từ: kiểu ruby nào bạn khuyên dùng trong vách và vì sao; hình nào còn yếu; câu hỏi cho người viết gói việc.
