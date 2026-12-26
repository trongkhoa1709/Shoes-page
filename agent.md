# AGENT LOG — STRIDE – Sports Shoes Store

## Trạng thái hiện tại
- Giai đoạn: Frontend hoàn chỉnh (Giai đoạn 3 — đã xong toàn bộ 15 trang HTML chính thức + `/assets/` + SEO cơ bản, chờ xác nhận để sang Giai đoạn 4 hoặc Giai đoạn 5)
- Đã xong:
  - Giai đoạn 1: Lưu `skill.md`, tạo `agent.md` và `design.md` (đã duyệt).
  - Giai đoạn 2: Trọn bộ 14 trang mockup tĩnh trong `mockup/` (đã duyệt).
  - Giai đoạn 3: Chuyển sang Frontend chính thức tại thư mục gốc (`/assets/css/styles.css`, `/assets/js/{data,shared,plp}.js`, `/assets/images/*.jpg`, 14 trang sản phẩm/nội dung/quản trị thay thế `index.html` gốc), xoá thanh ribbon `MOCKUP`, bổ sung SEO meta + Open Graph cho 9 trang công khai, giữ `noindex` cho 6 trang riêng tư/giao dịch, thêm `sitemap.xml`, `robots.txt` và `404.html`.
- Đang làm: Chờ người dùng kiểm tra Frontend chính thức và xác nhận bước tiếp theo (Giai đoạn 4 — Backend PHP + MySQL hoặc bỏ qua Backend để cập nhật ngay Giai đoạn 5 — Deploy).
- Việc tiếp theo:
  1. Người dùng xác nhận Frontend Giai đoạn 3 hoàn tất.
  2. Giai đoạn 4 (nếu triển khai thật với DB): xây dựng PHP 8.x + MySQL trên 123HOST (sản phẩm, biến thể tồn kho size, tài khoản `password_hash()`, đơn hàng + trừ tồn kho trong transaction, API cho trang Admin có đăng nhập phân quyền).
  3. Giai đoạn 5: Cập nhật `.github/workflows/deploy.yml` để loại trừ `**/mockup/**`, `agent.md`, `design.md`, `skill.md` khi đẩy lên 123HOST.
- Vấn đề còn tồn:
  - Nội dung sản phẩm, địa chỉ, hotline, email, hình ảnh thật của cửa hàng vẫn đang dùng dữ liệu giữ chỗ `[NỘI DUNG TẠM]` — sẵn sàng thay khi người dùng cung cấp.
  - `.github/workflows/deploy.yml` chưa thêm `exclude` cho `mockup/`, `agent.md`, `design.md`, `skill.md` (để dành Giai đoạn 5 hoặc cập nhật ngay nếu người dùng muốn).
  - Chưa xoá thư mục `mockup/` (chỉ nên xoá hoặc giữ lại sau khi loại trừ khỏi deploy).
  - Chưa chạy kiểm tra trực quan tự động trên Chrome trong phiên này (chỉ kiểm tra cú pháp JS và kiểm tra tĩnh HTML/link/ID/SEO).

## Quy ước dự án
- Công nghệ dự kiến:
  - Frontend: HTML5 ngữ nghĩa + CSS3 (biến custom properties từ `design.md`, mobile-first) + JavaScript thuần (ES6+, module gọn).
  - Backend (Giai đoạn 4, đề xuất): PHP 8.x + MySQL (tương thích tốt Shared Hosting 123HOST, deploy qua FTP).
- Cấu trúc thư mục hiện tại:
  - `/agent.md`, `/design.md`, `/skill.md`
  - `/assets/css/styles.css`, `/assets/js/{data,shared,plp}.js`, `/assets/images/*.jpg`, `/assets/fonts/`
  - Các trang chính thức: `index.html`, `shop.html`, `collections.html`, `categories.html`, `product.html`, `cart.html`, `checkout.html`, `about.html`, `contact.html`, `news.html`, `news-detail.html`, `auth.html`, `orders.html`, `404.html`, `admin/index.html`
  - SEO: `sitemap.xml`, `robots.txt`
  - `/mockup/` — bản lưu duyệt giai đoạn 2 (không deploy ở Giai đoạn 5)
  - `/.github/workflows/deploy.yml` — tự động deploy lên 123HOST qua FTP khi push lên `main`
