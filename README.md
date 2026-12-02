# MY. Portfolio V7

## Chạy thử
VS Code → mở thư mục này → Terminal → `py -m http.server 5500` (Windows) hoặc `python3 -m http.server 5500` → http://localhost:5500 → Ctrl+F5 sau mỗi lần sửa.

## File (cùng cấp với index.html)
index.html · styles.css · app.js · data.js · hga_data.js · i18n.js · assets/
Không cần bundle hay lệnh gộp file.

## Tính năng
- Hero tạp chí, thẻ số liệu nổi, dải chữ chạy, ánh sáng theo chuột
- Dải số liệu có đếm (lấy từ KPI Actual)
- Mỗi case là một "bìa" có con số chủ đạo (`cover` trong data)
- Bấm bìa → case mở tại chỗ, 9 thẻ cuộn ngang (Bối cảnh → Bước tiếp theo), tab KPI, tab Hình ảnh & Video
- Nút VI/EN, nút "Xem nhanh 30 giây", công tắc "Chỉ số đã xác nhận" (làm mờ Proposal/Review)
- Biểu đồ Lead breakdown của Passport to Australia
- Nút Tải CV nổi, link riêng từng case (nút "Sao chép link", dạng `#case/passport`)

## Thêm ảnh / video cho một case
Mở data.js (case TLC) hoặc hga_data.js (Ren, GOBRANDING, Faminuts), tìm case, điền trường `media`:
```
"media": [
  {"type":"image","src":"assets/passport-1.jpg","caption":"Check-in workshop"},
  {"type":"video","src":"assets/video/passport.mp4","caption":"Highlight","poster":"assets/passport-poster.jpg"},
  {"type":"tiktok","url":"https://www.tiktok.com/@ten/video/1234567890","caption":"Video TikTok"}
]
```
- Tab "Hình ảnh & Video" chỉ hiện khi case có `media`. Muốn xem thử tab rỗng: thêm `?edit=1` sau địa chỉ web.
- Video tải lên: bỏ file vào `assets/video/`, nên nén MP4 H.264 dọc 720p, dưới ~20 MB:
  `ffmpeg -i input.mp4 -vf "scale=-2:720" -c:v libx264 -crf 28 -preset veryfast -c:a aac -b:a 96k -movflags +faststart output.mp4`
- Link TikTok phải là dạng đầy đủ có `/video/<số>` (link rút gọn vm.tiktok.com không nhúng được; mở link đó trên trình duyệt, copy địa chỉ đầy đủ). Video phải đang công khai.
- Ảnh/video có mặt khách hay người đăng ký: che mặt hoặc xin phép trước khi đăng.

## Ảnh cần có trong assets/
portrait.jpg (ảnh chân dung, hiện trong khung vòm), ren-bridal.jpg, gobranding.jpg, huynh-gia.jpg, portrait-story.jpg, performance.jpg, analytics.jpg, CV_Bao_My.pdf
og.png (ảnh chia sẻ, đã tạo sẵn). Thiếu ảnh nào thì web vẫn đẹp, chỉ không có ảnh nền mờ ở bìa.

## Ảnh chia sẻ LinkedIn / Zalo / Facebook
Trong index.html, đổi `content="assets/og.png"` thành link đầy đủ sau khi deploy, ví dụ `https://ten-cua-ban.vercel.app/assets/og.png`.

## Sửa chữ
- Tiếng Việt: data.js, hga_data.js. Tiếng Anh: i18n.js (thiếu bản EN thì tự dùng tiếng Việt).
- Nhãn số liệu tự tính từ `status` của KPI: ACTUAL (đã nguồn), PROPOSAL (kế hoạch/đề xuất), REVIEW (cá nhân/portfolio nêu, chưa đối chiếu).
- `published:false` để ẩn một case.

## Deploy
GitHub (index.html ở root) → Vercel, Framework Preset: Other, không Build Command.

## Cập nhật V7.1
- Case **TLC Paid Media & Nguồn học viên** (tlc-growth): chi paid ads T6–T7/2026, tin nhắn Facebook, nguồn học viên. Chỉ dùng số tổng hợp, không có thông tin cá nhân học viên.
- Ren Bridal có mục **Video KOC**: trong `hga_data.js`, CP001 có `kocs` (thông tin KOC) và `media` (mỗi video: `type:"tiktok"`, `koc`, `url`, `date`, `caption`, `series`). Thêm KOC mới bằng cách thêm vào `kocs` và thêm video có cùng `koc`.
- Ảnh sự kiện Passport nằm trong `assets/passport/`.
- Đừng đưa file đăng ký học viên (có tên, số điện thoại, email) lên GitHub.

## Cập nhật V7.2
- Ren Bridal: 4 bộ sưu tập (Genesis, The Magic, Crystal Enchanté, The Radiant Vow), dự án ảnh mẫu Long Island Studio (HCM), book mẫu tham khảo Cần Thơ, 7 ảnh cưới, 2 KOC mới (Vợ chồng "mìn", Vợ Chồng Nhà Vịt), ảnh cưới của Hani si tình, 2 slide từ Portfolio PDF.
- Huỳnh Gia Agri: Quà Tết 2024, Thanh Hạt Dinh Dưỡng, minigame + Shopee, banner sự kiện, nhà máy + bài giá nguyên liệu, 4 slide Portfolio PDF.
- GOBRANDING: 3 chỉ số nhãn Review từ ảnh chụp kênh TikTok.
- Học vấn: bỏ Thạc sĩ, thêm GPA, giải thưởng (`honors` trong data.js). Ảnh chân dung đã thay.
- Schema mới: `project.sections[]` (group, title, desc, quote, credit, kind) + media có `section` và `th` (ảnh nhỏ trong `t/`). Lightbox mở ảnh đầy đủ.
- Chưa có: assets/CV_Bao_My.pdf, ren-bridal.jpg, gobranding.jpg, huynh-gia.jpg, performance.jpg, analytics.jpg (trang vẫn chạy, ảnh tự ẩn).

## Cập nhật V7.3
- Thẻ Work: mỗi thẻ một ảnh nền + số lớn; bấm thẻ mở **một dashboard duy nhất** (banner, số chính, 4 ô tóm tắt, chỉ số liên quan, ảnh minh chứng, "Câu chuyện đầy đủ" gập lại). Khối SEO Content (vuahat.vn) trong Huỳnh Gia, nhãn REVIEW.
- Impact: BI dashboard + Performance Cockpit, slicer lọc biểu đồ và bảng; các chỉ số TÍNH có công thức ngay trên ô.
- About mới (ảnh, đoạn giới thiệu, 10 keyword), Expertise map 7 nút có số chiến dịch, mục 06 Education & Skills (icon công cụ, chứng chỉ PMAX, không có nhãn trạng thái).
- Không đưa ảnh bằng/VSTEP/Photoshop và CV (có thông tin cá nhân) lên site công khai.
