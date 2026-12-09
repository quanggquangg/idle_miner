# Mỏ pha lê (idle_miner)

Demo web của game idle đào mỏ pha lê, pixel art cỡ rất nhỏ (384×216) có ánh sáng 2D. Toàn bộ hình vẽ bằng bản đồ điểm ảnh dạng chữ, không dùng ảnh ngoài.

## Chơi thử

Mở `index.html` bằng trình duyệt. Không cần máy chủ.

## Dựng lại

```
python3 src/build.py
```

Ghép `src/game.js`, `src/sprites.txt`, `src/pal.json`, `src/audio.js`, `src/payoff.js`, `src/schedule.js` thành `index.html`.

## Chạy bộ kiểm

Cần Python 3, Playwright (`pip install playwright`) và Chrome. Đặt đường dẫn Chrome qua biến môi trường `CHROME` (mặc định `/usr/bin/google-chrome`).

```
python3 evidence/check.py          # toàn bộ, hiện 68 phép
python3 evidence/check.py --nha    # chỉ phần nhà thợ
python3 evidence/check.py --lo     # chỉ phần lò
```

## Bố cục thư mục

| Thư mục / file | Nội dung |
|---|---|
| `index.html` | Bản chơi được |
| `src/` | Mã nguồn và hình |
| `evidence/` | Bộ kiểm và ảnh bằng chứng của từng gói việc |
| `goi-viec*.md` | Các gói việc đã giao cho agent thực thi |
| `giao/` | Việc đã giao cho Codex và Antigravity; `giao/hang-doi/` là hàng đợi của trạm Codex |
| `tram/` | Trạm Codex: tự lấy việc từ git, chạy Codex, đẩy kết quả (xem `tram/README.md`) |
| `codex/`, `agy/` | Kết quả của Codex và Antigravity đã nghiệm thu |
| `GAME_STATE.md` | Trạng thái dự án, nhật ký quyết định, việc còn mở |
| `gdd.md` | Tài liệu thiết kế (mục 11 là bản v3 đang chờ bàn) |

## Trạng thái (09/12/2026)

Đã xong: dòng đá vật lý, lò trả thưởng, nhà thợ và giờ ngủ, khởi đầu 3 thợ, mèo. Âm thanh đang tắt.

Chưa làm: bản thiết kế v3 trong `gdd.md` mục 11 (chờ bàn lại); gói `goi-viec-chieu-sau.md` (hoãn); Codex soát chéo gói nhà thợ (`giao/VIEC_CODEX_6.md`).