- Quy tắc đặt tên: chữ thường nối dấu gạch ngang (`kebab-case`) cho file/thư mục/URL/CSS class theo BEM gọn (`block__element--modifier`); biến CSS theo semantic token (`--color-*`, `--space-*`, `--font-*`, `--radius-*`).
- Deploy: `git push origin main` → GitHub Actions `SamKirkland/FTP-Deploy-Action@v4.4.0` → `/public_html/` trên 123HOST.

## Nhật ký

### [2026-12-26 09:50] Hoàn tất Giai đoạn 3 — Frontend chính thức tại thư mục gốc
- Yêu cầu: Người dùng duyệt Giai đoạn 2 (`duyệt giai đoạn 2`), chuyển mockup đã duyệt thành frontend chính thức cho toàn bộ các trang.
- Đã làm:
  - Tạo cấu trúc `/assets/` (`css/`, `js/`, `images/`, `fonts/`) và sao chép CSS + 6 ảnh gốc từ `mockup/`.
  - Chuyển đổi `assets/js/data.js`, `assets/js/shared.js`, `assets/js/plp.js`: gỡ bỏ hoàn toàn thanh ribbon `MOCKUP`, nâng cấp đường dẫn ảnh sang `assets/images/`, và chuẩn hoá `asset()` tự chuyển `images/...` cũ (nếu còn trong `localStorage`).
  - Xuất bản toàn bộ 14 trang chính thức ra thư mục gốc (thay `index.html` cũ chứa `hi`) và `admin/index.html`.
  - Gỡ `(Mockup)` khỏi `<title>`, thêm SEO `description` + Open Graph (`og:*`) cho 9 trang công khai, giữ `noindex, nofollow` cho 6 trang riêng tư/giao dịch.
  - Tạo `sitemap.xml`, `robots.txt`, và `404.html`.
- File thay đổi:
  - Tạo `/assets/css/styles.css`, `/assets/js/data.js`, `/assets/js/shared.js`, `/assets/js/plp.js`, `/assets/images/*.jpg` (6 ảnh)
  - Thay `index.html`; tạo `shop.html`, `collections.html`, `categories.html`, `product.html`, `cart.html`, `checkout.html`, `about.html`, `contact.html`, `news.html`, `news-detail.html`, `auth.html`, `orders.html`, `admin/index.html`
  - Tạo `sitemap.xml`, `robots.txt`, `404.html`
  - Cập nhật `agent.md`
  - (Giữ nguyên `mockup/` và `.github/workflows/deploy.yml` theo đúng phạm vi Giai đoạn 3.)
- Lý do / quyết định:
  - Chuẩn hoá tài nguyên về `/assets/` đúng sơ đồ mục 4 của dự án để dễ bảo trì và triển khai FTP.
  - Tách rõ trang công khai (SEO/OG đầy đủ) và trang riêng tư/giao dịch (`noindex`) theo chuẩn thương mại điện tử.
- Kiểm tra:
  - `node --check` trên `assets/js/data.js`, `shared.js`, `plp.js`: đạt (`PROD JS SYNTAX: ALL OK`).
  - Kiểm tra tĩnh 15 file HTML: không trùng `id`, không gãy link/ảnh tĩnh, không rò rỉ `mockup-banner`/`mockup/`, đủ `description` trên 9/9 trang công khai, `sitemap.xml` & `robots.txt` tồn tại.
  - Chưa chạy kiểm tra trực quan tự động trên Chrome trong phiên này.
- Còn lại:
  - Chờ người dùng kiểm tra Frontend chính thức (trên máy hoặc sau khi push lên `https://ditikay.cv/`) và xác nhận chuyển sang Giai đoạn 4 (Backend PHP + MySQL) và/hoặc Giai đoạn 5 (cập nhật `deploy.yml`).

