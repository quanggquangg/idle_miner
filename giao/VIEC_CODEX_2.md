# Việc cho Codex — đợt 2 (08/12/2026)

Loại: Logic. Thư mục dự án: `D:\Idle Mine`. Game: "Mỏ pha lê", game idle đào mỏ pixel chạy web, một file `index.html` dựng từ `src/`.

Ranh giới: chỉ ghi file trong `codex/`. Không sửa `src/`, `index.html`, `agy/`, các file `.md` ở gốc. Một agent khác đang viết lại `src/game.js` theo `goi-viec-vat-ly.md`, nên ba việc dưới đây đều là file độc lập, sẽ được ghép vào game sau. Chỉ dùng Python 3.10+ thư viện chuẩn và Node (không cài gói). Phụ thuộc: Không.

## Việc 1. Mô hình cân bằng bản 2

Nguồn: `codex/BALANCE.md` và `codex/balance_model.py` của chính bạn (đợt 1), mục "Xung đột và thay đổi luật đề xuất". Chủ studio đã chốt các đề xuất đó như sau:

- Lớp 1 là lớp hướng dẫn: phá xong trong 180–360 giây. Lớp 2 đến 5: mỗi lớp 480–900 giây. Cả chuyến 5 lớp: 2.100–3.000 giây.
- Mục tiêu 2 mới: bỏ qua 60 giây đầu; sau đó trong ≥ 90% thời gian phải có ≥ 2 ô còn cấp với thời gian chờ ≤ 120 giây (ô đủ tiền mua ngay tính là chờ 0 và được tính). Thu nhập vẫn là tiền thực nhận trong 60 giây gần nhất.
- Mục tiêu 3: ví ≥ giá lớn nhất trong các ô còn cấp trong ≤ 5% thời gian chuyến. Mục tiêu 4: khâu có công suất thấp nhất đổi ≥ 6 lần trong 3.000 giây đầu. Cách đo như đợt 1.
- Ký hiệu như `codex/BALANCE.md`: `m` hệ số máu theo lớp, `v` hệ số giá trị viên đá theo lớp, `r` hệ số tăng giá mỗi cấp (trong game là `costGrow`). Giá gốc = giá gốc trong game (A 20, B 40, C 60, D 30, E 50, F 50, G 80) × hệ số giá của lưới.
- Thêm máu nền: máu mỗi ô vách = `h0 × m^(k−1)`. Quét `h0` ∈ {1; 1,5; 2; 3}.
- Dòng đá bám đúng `goi-viec-vat-ly.md` mục 2 và 5 (đọc lại, file đã đổi sau đợt 1): bãi chân vách tối đa 280 viên, thợ đào dừng khi bãi đầy; thợ xúc chuyển `8 + 4G` viên mỗi 500 ms từ bãi vào thìa; thìa chứa `30 + 15G`; điều kiện bắn, chu kỳ kéo/bắn/hồi 1.000 ms và điều kiện đống (tối đa 2.000 viên) còn chỗ lấy nguyên văn mục 5; bọc đá bay 0,9 giây. Bãi khởi đầu rỗng, đống khởi đầu 120 viên, ví khởi đầu 60. Không mô phỏng băng chuyền: thợ khuân về tới lò là cộng tiền.
- Thứ tự mở ô theo game: A không điều kiện; B và C cần A (cấp ≥ 1); D cần B; E cần D; F cần E; G cần C. Mỗi ô tối đa 5 cấp. Mô hình chỉ có 7 ô A–G (bỏ ô ruby I).

Việc cần làm: sao `balance_model.py` thành `codex/balance_v2.py`, áp các luật trên, quét lưới (giữ các trục m, v, r, hệ số giá của đợt 1, thêm trục h0; được thu hẹp trục nếu thời gian chạy vượt 10 phút, ghi rõ đã thu hẹp gì).

