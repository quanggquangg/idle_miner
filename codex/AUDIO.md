# Âm thanh lò

Nạp `audio.js` trước mã game. Ví dụ dùng một sự kiện giao đá vào lò và nút âm thanh:

```js
canvas.addEventListener("pointerdown", () => Sfx.init(), {once: true});
onFurnaceDelivery(({n, ruby}, tMs) => ruby ? Sfx.ruby(tMs) : Sfx.coin(n, tMs));
muteButton.onclick = () => Sfx.setMuted(!Sfx.isMuted());
```

`onFurnaceDelivery` là tên minh họa cho callback giao đá. Hiệu ứng va chạm gọi `Sfx.thud(tMs)`. Truyền đồng hồ game bằng ms. Mô-đun xếp lịch nốt theo đồng hồ âm thanh. Mọi lời gọi trước khi khởi tạo đều an toàn.

| Khóa SFX_CONFIG | Giá trị | Tác dụng |
|---|---:|---|
| baseHz | 523,25 | Tần số C5 |
| steps | [0, 2, 4, 7, 9] | Bậc ngũ cung theo nửa cung |
| streakResetMs / streakMax | 900 / 14 | Khoảng ngắt tối đa và trần chuỗi |
| coinGain / coinAttackMs / coinMs | 0,12 / 5 / 140 | Đỉnh, thời gian lên đỉnh và tổng độ dài |
| octaveMix | 0,3 | Âm lượng sóng sin so với sóng tam giác |
| bigN / bigDelayMs / bigSemis | 10 / 30 / 7 | Ngưỡng mẻ lớn, độ trễ và độ cao nốt phụ |
| minGapMs / maxVoices | 40 / 6 | Khoảng giữa hai lần gọi và số nốt đồng thời |
| rubyHz | [659,255 / 783,991 / 1.046,502] | Ba tần số E5, G5, C6 (Hz) |
| rubyGapMs / rubyMs / rubyGain | 70 / 300 / 0,16 | Khoảng cách, độ dài và đỉnh nốt ruby |
| thudHz / thudMs / thudGain | [90, 50] / 120 / 0,2 | Tần số đầu/cuối, độ dài và đỉnh âm trầm |
| masterGain / muteRampMs | 0,5 / 30 | Mức ra trước compressor và thời gian chuyển mute |
| storageKey | cm_mute | Khóa lưu trạng thái tiếng |

Khi sáu nốt đã chồng nhau, bỏ nốt mới gây vượt trần. Hai dao động của cùng nốt coin chiếm một suất. Lần gọi coin bị chặn bởi khoảng cách vẫn tăng chuỗi. Ruby và thud dùng cùng sườn lên 5 ms.

Chạy `node codex/audio_test.js` để kiểm cao độ, thời gian, lịch phát, mute và trần nốt. Mở `audio_test.html` để nghe thử. Chưa nghe trực tiếp để đánh giá âm sắc, độ chói và âm lượng tương đối trên loa thật.