### [2026-12-26 09:46] Hoàn tất toàn bộ 14 trang Mockup (Giai đoạn 2 — bước 2)
- Yêu cầu: Người dùng xác nhận `http://ditikay.cv/mockup/` đã hiển thị trang chủ và yêu cầu làm tiếp.
- Đã làm:
  - Tạo `mockup/data.js`: dữ liệu mẫu 9 sản phẩm giày thể thao, 4 bộ sưu tập, 4 bài viết tin tức, 3 đơn hàng mẫu và thang size EU 35–46.
  - Tạo `mockup/shared.js`: Header & Footer viết 1 lần dùng chung cho cả 14 trang (hỗ trợ `data-base="../"` cho `admin/index.html`), song ngữ VI / EN (`localStorage`), tìm kiếm gợi ý trực tiếp, giỏ hàng + yêu thích + đơn hàng + auth demo (`localStorage`), toast và mobile drawer.
  - Tạo `mockup/plp.js`: engine lọc đa tiêu chí (danh mục, giới tính, size EU, màu, khoảng giá, nhãn), sắp xếp, chip bộ lọc đang áp dụng, nút Ẩn/Hiện bộ lọc (desktop) / drawer bộ lọc (mobile) dùng chung cho `shop.html` và `collections.html`.
  - Mở rộng `mockup/styles.css` với toàn bộ CSS token-driven cho các trang con (PLP, PDP, giỏ hàng, thanh toán, auth, timeline đơn hàng, news, about, contact, admin dashboard).
  - Dựng đủ 13 trang mới: `shop.html`, `collections.html`, `categories.html`, `product.html`, `cart.html`, `checkout.html`, `about.html`, `contact.html`, `news.html`, `news-detail.html`, `auth.html`, `orders.html`, `admin/index.html`.
  - Cập nhật `mockup/index.html` dùng `data.js` + `shared.js` và nối link thật tới toàn bộ 13 trang còn lại.
- File thay đổi:
  - Tạo `mockup/data.js`, `mockup/shared.js`, `mockup/plp.js`
  - Tạo `mockup/shop.html`, `mockup/collections.html`, `mockup/categories.html`, `mockup/product.html`, `mockup/cart.html`, `mockup/checkout.html`, `mockup/about.html`, `mockup/contact.html`, `mockup/news.html`, `mockup/news-detail.html`, `mockup/auth.html`, `mockup/orders.html`, `mockup/admin/index.html`
  - Cập nhật `mockup/styles.css`, `mockup/index.html`, `agent.md`
  - (Chưa xoá `mockup/app.js`; chưa sửa `index.html` gốc và `.github/workflows/deploy.yml`.)
- Lý do / quyết định:
  - Tách `shared.js` (header/footer/state dùng chung) và `plp.js` (lọc/sắp xếp dùng chung) giúp không lặp code giữa 14 trang và dễ chuyển thẳng sang Giai đoạn 3.
  - Mọi dữ liệu thêm/sửa trên `cart.html`, `checkout.html`, `orders.html`, `auth.html`, `admin/index.html` đều đồng bộ qua `localStorage` để người dùng trải nghiệm trọn luồng mua hàng → theo dõi đơn → quản trị.
- Kiểm tra:
  - `node --check` trên `data.js`, `shared.js`, `plp.js`: đạt (không lỗi cú pháp).
  - Kiểm tra tĩnh 14 file HTML: không trùng `id`, không gãy link/ảnh tĩnh, mỗi view hiển thị đúng 1 `<h1>` (`auth.html` và `admin/index.html` tách theo nhánh `if/else` JS).
  - Chưa chạy kiểm tra trực quan tự động trên Chrome trong phiên này.
- Còn lại:
  - Chờ người dùng duyệt trọn bộ Mockup để chuyển sang Giai đoạn 3 (Frontend chính thức).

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
