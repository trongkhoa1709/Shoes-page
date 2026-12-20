# AGENT LOG — STRIDE – Sports Shoes Store

## Trạng thái hiện tại
- Giai đoạn: Mockup (Giai đoạn 2 — đã dựng xong mockup Trang chủ, chờ duyệt)
- Đã xong:
  - Giai đoạn 1: Lưu `skill.md`, tạo `agent.md` và `design.md` (đã duyệt).
  - Giai đoạn 2 (bước 1): Dựng mockup HTML tĩnh trang chủ trong `mockup/index.html`, `mockup/styles.css`, `mockup/app.js` kèm 6 ảnh giày/banner gốc không logo trong `mockup/images/`.
- Đang làm: Chờ người dùng mở xem `mockup/index.html` và duyệt bố cục trang chủ trước khi làm mockup 12 trang còn lại.
- Việc tiếp theo:
  1. Người dùng duyệt mockup trang chủ (và góp ý nếu muốn đổi màu/khoảng cách/nội dung).
  2. Dựng mockup các trang còn lại (ưu tiên `/collections.html`, `/shop.html`, `/product.html`, `/cart.html`, `/checkout.html`, v.v.).
  3. Chốt 5 quyết định còn bỏ ngỏ (công nghệ backend PHP+MySQL, phương thức thanh toán, thông tin cửa hàng thật, thêm `news-detail.html` / SEO files).
- Vấn đề còn tồn:
  - Chưa chạy kiểm tra trực quan tự động trên Chrome do `DevToolsActivePort` chưa được bật trên máy (`chrome://inspect/#remote-debugging`).
  - `collection-run.png` và `collection-street.png` chưa tạo được vì hết quota tạo ảnh (tạm tái sử dụng ảnh studio `shoe-running.jpg` và `shoe-sneaker.jpg` đồng bộ phong cách `#F5F5F5`).
  - `index.html` ở thư mục gốc vẫn giữ `hi` (chưa đụng tới cho tới Giai đoạn 3).
  - `.github/workflows/deploy.yml` chưa loại trừ `mockup/`, `agent.md`, `design.md`, `skill.md` (sẽ cập nhật ở Giai đoạn 5 hoặc khi người dùng yêu cầu).

## Quy ước dự án
- Công nghệ dự kiến:
  - Frontend: HTML5 ngữ nghĩa + CSS3 (biến custom properties từ `design.md`, mobile-first) + JavaScript thuần (ES6+, module gọn).
  - Backend (Giai đoạn 4, đề xuất): PHP 8.x + MySQL (tương thích tốt Shared Hosting 123HOST, deploy qua FTP).
- Cấu trúc thư mục mục tiêu:
  - `/agent.md` — nhật ký dự án (bộ nhớ AI)
  - `/design.md` — nguồn chuẩn duy nhất về thiết kế
  - `/skill.md` — tài liệu design system tham khảo
  - `/mockup/` — bản mockup HTML tĩnh (chỉ dùng duyệt giao diện, không deploy)
  - `/assets/` — `css/`, `js/`, `images/`, `fonts/`
  - Các file trang chính tại thư mục gốc (hoặc thư mục con thân thiện URL tuỳ quyết định ở Giai đoạn 3–4)
  - `/.github/workflows/deploy.yml` — tự động deploy lên 123HOST qua FTP khi push lên `main`
- Quy tắc đặt tên: chữ thường nối dấu gạch ngang (`kebab-case`) cho file/thư mục/URL/CSS class theo BEM gọn (`block__element--modifier`); biến CSS theo semantic token (`--color-*`, `--space-*`, `--font-*`, `--radius-*`).
- Deploy: `git push origin main` → GitHub Actions `SamKirkland/FTP-Deploy-Action@v4.4.0` → `/public_html/` trên 123HOST.

## Nhật ký

### [2026-12-20 15:15] Dựng xong mockup Trang chủ (Giai đoạn 2 — bước 1)
- Yêu cầu: Người dùng duyệt Giai đoạn 1 và yêu cầu tiếp tục Giai đoạn 2 (bắt đầu từ mockup HTML tĩnh trang chủ trong `mockup/`).
- Đã làm:
  - Tạo 6 ảnh gốc phong cách tối giản (không logo/chữ Nike): `hero-stride.jpg`, `collection-court.jpg`, `shoe-basketball.jpg`, `shoe-running.jpg`, `shoe-sneaker.jpg`, `shoe-kids.jpg` và lưu vào `mockup/images/`.
  - Xây dựng `mockup/styles.css` sử dụng đầy đủ semantic tokens từ `design.md`, mobile-first (`390px`, `768px`, `1440px`), hỗ trợ `prefers-reduced-motion`, `focus-visible`, swatch đạt kích thước chạm `24×24px`.
  - Xây dựng `mockup/app.js` hỗ trợ chuyển đổi song ngữ VI / EN (102 keys, lưu `localStorage`), tab lọc sản phẩm (`Tất cả` / `Mới về` / `Bán chạy` / `Giảm giá`), chọn màu swatch, tìm kiếm gợi ý trực tiếp, yêu thích, giỏ hàng demo + toast, drawer di động (đóng bằng `Escape`), xác thực form newsletter.
  - Xây dựng `mockup/index.html` đầy đủ các section của Trang chủ theo `design.md`, gắn rõ `[NỘI DUNG TẠM]` tại các chỗ chưa có thông tin thật.
  - Đã sửa 2 điểm nhỏ khi rà soát: xoá thuộc tính CSS thừa `group: true;`, nâng vùng bấm `.swatch` lên `24×24px`, bỏ `data-i18n="mockupTag"` không dùng.
