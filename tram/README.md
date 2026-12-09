# Trạm Codex

Trạm là một script chạy trên máy có Codex. Nó cho phép người điều phối (Claude) giao việc cho Codex qua git mà không cần ai bấm tay.

## Cách hoạt động

1. Claude đẩy một file việc vào `giao/hang-doi/` (ví dụ `006_soat_goi_C.md`).
2. Mỗi 60 giây trạm `git pull`. Thấy file việc chưa có dấu xong thì chạy `codex exec --sandbox workspace-write` với lời giao "đọc file đó và làm trọn gói".
3. Xong, trạm ghi `giao/xong/<tên>.done`, lưu nhật ký vào `tram/log/<tên>.log`, rồi commit và đẩy kết quả (`codex/`, `giao/xong/`, `tram/log/`) lên git.
4. Claude kéo git về, nghiệm thu, giao việc kế tiếp.

## Cài một lần

- Cài Git và Codex CLI, đăng nhập cả hai (`git push` và `codex --version` phải chạy được trong PowerShell).
- `git clone https://github.com/quanggquangg/idle_miner` rồi vào thư mục đó.

## Chạy

Bấm đúp `tram\chay_tram.bat` và để cửa sổ đó mở. Dừng bằng Ctrl+C hoặc tạo file `tram\DUNG`.

## Giới hạn và an toàn

- Codex chạy trong sandbox `workspace-write`: chỉ ghi được trong thư mục kho này và không có mạng. Việc nào cần mạng sẽ không làm được.
- Mỗi việc tối đa 45 phút; quá giờ trạm ghi `exit=timeout` và sang việc sau.
- Ai có quyền đẩy lên kho này đều có thể đưa việc vào hàng đợi, tức là sai Codex chạy trên máy đang treo trạm. Chỉ treo trạm khi kho chỉ có người tin cậy được đẩy.
- Trạm chỉ commit ba thư mục `codex/`, `giao/xong/`, `tram/log/`. File Codex sửa ở chỗ khác sẽ nằm lại trên máy, không lên git.
- Script chưa được chạy thử trên Windows thật trước khi đưa lên; lần chạy đầu nên có người ngồi xem.