Tiêu chí:
1. `python codex/balance_v2.py --self-test` thoát mã 0, có ≥ 8 phép kiểm, trong đó có: bảo toàn số viên (120 + đã đào = bãi + đang xúc + thìa + đang bay + đống + đang khuân + đã giao) ở mọi sự kiện của một chuyến; bãi không vượt 280; đống không vượt 2.000.
2. `python codex/balance_v2.py` tạo `codex/BALANCE_V2.md` (≤ 120 dòng) và `codex/balance_v2.json`.
3. `BALANCE_V2.md` dòng đầu ghi "N/M bộ số đạt cả 4 mục tiêu". Nếu N ≥ 1: nêu bộ được chọn và lý do chọn. Nếu N = 0: nêu bộ gần nhất, mục tiêu nào hỏng, hỏng bao nhiêu, và một đề xuất đổi luật.
4. Có bảng "Dán vào CONFIG" gồm đúng các số: `h0`, `m`, `v`, giá gốc 7 ô A–G, `costGrow`. Có bảng thời gian từng lớp và tổng chuyến của bộ được chọn.
5. Có mục "Giả định" liệt kê mọi chỗ bạn phải tự quyết.

## Việc 2. Mô-đun âm thanh lò `codex/audio.js`

Mục đích: tiếng "cộng tiền" khi đá vào lò, cao dần khi đá vào liên tiếp. Chỉ dùng Web Audio, không file âm thanh, không thư viện. Mọi con số nằm trong một đối tượng `SFX_CONFIG` ở đầu file, đúng tên khóa dưới đây.

Giao diện: `Sfx.init()` (gọi trong lần chạm đầu tiên của người chơi; trước đó mọi hàm khác không làm gì và không ném lỗi), `Sfx.coin(n, tMs)`, `Sfx.ruby(tMs)`, `Sfx.thud(tMs)`, `Sfx.setMuted(bool)`, `Sfx.isMuted()`. Trong trình duyệt gắn vào `window.Sfx`; trong Node xuất qua `module.exports` cùng hai hàm thuần `noteHz(streak)` và `nextStreak(streak, dtMs)`.

Luật:
- `tMs` là đồng hồ game (mili giây) do bên gọi truyền vào, chỉ dùng để tính chuỗi và khoảng cách giữa hai lần gọi; lịch phát tiếng dùng `AudioContext.currentTime`.
- Tên khóa `SFX_CONFIG`: `baseHz`, `steps`, `streakResetMs`, `streakMax`, `coinGain`, `coinAttackMs`, `coinMs`, `octaveMix`, `bigN`, `bigDelayMs`, `bigSemis`, `minGapMs`, `maxVoices`, `rubyHz`, `rubyGapMs`, `rubyMs`, `rubyGain`, `thudHz`, `thudMs`, `thudGain`, `masterGain`, `muteRampMs`, `storageKey`.
- Chuỗi: bắt đầu ở 0; lần `coin` đầu tiên phát `noteHz(0)`; mỗi lần `coin` sau đó đặt chuỗi = `nextStreak(chuỗi, tMs − tMs lần trước)` rồi phát `noteHz(chuỗi)`. `nextStreak` trả `streak + 1` nếu `dtMs ≤ streakResetMs` (900), ngược lại trả 0. Trần `streakMax` = 14.
- Cao độ: ngũ cung Đô trưởng từ C5. `noteHz(s)` = `baseHz` (523,25) × 2^(nửa cung/12), nửa cung = `[0,2,4,7,9][s mod 5] + 12 × floor(s/5)`.
- `coin`: một nốt gồm sóng tam giác và sóng sin cao hơn một quãng tám (âm lượng 0,3 so với tam giác); lên đỉnh `coinGain` (0,12) trong 5 ms, tắt hẳn ở 140 ms. `n ≥ bigN` (10) thì thêm nốt cao hơn 7 nửa cung sau 30 ms. Hai lần gọi cách nhau dưới `minGapMs` (40) thì lần sau không phát tiếng nhưng vẫn tăng chuỗi. Tối đa `maxVoices` (6) nốt cùng lúc.
- `ruby`: ba nốt E5, G5, C6 cách nhau 70 ms, mỗi nốt dài 300 ms, đỉnh 0,16. Không đổi chuỗi.
- `thud`: sóng sin trượt 90 → 50 Hz trong 120 ms, đỉnh 0,2.
- Đầu ra: mọi nốt → `masterGain` (0,5) → DynamicsCompressor → loa. `setMuted` đưa master về 0 hoặc 0,5 trong 30 ms và lưu vào `localStorage` khóa `cm_mute` (bọc try/catch; đọc lại khi `init`).