- File thay đổi:
  - Tạo `mockup/index.html`
  - Tạo `mockup/styles.css`
  - Tạo `mockup/app.js`
  - Tạo `mockup/images/` (6 file `.jpg`)
  - Cập nhật `agent.md`
  - (Không sửa `index.html` gốc, `design.md`, `skill.md` và `.github/workflows/deploy.yml`.)
- Lý do / quyết định:
  - Tách riêng `mockup/` tự chứa (`styles.css`, `app.js`, `images/`) để dễ duyệt và dễ loại trừ khỏi deploy hosting ở Giai đoạn 5; khi sang Giai đoạn 3 sẽ chuyển sang `/assets/`.
  - Tạm dùng ảnh studio `shoe-running.jpg` và `shoe-sneaker.jpg` cho 2 thẻ bộ sưu tập thứ 2 và thứ 3 do model tạo ảnh hết quota ở 2 lượt gọi cuối.
- Kiểm tra:
  - `node --check mockup/app.js`: đạt (exit code 0, không lỗi cú pháp).
  - Kiểm tra tĩnh HTML/JS/ảnh: đúng 1 `<h1>`, không trùng `id`, không gãy `label[for]`, 6/6 ảnh tồn tại trên đĩa, đủ 102/102 key `i18n` ở cả `VI` và `EN`.
  - Đã xem trực tiếp cả 6 file ảnh đã tạo: sắc nét, nền `#F5F5F5` đồng nhất, không có logo hay chữ lạ.
  - **Chưa kiểm tra được trên trình duyệt thật (Chrome):** subagent trình duyệt không kết nối được do thiếu `DevToolsActivePort` (chưa bật remote debugging tại `chrome://inspect/#remote-debugging`).
- Còn lại:
  - Chờ người dùng mở xem `mockup/index.html` và duyệt bố cục trang chủ trước khi dựng mockup 12 trang còn lại.

### [2026-12-20 15:02] Hoàn tất Giai đoạn 1 — Phân tích, tạo skill.md, agent.md, design.md
- Yêu cầu: Thực hiện Giai đoạn 1 theo prompt dự án STRIDE – Sports Shoes Store: lưu và đọc `skill.md`, phân tích URL tham khảo, tạo `agent.md` và `design.md`, sau đó báo cáo và chờ duyệt.
- Đã làm:
  - Lưu nội dung `skill.md` đính kèm vào thư mục gốc dự án.
  - Tổng hợp cấu trúc giao diện tham khảo từ `skill.md` (font stack, color tokens, spacing scale, WCAG 2.2 AA, 7 trạng thái component) và bố cục trang danh sách/bộ sưu tập của Nike VN (không sao chép logo, ảnh, văn bản hay mã nguồn).
  - Tạo `agent.md` và `design.md` bao quát đầy đủ 13 trang, song ngữ Việt/Anh, hệ thống semantic token, tiêu chí WCAG 2.2 AA, anti-pattern và QA checklist.
- File thay đổi:
  - Tạo `skill.md`
  - Tạo `agent.md`
  - Tạo `design.md`
  - (Không sửa `index.html` và `.github/workflows/deploy.yml` để giữ đúng phạm vi Giai đoạn 1.)
- Lý do / quyết định:
  - Dùng `Inter` làm font hiển thị chính (hỗ trợ dấu tiếng Việt tốt, khớp yêu cầu người dùng) với fallback `Helvetica, Arial, sans-serif` (từ `skill.md`).
  - Giữ `#111111`, `#FFFFFF`, `#F5F5F5` làm 3 màu nền/chữ chủ đạo theo yêu cầu thương hiệu; tích hợp `#707072` (chữ phụ) và `#FF7334` (accent/nhãn) từ `skill.md` qua semantic tokens để đảm bảo tương phản đạt WCAG 2.2 AA.
  - Chưa chạy mockup hay đụng vào code trang để tuân thủ quy trình duyệt từng giai đoạn.
- Kiểm tra:
  - Đã kiểm tra độ tương phản WCAG cho các cặp màu token chính bằng công thức luminance chuẩn.
  - Chưa kiểm tra trên trình duyệt vì chưa dựng HTML/CSS ở Giai đoạn 1.
- Còn lại:
  - Chờ người dùng duyệt `design.md` và trả lời các câu hỏi chốt yêu cầu trước khi sang Giai đoạn 2.
