# Snow buried — Tuyết vùi (2026-12)

Mảng: web interactive / code art
Bắt đầu: 16.12.2026

## Ý tưởng
Một tấm kính mùa đông. Lúc đầu là landing page: tuyết rơi sau tấm kính mờ hơi sương, phải lau kính mới đọc được headline. Sau đó phát triển thành background webcam cho Google Meet: ngồi càng lâu thì tuyết càng dâng lên và vùi người trong khung hình, phải dùng tay để đào mình ra.

## Tương tác
- Xoè bàn tay: lau sương, gạt tuyết bám, đẩy đống tuyết xuống (mảng tuyết vỡ ra rơi xuống).
- Chỉ ngón trỏ: viết lên sương. Nét viết để lại "dầu" trên kính: sương phủ lại thì chữ biến mất, hà hơi thì chữ hiện lại (chữ ma).
- Chu môi thổi: hà hơi, kính mờ dày lên trước miệng.
- Lắc đầu: tuyết trên kính trượt rụng, giọt nước chảy, ngoài kia có gió giật.
- Cười: phòng ấm lên, tuyết rơi chậm lại (phản ứng chậm).
- Rời ghế: tuyết phủ kín trong khoảng 3 phút.
- Phím: F (nhanh ×10), Space (đóng băng), M (gương), R (reset), B (đổi nền phòng thật / đêm tuyết), G (giữ để hà hơi), Option+kéo (viết), D (debug), H (ẩn bảng hướng dẫn). Chuột chỉ lau khi kéo.
- Mặc định giữ phòng thật, sương dày là lớp tương tác chính, tuyết rơi thưa. Đã bỏ giọt nước và tuyết trên đầu/vai (HEAD_SNOW = false).

## File
- snow-buried.html: bản webcam (MediaPipe + three.js)
- snow-glass-meet.html: bản nền tĩnh cho OBS, không dùng webcam
- Landing gốc: https://claude.ai/artifact/5nceKeKgatQaAvdjrN5Sgr

## Chạy
cd vào folder này → python3 -m http.server 8000 → mở http://localhost:8000/snow-buried.html trong Chrome → cho phép camera.
OBS: Window Capture cửa sổ Chrome → Start Virtual Camera → Meet chọn OBS Virtual Camera.

## Việc tiếp
Chỉnh ngưỡng lắc đầu và tốc độ lau sau khi test webcam thật; băng giá lan từ góc; hà hơi.

## Bản thử nghiệm toolbar (16.12 chiều), lưu ở snow-buried-toolbar.html
Mi thấy chưa ổn hơn bản trước, nên snow-buried.html quay về bản hà hơi + chữ ma, chỉ tăng sương dày ~10% (uMax 0,82 → 0,9). Bản này giữ lại để lấy từng phần nếu cần:
- Toolbar (phím T, Esc để đóng): độ dày sương, tốc độ phủ lại, hạt kính mờ, khối & viền sương, băng ở góc, lượng tuyết, cỡ bông, thời gian tuyết tới cằm; chữ ẩn; bật/tắt đống tuyết, nền đêm, gương. Preset: Chỉ sương / Đêm lặng / Kính đóng băng / Bão tuyết. Lưu trong localStorage của trình duyệt.
- Frosted glass: sương có độ dày được chiếu sáng, lau thì dồn thành viền; sương mọc lại thành chấm rồi liền; hạt làm vỡ hình phía sau; vân băng ở góc dày lên khi ngồi lâu.
- Chữ ẩn: đọng lại khi sương phủ lại sau khi lau, và hiện khi hà hơi.
- Đống tuyết: bề mặt có khối, sáng từ trên, mép xốp hơi trong; lau thì tuyết dồn thành gờ hai bên.
- Bông tuyết: tròn méo / tinh thể 6 cánh / cụm, xoay và lật khi rơi; bông đáp lên kính có 8 kiểu.
- Cảm hứng kỹ thuật: meliketurgut.com (lớp bột có độ dày + chiếu sáng, gạt là đẩy chứ không xoá).

## Chrome extension cho Meet (16.12) — meet-extension/
Thay cho đường OBS: extension chặn getUserMedia của meet.google.com, cho từng khung hình camera đi qua engine (MediaStreamTrackProcessor → three.js → MediaStreamTrackGenerator) rồi trả cho Meet như camera thường. Chạy cả khi tab Meet ở nền.
- Cài: chạy "Download models.command" một lần (tải model tay + mặt vào models/) → chrome://extensions → Developer mode → Load unpacked → chọn folder meet-extension.
- Popup: bật/tắt hiệu ứng, tuyết dưới sàn, đóng băng, làm lại kính. Đổi xong tải lại tab Meet nếu cần.
- Hình gửi đi không lật gương; Meet tự lật khung tự xem. Chữ viết bằng ngón tay vì vậy người khác thấy ngược, như nhìn chữ trên kính từ phía bên kia.
- Nếu model không chạy được trong Meet, kính tự lau ở hai bên để không đứng yên.
- Mã nguồn engine: tách từ snow-buried.html (src/effect-src.js, bundle bằng esbuild cùng three 0.170 + @mediapipe/tasks-vision 0.10.14).
- v0.1.2: đổi tên extension thành "Snowed In", popup và log sang tiếng Anh; icon "Bắc cực xanh"; bông tuyết lấy từ bản toolbar (tròn méo / tinh thể 6 cánh / cụm, xoay và lật; 8 kiểu bông đáp lên kính).
