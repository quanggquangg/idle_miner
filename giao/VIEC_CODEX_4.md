# Việc cho Codex — đợt 4 (08/12/2026)

Loại: Logic. Thư mục dự án: `D:\Idle Mine`. Game "Mỏ pha lê" (idle đào mỏ pixel, web, `index.html` dựng từ `src/` bằng `python src/build.py`).

Đợt 3 đã nghiệm thu: lịch làm việc đạt; cân bằng V3 đạt 5/5; soát dòng đá: sai lệch duy nhất (`pile.dropSpread` 10 thay vì 4) là thay đổi có chủ ý của người điều phối để đống rộng tự nhiên hơn, giữ ±10.

Ranh giới: chỉ ghi file trong `codex/`. Không sửa `src/`, `index.html`, `agy/`, các file `.md` ở gốc. Chỉ dùng Python 3.10+ thư viện chuẩn và Node, không cài gói. Phụ thuộc: Không.

## Việc 1. Soát chéo bản "lò trả thưởng"

`src/game.js` và `index.html` trong thư mục là bản mới nhất (đã có `src/audio.js`, `src/payoff.js` của bạn được ghép vào). Đặc tả: `goi-viec-lo.md` ở gốc. Bạn là người kiểm độc lập như Việc 1 đợt 3: chỉ tin mã và kết quả tự chạy. Móc thử trong `window.__demo`: ngoài các móc cũ có `addBelt(n, ruby)`, `payoff()`, `caps()`, `setCarriers(bool)`, `setMining(bool)`, `give(pha lê, ruby)`, `buy(id)`, `sfxInit()`, `beltItems()`.

Tiêu chí:
1. `node codex/review_b.js` thoát mã 0 khi mọi phép đạt, in từng phép ĐẠT hoặc KHÔNG kèm số đo.
2. Có ít nhất các phép sau:
   - Tiền theo viên: chuyến 600 giây không mua gì, ở 20 mốc cách 30 giây: `state.crystals − 60` = `flow().delivered.n`.
   - Tiền khi giá trị viên lẻ: sau `give(100000, 10)` và mua A, B, D, E, F, I mỗi ô một cấp, cô lập dòng đá (`setMining(false)`, `setCarriers(false)`, `step` tới khi `flow().carried` và `flow().belt` bằng 0), `addBelt(40, false)`, `step(8000)`: pha lê tăng đúng `floor(40 × caps().value + valueAcc trước đó)`.
   - Bảo toàn có băng từng viên: tổng mọi chặng của `flow()` (trừ phần `injected`) = `120 + 2.880 × số vách` ở 20 mốc.
   - Số bay: trong chuyến 300 giây có mua A, B, D tới cấp 5 ngay khi đủ tiền, lấy mẫu mỗi 1/60 giây: `payoff().floats` không bao giờ dài hơn 3.
   - Bộ đếm: ở mọi mẫu của chuyến trên, `payoff().shownC` nằm giữa giá trị nhỏ nhất và lớn nhất của `state.crystals` trong 600 ms gần nhất (± 1).
   - Lò nhún: số nhịp nhún (`payoff().squashStarts`) trong 60 giây bất kỳ không vượt 201 (khoảng cách tối thiểu 300 ms), trừ các nhịp do ruby.
   - Âm thanh không đổi mô phỏng: chuyến 120 giây có gọi `sfxInit()` và `Sfx.setMuted(true)` ở giây 0 cho cùng `state` và `flow()` với chuyến không gọi.
   - Tất định: hai lần `?paused=1&t=120` cho `state`, `flow()`, `payoff()` giống hệt.
3. `codex/REVIEW_B.md` ≤ 80 dòng: dòng đầu `KẾT LUẬN: ĐẠT` hoặc `KHÔNG ĐẠT`; tối đa 10 lỗi (dòng mã, cách tái hiện, cách sửa nhỏ nhất); tối đa 5 rủi ro; điều chưa kiểm được.

## Việc 2. Mô hình cân bằng bản 4: khởi đầu ít thợ, có giờ ngủ

Chủ studio thấy vừa vào game đã có quá nhiều thợ. Hướng mới: khởi đầu 1 thợ đào, 1 thợ khuân, 1 thợ xúc; thợ mới do người chơi mua.

Nguồn: `codex/balance_v3.py`, `codex/BALANCE_V3.md`, `codex/schedule.js` của bạn. Đổi luật so với V3:
- Số thợ đào = `1 + B` (B tối đa 5). Số thợ khuân = `1 + D` (D tối đa 5). Các ô khác như V3.
- Thứ tự mở ô đổi: A, B, D không điều kiện; C cần B; E cần D; F cần E; G cần C.
- Giờ làm việc theo `SCHEDULE_CONFIG` mặc định: mỗi ngày 240 giây; thợ thứ i (đánh số chung: thợ đào trước, rồi thợ xúc, rồi thợ khuân) nghỉ trong khoảng `leaveAt` đến `returnAt`. Thợ đang nghỉ không đào, không xúc, không khuân; thợ khuân đang mang hàng thì giao nốt rồi mới nghỉ. Máy bắn đá không bắn khi thợ xúc nghỉ.
- Mục tiêu 1 đổi: lớp 1 phá xong trong 240–420 giây; lớp 2–5 mỗi lớp 480–900 giây; cả chuyến 2.400–3.300 giây.
- Mục tiêu 5 đổi: lần mua đầu trong 20 giây đầu; có ít nhất 4 lần mua trong 120 giây đầu; trong 5 lần mua đầu có ít nhất 3 ô khác nhau.
- Mục tiêu 2, 3, 4 giữ định nghĩa V3. Thu nhập 60 giây gần nhất vẫn tính cả lúc thợ ngủ.

Cách tìm: như V3 (chỉnh `hp[1..5]` theo từng lớp, quét giá gốc và `costGrow`); được thêm trục "hệ số tăng giá riêng cho B và D" trong {1,6; 2,2; 3,0}. Thời gian chạy tối đa 15 phút; thu hẹp thì ghi rõ.

Tiêu chí:
1. `python codex/balance_v4.py --self-test` thoát mã 0 với ≥ 12 phép kiểm, giữ các phép bảo toàn; thêm phép: trong pha đêm (0,76–0,96 của ngày) số viên đào được bằng 0.
2. `python codex/balance_v4.py` tạo `codex/BALANCE_V4.md` (≤ 110 dòng) và `codex/balance_v4.json`.
3. `BALANCE_V4.md` dòng đầu "Bộ số đạt N/5 mục tiêu"; bảng "Dán vào CONFIG" (`hp` 5 số, `v`, giá gốc A–G, `costGrow`, hệ số riêng B và D nếu dùng); bảng thời gian 5 lớp và cả chuyến; 8 lần mua đầu tiên (giây, ô); số thợ đào và thợ khuân ở các phút 1, 3, 5, 10, 20; kết quả từng mục tiêu kèm số đo; phần trăm thời gian chuyến mà toàn bộ thợ đang ngủ.
4. Nếu N < 5: mục tiêu nào hỏng, hỏng bao nhiêu, xung đột với mục tiêu nào.
5. Mục "So với V3" 5–8 dòng: chuyến dài hơn hay ngắn hơn, nhịp mua đầu game đổi thế nào, giờ ngủ làm mất bao nhiêu phần trăm sản lượng.

## Báo cáo

Ghi `codex/BAO_CAO_4.md` ≤ 200 từ: mỗi việc ĐẠT hoặc CHƯA, lệnh đã chạy và kết quả, chỗ còn yếu, câu hỏi cho người viết gói việc.