Tiêu chí:
1. `node codex/audio_test.js` thoát mã 0 với ≥ 8 phép kiểm: `noteHz(0)` = 523,25 ± 0,01; `noteHz(5)` = 1046,5 ± 0,02; `noteHz(14)` = `noteHz(4) × 4` ± 0,05; `nextStreak(3, 900)` = 4; `nextStreak(3, 901)` = 0; `nextStreak(14, 10)` = 14; `nextStreak(0, 0)` = 1; gọi mọi hàm `Sfx.*` trước `init` trong Node không ném lỗi.
2. `codex/audio_test.html` mở bằng trình duyệt có 5 nút: "1 viên", "10 viên liên tiếp cách 120 ms", "mẻ 12 viên", "ruby", "tắt/bật tiếng". Nếu bạn chạy được trình duyệt không đầu như đợt 1 thì kiểm không có lỗi console khi bấm cả 5 nút; không chạy được thì ghi "chưa kiểm" trong báo cáo.
3. `codex/AUDIO.md` ≤ 40 dòng: cách ghép (3 dòng lệnh gọi), bảng khóa `SFX_CONFIG`, điều chưa kiểm được (bạn không nghe được âm thanh: ghi rõ).

## Việc 3. Logic hiệu ứng trả thưởng `codex/payoff.js`

Hai lớp thuần (tạo bằng `new FloatBatcher()`, `new RollingCounter(giá trị đầu = 0)`), không đụng canvas, không dùng `Date.now` hay `Math.random`; thời gian là tham số `tMs`. Con số nằm trong `PAYOFF_CONFIG` ở đầu file (khóa: `mergeMs`, `lifeMs`, `maxLive`, `rollMs`, `punchMs`). Xuất `{ FloatBatcher, RollingCounter, PAYOFF_CONFIG }` qua `module.exports` trong Node và `window.Payoff` trong trình duyệt.

- `FloatBatcher`: `add(value, tMs, isRuby)` và `live(tMs)` trả danh sách số bay `{value, ruby, bornMs, bumpMs}`. Các lần `add` cùng loại trong `mergeMs` (250) kể từ `bornMs` của số bay mới nhất cùng loại thì cộng vào số đó và đặt `bumpMs = tMs`. Số bay sống `lifeMs` (600) tính từ `bornMs`. Tối đa `maxLive` (3) số còn sống; khi đã đủ 3 thì lần `add` mới cộng vào số mới nhất cùng loại; nếu không có số cùng loại thì gộp hai số cũ nhất cùng loại với nhau (cộng giá trị, giữ `bornMs` của số mới hơn) để lấy chỗ cho số mới. Ruby không bao giờ gộp với pha lê. Tổng `value` đã `add` luôn bằng tổng `value` của mọi số bay từng xuất hiện.
- `RollingCounter`: `set(target, tMs)`, `value(tMs)` trả số nguyên. Giá trị hiển thị đi đơn điệu về `target`, tới đúng `target` sau nhiều nhất `rollMs` (600) kể từ lần `set` gần nhất, với mọi độ chênh; đường cong tùy bạn. `punch(tMs)` trả số trong [0, 1]: bằng 1 đúng lúc `target` tăng, về 0 sau `punchMs` (120), tuyến tính.

Tiêu chí:
1. `node codex/payoff_test.js` thoát mã 0 với ≥ 12 phép kiểm, gồm: 3 lần `add(5)` cách nhau 100 ms cho 1 số bay giá trị 15; 2 lần cách nhau 300 ms cho 2 số; 10 lần `add` cách nhau 260 ms không bao giờ có quá 3 số sống và tổng bảo toàn; ruby và pha lê cùng thời điểm cho 2 số riêng; `RollingCounter` từ 0 tới 7 và từ 0 tới 1.000.000 đều đúng đích tại 600 ms và không giảm ở 60 mẫu cách 10 ms; `punch` = 1 tại lúc tăng, = 0,5 ± 0,01 sau 60 ms, = 0 sau 120 ms.
2. `codex/PAYOFF.md` ≤ 30 dòng: giao diện, bảng khóa cấu hình, giả định.

## Báo cáo

Ghi `codex/BAO_CAO_2.md` ≤ 200 từ: mỗi việc ĐẠT hoặc CHƯA, lệnh đã chạy và kết quả, chỗ còn yếu, câu hỏi cho người viết gói việc.
