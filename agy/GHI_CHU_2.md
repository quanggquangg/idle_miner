# Ghi chú đợt 2

**Hài lòng:** `furnace_squash` đặt chung vạch đáy đọc rõ nhịp nén–bật ngay ở ×1 mà bệ lò vẫn vững; `home_gate_a_half` tạo chiều sâu ấm nhờ khe sáng `H, I` dọc mép cửa hé; `miner_walk` giữ nguyên hộp đầu–mũ 7×4, cuốc vác vai và nhịp chân nhún rõ ở ×1; `ruby_burst` cùng cặp `ic_mute_on` / `ic_mute_off` phân biệt tức thì.

**Còn yếu và vì sao:**
- `furnace_squash` không đổi cột nào nên khi lún không phình ngang bảo toàn thể tích, chỉ gợi lực ép nhờ dời sáng ở vòm và đai đồng.
- `ore_fly` (3×3) chỉ có 5–6 điểm `c, d, e` nên nhịp lấp lánh ở ×1 khá nhẹ.
- `ic_G2` (9×9) lấy cận cảnh thìa đựng đá và cần bẩy cho thoáng nét như `@ic_A`, nên lược bỏ bánh xe.

**Câu hỏi:**
1. Ở biến thể B của thợ đào (`x→p, y→q`), cán cuốc `h` sát áo `q` trong `miner_walk` hơi gần sắc độ; có cần tách 1 điểm `o` không?
2. Khi phát `furnace_squash`, `@gear9` và `fire_flash` đứng yên hay nhún theo lò?
