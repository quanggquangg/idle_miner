# Soát chéo 08/12/2026

Dòng dưới thuộc `src/game.js`. Tái hiện bằng `node codex/review_checks.js`; số đo trong `review_evidence.json`. Chỉ thay cấu hình trong bộ nhớ của tiến trình kiểm.

## Lỗi hiện tại

- **Lớn — 413, 577, 626, 687:** mảnh vỡ, tia lửa, splash và nhấp nháy lửa dùng `R`, làm hình ảnh ảnh hưởng gameplay; tái hiện: đặt `miner.sparks=0`, chạy lại 60 giây, pha lê/ruby đổi từ **240/3 thành 230/6**; sửa nhỏ nhất: chuyển các lần rút ngẫu nhiên thuần hình ảnh sang `PR`, giữ `R` cho quặng/đạn, `ER` cho xói vách.
- **Nhỏ — 440–445, 977:** vị trí bụi phụ thuộc `drawnShift` chỉ cập nhật khi render, nên cùng số tick nhưng lịch vẽ khác cho hình khác; tái hiện: 600 tick có/không cập nhật canvas phiến cho cùng state nhưng toàn bộ bụi cuối lệch **6 px**; sửa: dùng shift mô phỏng khi sinh bụi.
- **Nhỏ — 12, 569, 1098–1099:** thợ sau bổ hụt vách vì đứng x=298 nhưng sát thương vẫn đặt tại x=316; tái hiện: mua A rồi B hai lần, khung chạm của thợ thứ năm có đầu cuốc xa nhất x=308; sửa: dịch cuốc/thân thợ sau tới điểm chạm trong khung bổ.
- **Nhỏ — 1372:** `step` làm tròn độc lập mỗi lần gọi, thời gian phụ thuộc cách chia lệnh; tái hiện: `step(1000)` chạy 60 tick, 100 lần `step(10)` chạy 100 tick; sửa: giữ phần dư thời gian giữa các lệnh, vẫn tick cố định 1/60 giây.

## Rủi ro gói vật lý

- **§4, L10:** chỉ kiểm ngưỡng trước nhát bổ có thể vượt 280; giới hạn ô gỡ theo chỗ trống, giữ phần sát thương chưa giải quyết, kể cả nhiều thợ cùng tick.
- **§5:** kiểm “đống chưa đầy” không giữ chỗ cho thìa/bọc đang bay; 1.999 hạt vẫn nhận thêm 30; dự trữ dung lượng trước khi bắn.
- **§5–6, L1:** cột rơi có thể đầy trước tổng cap; quy định tìm cột trống và quyền sở hữu duy nhất khi chuyển shovel→spoon→clump→pile.
- **§2, §6.4:** ruby hiện cộng `state.rubies`, ô I tăng giá trị pha lê (650–668, 373), mâu thuẫn một viên=một pha lê; chốt ngoại lệ ruby/I và đếm `delivered` theo số viên, không theo tiền.
- **§6.4:** điểm lấy hàng mới thay đổi theo lưới; phải đổi `target` trong `updateCarriers`, không chỉ đoạn lấy hàng; giữ `{n,ruby}` trên khay/băng chuyền để lò không mất hàng.
- **L7:** thợ khuân vẫn lấy đá trong 10 giây, nên đống không nhất thiết tăng đúng 60; tắt khuân hoặc cộng phần tăng ở carried/belt/delivered.
- **L6:** đầy lại ngay khi vỡ nhưng sau thời gian nghỉ thợ được đào tiếp; mốc 700 ms không đảm bảo vách nguyên; lấy mẫu tại refill hoặc khóa sát thương hết cửa sổ kiểm.
- **§6.2, L8:** ruby nổi từng hàng/10 tick, không lập tức nằm trên mặt; định nghĩa “yên” gồm cả việc ruby đổi chỗ, cho đủ thời gian nổi.
- **L12:** cập nhật mọi hạt và pháp tuyến làm tăng chi phí; đo riêng tick/render, phân vị và cực đại sau nâng cấp, không suy ra đạt từ giới hạn 14 mảnh cũ.

## Phạm vi kiểm

Hai lần chạy 60 giây cho cùng state/mặt vách; `ER` không đổi khi thêm sự kiện môi trường. Chạy 10 phút với nâng cấp tối đa chưa thấy mảng tăng vô hạn. Chrome headless lỗi khởi động GPU/quyền tiến trình; **chưa xác nhận ≤6 ms/khung**, không dùng canvas giả để kết luận hiệu năng. Snapshot thiếu `evidence/check.py` và `src/glyph_order.txt`.
