# Việc cho Codex — đợt 5 (08/12/2026): con mèo của mỏ

Loại: Hình-Cảm giác. Thư mục dự án: `D:\Idle Mine`. Game "Mỏ pha lê": idle đào mỏ pixel art cỡ rất nhỏ (màn 384×216), ấm, êm mắt, cozy.

Việc này vốn giao Antigravity nhưng Antigravity đã hết hạn mức, nên chuyển cho bạn. Đây là vẽ pixel art bằng cách đặt từng điểm ảnh trong file chữ (không sinh ảnh bằng AI). Xem cách các đợt trước làm trong `agy/sprites_dot4.txt` và `agy/sprites_dot3.txt` để theo đúng định dạng và mức chi tiết.

Chủ studio thích con mèo ngủ (`cat_sleep` trong `agy/sprites_dot4.txt`, chỉ đọc) và muốn nó có thêm vài hoạt động. Mèo sống ở dải mặt đất trước bệ đá của lò (ấm), thỉnh thoảng dậy vươn vai, ngồi liếm chân, đi vài bước sang chỗ khác rồi ngủ tiếp.

Ranh giới: chỉ ghi file trong `codex/`. Không sửa `src/`, `index.html`, `agy/`, các file `.md` ở gốc. Phụ thuộc: Không.

## Định dạng (như các đợt trước)

Một file chữ `codex/sprites_meo.txt`. Mỗi hình: dòng `@tên`, rồi các dòng điểm ảnh, mỗi ký tự một điểm, `.` là trong suốt, mọi dòng của một hình dài bằng nhau; nhiều khung ngăn bằng dòng `#frame`, mọi khung cùng khổ. Chỉ dùng 35 mã màu của `src/pal.json`. Mèo quay mặt sang phải (game tự lật gương). Nguồn sáng từ trên bên trái.

Giữ đúng con mèo của `cat_sleep`: lông `n`, `p`, `q`, viền `o`, cùng cỡ đầu và độ dày thân, để các hoạt cảnh nối với nhau không thấy đổi mèo. Mọi hình căn đáy (hàng cuối là hàng chân hoặc bụng chạm đất) và căn trái theo mông mèo, để khi đổi hoạt cảnh mèo không trượt ngang.

## Danh sách hình

| # | Tên | Khổ | Khung | Mô tả |
|---|---|---|---|---|
| 1 | `cat_sleep_ear` | 9×5 | 3 | Đang ngủ, vẩy tai: khung 0 trùng từng điểm với `cat_sleep` khung 0; khung 1 tai gập xuống 1 điểm; khung 2 trùng khung 0 |
| 2 | `cat_wake` | 9×6 | 3 | Thức dậy: ngẩng đầu (mắt nhắm), mở mắt (1 điểm mắt màu `H`), ngáp (miệng mở 1 điểm màu `x`) |
| 3 | `cat_stretch` | 12×6 | 4 | Vươn vai: đứng lên, chùng hai chân trước ra phía trước và chổng mông, giữ, thu về tư thế đứng |
| 4 | `cat_sit` | 7×8 | 4 | Ngồi thẳng, đuôi quấn quanh chân: khung 0–1 đuôi ve vẩy đầu mút 1 điểm; khung 2–3 chớp mắt (mắt `H` thành `o` rồi mở lại) |
| 5 | `cat_lick` | 7×8 | 4 | Ngồi liếm chân trước: giơ chân lên miệng, đầu cúi 1 điểm, lặp hai nhịp |
| 6 | `cat_walk` | 11×7 | 4 | Đi bộ thong thả, đuôi dựng: chu kỳ 4 khung, lưng nhún 1 điểm, chân trước và chân sau chéo nhau |
| 7 | `cat_curl` | 9×6 | 3 | Nằm xuống cuộn tròn: từ đứng hạ thân, xoay nửa vòng, khung cuối có 5 hàng dưới trùng từng điểm với `cat_sleep` khung 0 (hàng trên cùng trống) |
| 8 | `cat_look` | 7×8 | 2 | Ngồi, quay đầu nhìn lên theo vật gì đó bay qua: khung 0 nhìn thẳng, khung 1 ngẩng đầu, tai dựng |

## Cách vẽ để mèo không trông như máy vẽ

- Làm hình bóng một màu trước cho từng khung, nhìn ở cỡ thật phải nhận ra tư thế; rồi mới tô `q` (mặt sáng, trên và trái), `p` (thân), `n` (bụng, mặt khuất).
- Giữ nguyên khối đầu của `cat_sleep` (hai tai nhọn 1 điểm, đầu rộng 4 điểm) ở mọi hình; chỉ dời cả khối, không vẽ lại đầu khác.
- Không để điểm lẻ, không để khe trong suốt giữa đầu và thân, đuôi dày 1 điểm có viền.
- Viết một script nhỏ kiểm tiêu chí 1–5 và dựng ảnh xem trước; tự mở ảnh xem lại trước khi nộp.

## Tiêu chí

1. `codex/sprites_meo.txt` có đủ 8 hình đúng tên, khổ, số khung; mọi dòng trong một hình dài bằng nhau; không ký tự nào ngoài `.` và 35 mã của `src/pal.json`.
2. Mỗi hình dùng tối đa 6 màu; màu lông chỉ gồm `n`, `p`, `q`; viền `o`.
3. Hình 1 khung 0 và khung 2 trùng từng điểm với `cat_sleep` khung 0. Hình 7 khung cuối: 5 hàng dưới trùng `cat_sleep` khung 0.
4. Trong mỗi hình, số điểm khác `.` giữa các khung chênh nhau không quá 20% (mèo không phình ra hay teo lại), trừ hình 3 và hình 7.
5. Hình 6: bề ngang thân (không kể đuôi) như nhau ở cả 4 khung; có ít nhất một chân chạm hàng đáy ở mọi khung.
6. Mỗi hình có ảnh xem trước phóng 8 lần trên nền `#2c3158` trong `codex/xem_meo/<tên>.png` (các khung xếp ngang). Thêm `codex/xem_meo/00_bang_tong_hop.png` (mọi hình cỡ thật và ×4) và `codex/xem_meo/01_mot_ngay_cua_meo.png`: một dải ×4 trên nền `#12142a` có vạch đất, xếp nối tiếp từ trái sang phải: ngủ → vẩy tai → dậy ngáp → vươn vai → ngồi liếm chân → nhìn lên → đi → cuộn tròn → ngủ.
7. (Định tính, bằng chứng là hai ảnh ghép) Ở cỡ thật vẫn nhận ra là cùng một con mèo ở mọi tư thế, và đọc được nó đang làm gì.

## Báo cáo

Ghi `codex/GHI_CHU_MEO.md` ≤ 200 từ: hoạt cảnh nào bạn hài lòng, hoạt cảnh nào còn yếu và vì sao, thời lượng mỗi khung bạn đề nghị cho từng hoạt cảnh (ms), câu hỏi cho người viết gói việc.
