# DESIGN — STRIDE – Sports Shoes Store

> **Design Intent:** Xây dựng hệ thống giao diện thương mại điện tử tối giản, sắc nét và dễ tiếp cận chuẩn WCAG 2.2 AA cho STRIDE, lấy cảm hứng từ cấu trúc trưng bày lưới sản phẩm và bộ lọc bên trái của trang bộ sưu tập Nike nhưng sử dụng hoàn toàn nhận diện riêng của STRIDE.

---

## 1. Tổng quan
- **Thương hiệu:** STRIDE – Sports Shoes Store (logo chữ đơn giản `STRIDE`, kiểu in hoa nét đậm, tracking rộng nhẹ).
- **Ngành hàng:** Giày thể thao, giày bóng rổ, giày chạy bộ, giày sneaker và giày thời trang cho nam, nữ, trẻ em.
- **Mục tiêu:** Trưng bày bộ sưu tập mới, giúp khách hàng tìm kiếm – lọc – chọn size nhanh, quản lý giỏ hàng và đặt hàng trực tuyến mượt mà; đồng thời hỗ trợ quản trị sản phẩm, tồn kho và đơn hàng.
- **Khách hàng mục tiêu:** Nam, nữ 16–40 tuổi yêu thích thể thao, bóng rổ, chạy bộ, sneaker và phong cách năng động.
- **Phong cách & cảm giác:** Tối giản, hiện đại, kỷ luật thị giác, ảnh sản phẩm lớn sắc nét trên nền xám nhạt `#F5F5F5`, điểm nhấn cam năng động `#FF7334` dùng có kiểm soát cho nhãn/trạng thái nổi bật.
- **Ngôn ngữ:** Song ngữ **Tiếng Việt / Tiếng Anh (VI / EN)** qua bộ chuyển ngôn ngữ ở header.
- **Nguyên tắc thương hiệu:** Không sao chép logo, tên dòng sản phẩm, hình ảnh, văn bản hay mã nguồn của Nike.

---

## 2. Cấu trúc tham khảo
Nguồn phân tích: file đính kèm `skill.md` (`design-system-caitlin-clark-nike-vn`) và cấu trúc bố cục phổ biến của trang listing/bộ sưu tập tại `https://www.nike.com/vn/w/caitlin-clark-b0s81`.

### 2.1. Điểm cấu trúc kế thừa
- **Header 2 tầng gọn nhẹ:** Thanh tiện ích trên cùng (chọn ngôn ngữ VI/EN, theo dõi đơn hàng, trợ giúp, đăng nhập/đăng ký) + thanh điều hướng chính (logo chữ trái, menu danh mục giữa, ô tìm kiếm + yêu thích + giỏ hàng phải).
- **Bố cục trang danh sách / bộ sưu tập (PLP):**
  - Thanh tiêu đề dính (sticky toolbar): tên bộ sưu tập/danh mục + số lượng sản phẩm bên trái; nút **Ẩn/Hiện bộ lọc (Hide/Show Filters)** và dropdown **Sắp xếp (Sort By)** bên phải.
  - **Sidebar bộ lọc bên trái** (desktop) có các nhóm accordion đóng/mở được: Danh mục, Giới tính, Mức giá, Màu sắc (chấm màu swatch), Kích cỡ (lưới ô EU), Trạng thái/Nhãn (`New`, `Bestseller`, `Sale`).
  - **Lưới sản phẩm bên phải:** 3 cột (desktop rộng), 2 cột (tablet/mobile), ảnh lớn tỉ lệ vuông/dọc đồng nhất trên nền `#F5F5F5`, bên dưới ảnh theo đúng thứ tự: swatches màu nhỏ → nhãn ngắn (`New` / `Bestseller` / `Sale`) → tên sản phẩm → mô tả ngắn (danh mục/giới tính) → số phối màu → giá bán (và giá gốc gạch ngang nếu Sale).
- **Mobile-first:** Bộ lọc chuyển thành ngăn kéo/bottom sheet có nút **Áp dụng (Apply)** và **Xoá bộ lọc (Clear)** cố định dưới cùng; thanh sắp xếp nằm cùng hàng với nút mở bộ lọc.
- **Phân cấp token từ `skill.md`:** Kế thừa cặp màu chữ xám đậm/đen (`#707072`, `#111111`), nền trắng/đen (`#FFFFFF`, `#000000`), màu nhấn cam (`#FF7334`), thang spacing cơ bản (`5px`, `8px`, `10px`, `12px`) mở rộng theo lưới 4px/8px, và yêu cầu WCAG 2.2 AA (keyboard-first, `focus-visible` rõ, 7 trạng thái cho mọi component).

### 2.2. Điều chỉnh riêng cho STRIDE (so với `skill.md`)
- **Font chữ:** `skill.md` ghi `Helvetica Now Text Medium` (font bản quyền Nike). Theo yêu cầu dự án, STRIDE **phải** dùng **`Inter`** (tối ưu dấu tiếng Việt, miễn phí từ Google Fonts / self-host trong `assets/fonts/`), fallback `Roboto, Helvetica, Arial, sans-serif`.
- **Cỡ chữ tối thiểu:** `skill.md` liệt kê `xs=9px` và `base=12px`; để đảm bảo dễ đọc trên màn hình web và hỗ trợ tiếng Việt có dấu, STRIDE dùng `14px`/`16px` cho nội dung chính và chỉ dùng `12px` cho nhãn phụ/metadata (không dùng `9px` cho nội dung đọc).
- **Màu cam `#FF7334`:** Kiểm chứng WCAG cho thấy `#FF7334` trên nền `#FFFFFF` chỉ đạt `2.71:1` (không đạt AA cho chữ thường). Do đó **bắt buộc** chỉ dùng `#FF7334` làm nền badge với chữ đen `#111111` (`6.97:1`) hoặc điểm nhấn đồ hoạ; khi dùng làm chữ trên nền trắng phải dùng `--color-accent-text` (`#C84B14`, đạt `4.70:1`).

---

## 3. Sitemap
URL thân thiện (dạng tĩnh ở Giai đoạn 2–3, có thể map URL sạch qua `.htaccess` ở Giai đoạn 4 nếu dùng PHP):

```text
/                                   → Trang chủ (Home)
├── /shop.html                      → Trang sản phẩm (All Products / Shop)
├── /categories.html                → Trang danh mục sản phẩm (Categories)
├── /collections.html               → Trang bộ sưu tập (Collections — bố cục kiểu Caitlin Clark PLP)
├── /product.html?slug=<ten-giay>   → Trang chi tiết sản phẩm (Product Details)
├── /cart.html                      → Trang giỏ hàng (Shopping Cart)
├── /checkout.html                  → Trang thanh toán (Checkout)
├── /about.html                     → Trang giới thiệu (About Us)
├── /contact.html                   → Trang liên hệ (Contact)
├── /news.html                      → Trang tin tức / Blog (News List)
│   └── /news-detail.html?slug=...  → (Đề xuất bổ sung) Chi tiết bài viết
├── /auth.html                      → Đăng nhập / Đăng ký (Login / Register — 2 tab)
├── /orders.html                    → Quản lý / Theo dõi đơn hàng (Order Tracking)
└── /admin/index.html               → Trang quản trị (Admin Dashboard: sản phẩm, tồn kho, đơn hàng)
```

*(Đề xuất file phụ kỹ thuật ở Giai đoạn 3–5: `/sitemap.xml`, `/robots.txt`, `/404.html`.)*

---

## 4. Hệ thống thiết kế (Semantic Tokens)

### 4.1. Màu sắc & kiểm tra tương phản WCAG 2.2 AA
Mọi component **phải** dùng biến semantic `--color-*`, không viết trực tiếp mã hex trong quy tắc component.

| Semantic token | Giá trị | Công dụng | Tương phản đã kiểm chứng |
| --- | --- | --- | --- |
| `--color-brand-primary` | `#111111` | Nút chính, logo chữ, tiêu đề, viền active | `#FFFFFF` trên `#111111` = **18.88:1** (AAA) |
| `--color-brand-black` | `#000000` | Nền hero tối / footer nhấn (từ `skill.md`) | `#FFFFFF` trên `#000000` = **21.00:1** (AAA) |
| `--color-surface-base` | `#FFFFFF` | Nền trang chính, card mở rộng, dropdown | `#111111` trên `#FFFFFF` = **18.88:1** (AAA) |
| `--color-surface-muted` | `#F5F5F5` | Nền ảnh sản phẩm, thanh công cụ, section xen kẽ | `#111111` trên `#F5F5F5` = **17.32:1** (AAA) |
| `--color-surface-hover` | `#EBEBEB` | Nền nút secondary/filter chip khi hover | — |
| `--color-surface-inverse` | `#111111` | Nền footer, thông báo toast, nút chính | — |
| `--color-text-primary` | `#111111` | Chữ chính, tên sản phẩm, giá bán | **18.88:1** trên `#FFFFFF` (AAA) |
| `--color-text-secondary` | `#707072` | Mô tả phụ, metadata, placeholder (từ `skill.md`) | **4.94:1** trên `#FFFFFF` (AA) / **4.53:1** trên `#F5F5F5` (AA) |
| `--color-text-muted-strong` | `#59595B` | Chữ nhỏ trên nền `#F5F5F5` để dư biên AA | **6.41:1** trên `#F5F5F5` (AA) / **6.99:1** trên `#FFFFFF` |
| `--color-text-inverse` | `#FFFFFF` | Chữ trên nền `#111111` hoặc `#000000` | **18.88:1** / **21.00:1** |
| `--color-accent-bg` | `#FF7334` | Nền nhãn `Sale`, điểm nhấn (từ `skill.md`) | `#111111` trên `#FF7334` = **6.97:1** (AA) |
| `--color-accent-text` | `#C84B14` | Chữ cam nhấn / giá giảm trên nền trắng | **4.70:1** trên `#FFFFFF` (AA) |
| `--color-border-subtle` | `#E5E5E5` | Đường kẻ chia trang trí (không dùng làm viền input) | **1.26:1** (chỉ trang trí) |
| `--color-border-strong` | `#767676` | Viền input, select, nút outline (đạt Non-text AA ≥ 3:1) | **4.54:1** trên `#FFFFFF` |
| `--color-focus-ring` | `#111111` | Vòng `focus-visible` (2px solid, offset 2px; nền tối dùng `#FFFFFF`) | **18.88:1** |
| `--color-status-error` | `#B42318` | Lỗi form, hết hàng, huỷ đơn | **6.57:1** trên `#FFFFFF` (AA) |
| `--color-status-success` | `#1E7A46` | Đã giao, đặt hàng thành công, còn hàng | **5.35:1** trên `#FFFFFF` (AA) |
| `--color-status-warning` | `#9A3412` | Sắp hết hàng, chờ xác nhận | **7.31:1** trên `#FFFFFF` (AAA) |

### 4.2. Chữ (Typography)
- `--font-family-primary`: `'Inter', 'Roboto', Helvetica, Arial, sans-serif` (hỗ trợ tiếng Việt đầy đủ).
- Trọng lượng (weight): `--font-weight-regular: 400`, `--font-weight-medium: 500`, `--font-weight-semibold: 600`, `--font-weight-bold: 700`.

| Token | Desktop (≥1024px) | Mobile (390px) | Line height | Trọng lượng | Ứng dụng |
| --- | --- | --- | --- | --- | --- |
| `--font-size-2xl` | `48px` (`3rem`) | `32px` (`2rem`) | `1.1` | `700` | Hero heading (`h1` trang chủ) |
| `--font-size-xl` | `24px` (`1.5rem`) | `20px` (`1.25rem`) | `1.25` | `600` | Tiêu đề section, `h1` trang con |
| `--font-size-lg` | `16px` (`1rem`) | `16px` (`1rem`) | `1.5` | `500`–`600` | Tên sản phẩm, nội dung chính quan trọng, nút CTA |
| `--font-size-md` | `14px` (`0.875rem`) | `14px` (`0.875rem`) | `1.5` | `400`–`500` | Nội dung đọc, form, giá phụ, menu |
| `--font-size-sm` | `12px` (`0.75rem`) | `12px` (`0.75rem`) | `1.4` | `500` | Badge (`New`, `Bestseller`, `Sale`), caption, utility bar |
| `--font-size-xs` | `10px` (`0.625rem`) | `10px` (`0.625rem`) | `1.2` | `600` | Chỉ dùng cho số đếm nhỏ trên icon giỏ hàng (không dùng cho câu văn) |

### 4.3. Khoảng cách, lưới, container & breakpoint
- **Spacing tokens (mở rộng từ `skill.md`):**
  - `--space-1: 5px` (từ `skill.md` — khe badge/micro)
  - `--space-2: 8px`
  - `--space-3: 10px` (từ `skill.md`)
  - `--space-4: 12px`
  - `--space-5: 16px`
  - `--space-6: 24px`
  - `--space-7: 32px`
  - `--space-8: 48px`
  - `--space-9: 64px`
- **Container:** `--container-max: 1440px`, lề ngang: `16px` (390px), `24px` (768px), `48px` (1440px).
- **Breakpoints (mobile-first):**
  - Mobile mặc định: `390px` (lưới 2 cột sản phẩm, gap `12px`)
  - Tablet `md`: `>= 768px` (lưới 2–3 cột sản phẩm, gap `16px`)
  - Desktop `lg`: `>= 1024px` (hiện sidebar filter trái `240px`, lưới 3 cột sản phẩm, gap `16px`)
  - Wide `xl`: `>= 1280px` (lưới 3 cột ảnh lớn sắc nét, sidebar `260px`, gap `24px`)

### 4.4. Bo góc, đổ bóng, viền & chuyển động
- **Bo góc:**
  - `--radius-none: 0px` (ảnh sản phẩm vuông cạnh kiểu Nike, banner, table)
  - `--radius-sm: 4px` (input, ô chọn size, thumbnail)
  - `--radius-md: 8px` (card thông tin giỏ hàng, modal, admin box)
  - `--radius-pill: 9999px` (nút chính CTA, filter chip, badge `New`/`Sale`)
- **Đổ bóng:** ưu tiên flat design tối giản (`--shadow-none: none`); chỉ dùng `--shadow-overlay: 0 8px 24px rgba(17, 17, 17, 0.12)` cho drawer filter, mega-menu dropdown, toast và modal.
- **Viền:** `--border-thin: 1px solid var(--color-border-subtle)`, `--border-control: 1px solid var(--color-border-strong)`, `--border-active: 2px solid var(--color-brand-primary)`.
- **Chuyển động:** `--duration-fast: 150ms`, `--duration-normal: 250ms`, `--ease-standard: cubic-bezier(0.2, 0, 0, 1)`. Bắt buộc tôn trọng `@media (prefers-reduced-motion: reduce)`.

### 4.5. Hình ảnh & tỉ lệ khung
- Ảnh sản phẩm (PLP & PDP): `aspect-ratio: 1 / 1` (trên mobile có thể `4 / 5` nếu ảnh chụp dọc), `object-fit: cover` / `contain`, nền `--color-surface-muted`.
- Banner hero: `16 / 9` trên desktop (giới hạn `max-height: 620px`), `4 / 5` trên mobile.
- Card bộ sưu tập / tin tức: `4 / 3` hoặc `16 / 10`.
- Ảnh bắt buộc có `width`, `height`, `alt` mô tả rõ (tiếng Việt/Anh theo ngôn ngữ chọn) và `loading="lazy"` (trừ ảnh LCP đầu trang chủ).

---

## 5. Thành phần dùng chung
Mọi component **phải** định nghĩa đủ 7 trạng thái: `default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`, `error` (trừ thành phần tĩnh không tương tác).

### 5.1. Header & Điều hướng (dùng chung mọi trang)
- **Utility bar (trên cùng, nền `#F5F5F5`, cao `36px`, chữ `12px`):** bên phải gồm chọn ngôn ngữ (`VI | EN`), `Theo dõi đơn hàng`, `Trợ giúp`, `Đăng nhập / Đăng ký`. Ẩn bớt sang menu mobile ở `390px`.
- **Main navbar (cao `60px` desktop / `56px` mobile, nền `#FFFFFF`, sticky khi cuộn lên):**
  - Trái: Logo chữ **`STRIDE`** (`20px–22px`, bold, tracking `0.08em`, liên kết về `/`).
  - Giữa (desktop): `Mới & Nổi bật`, `Nam`, `Nữ`, `Trẻ em`, `Bộ sưu tập`, `Sale`, `Tin tức`.
  - Phải: Ô tìm kiếm pill (mở overlay gợi ý nhanh theo tên), nút `Giỏ hàng` (kèm badge số lượng), nút `Menu` (chỉ mobile).
- **Trạng thái:**
  - `default`: chữ `--color-text-primary`.
  - `hover`: gạch chân `2px` dưới mục menu; icon có nền tròn `--color-surface-muted`.
  - `focus-visible`: `outline: 2px solid var(--color-focus-ring); outline-offset: 2px`.
  - `active`: gạch chân cố định cho trang hiện tại (`aria-current="page"`).
  - `disabled` / `loading`: skeleton bar cho kết quả gợi ý tìm kiếm.
  - `error`: thông báo gọn trong dropdown tìm kiếm khi lỗi mạng hoặc không tìm thấy sản phẩm (`"Không tìm thấy sản phẩm phù hợp"`).
- **Hành vi bàn phím/touch:** hỗ trợ `Tab`, `Enter`, `Escape` đóng dropdown/menu mobile, trap focus trong mobile drawer.

### 5.2. Footer (dùng chung mọi trang)
- Nền `--color-surface-inverse` (`#111111`), chữ `--color-text-inverse` (`#FFFFFF`) và liên kết phụ độ tương phản cao (`>= 4.5:1`).
- Bố cục 4 cột trên desktop (`Mua sắm`, `Hỗ trợ khách hàng`, `Về STRIDE`, `Kết nối & Newsletter`); accordion đóng/mở trên mobile.
- Dòng bản quyền dưới cùng: `© 2026 STRIDE. All rights reserved.` + chọn nhanh `VI / EN` + liên kết chính sách.

### 5.3. Nút bấm (Button)
- Biến thể: `primary` (nền `#111111`, chữ `#FFFFFF`, pill), `secondary` (nền `#FFFFFF`, viền `#767676`, chữ `#111111`, pill), `ghost` (chữ `#111111`, gạch chân khi hover), `danger` (nền `#B42318`, chữ `#FFFFFF` — dùng trong Admin/xoá).
- Kích thước: tối thiểu cao `44px` (đạt chuẩn chạm WCAG 2.2 Target Size), padding ngang `24px`, font `14px`–`16px` medium.
- 7 trạng thái:
  - `default`: hiển thị chuẩn theo biến thể.
  - `hover`: `primary` mờ nhẹ/đổi sang `#333333`; `secondary` đổi nền `--color-surface-hover`.
  - `focus-visible`: `outline: 2px solid var(--color-focus-ring); outline-offset: 2px`.
  - `active`: `transform: scale(0.98)` (hoặc tối màu hơn nếu `prefers-reduced-motion`).
  - `disabled`: `opacity: 0.45`, `cursor: not-allowed`, `aria-disabled="true"`.
  - `loading`: spinner nhỏ cạnh label + `aria-busy="true"`, khoá nhấn lặp.
  - `error`: hiển thị thông báo lỗi liên quan ngay dưới nhóm hành động (`role="alert"`).

### 5.4. Card sản phẩm (Product Card)
- Cấu trúc từ trên xuống:
  1. Khung ảnh `1:1` nền `#F5F5F5` (góc `0px`), hỗ trợ nút yêu thích nhỏ (tuỳ chọn) và ảnh phụ khi hover trên desktop.
  2. Dãy nhãn góc hoặc dưới ảnh: `New` (nền `#111111`, chữ `#FFFFFF`), `Bestseller` (nền `#FFFFFF`, viền `#111111`, chữ `#111111`), `Sale` (nền `#FF7334`, chữ `#111111`).
  3. Swatches màu (chấm tròn `14px`, vùng bấm `>= 24px`, tối đa 4 chấm + `+n`).
  4. Tên sản phẩm (`16px` medium, tối đa 2 dòng, `line-clamp: 2`).
  5. Dòng phụ (`14px`, `#707072`): ví dụ `Giày bóng rổ · Nam`.
  6. Giá bán (`16px` semibold; nếu giảm giá: giá mới `#C84B14`, giá cũ `#707072` gạch ngang + `% giảm`).
- Trạng thái: `default`, `hover` (hiện ảnh góc 2/viền nhẹ swatch), `focus-visible` (outline bao card/link), `active` (giảm nhẹ độ mờ), `disabled` (hết hàng — nhãn `Hết hàng` rõ ràng), `loading` (skeleton xám nhạt `#EBEBEB`), `error` (ảnh fallback placeholder STRIDE khi ảnh lỗi).
- Dài/tràn nội dung: tên dài tự cắt 2 dòng (`text-overflow: ellipsis`); không có sản phẩm hiển thị empty state kèm nút `Xoá bộ lọc`.

### 5.5. Bộ lọc (Filter Sidebar / Mobile Drawer)
- Desktop: cột trái cố định `240px–260px`, cuộn độc lập, các nhóm accordion: `Danh mục`, `Giới tính`, `Kích cỡ (EU 35–46)`, `Màu sắc`, `Khoảng giá`, `Nhãn`.
- Mobile (`< 1024px`): mở dạng full-height/bottom sheet khi bấm `Bộ lọc (số lượng)`, có nút `Xoá tất cả` và `Xem X sản phẩm`.
- Ô chọn size: lưới 3–4 cột, cao `>= 44px`, viền `#767676`; trạng thái chọn: viền/nền `#111111` chữ `#FFFFFF`; hết size: gạch chéo + `disabled`.

### 5.6. Form & Control (Input, Select, Textarea, Checkbox, Radio)
- Mọi ô nhập **bắt buộc** có `<label>` hiển thị rõ (không dùng placeholder thay label).
- Viền `#767676` (`4.54:1`), bo góc `4px`, cao tối thiểu `44px`, cỡ chữ `16px` trên mobile (tránh iOS tự zoom).
- Lỗi validation hiển thị ngay dưới ô nhập bằng `#B42318` + icon/ký hiệu + `aria-invalid="true"` + `aria-describedby`.
- Trạng thái: `default`, `hover`, `focus-visible`, `active`, `disabled`, `loading` (disable + spinner nút submit), `error`.

---

## 6. Bố cục từng trang (13 trang)

### 6.1. Trang chủ (`/` — `index.html`)
1. **Header dùng chung** (sticky) + thanh thông báo khuyến mãi ngắn (vd: miễn phí vận chuyển đơn từ 1.500.000đ).
2. **Hero Banner chính:** ảnh lớn toàn chiều rộng + heading `h1` (`48px` desktop / `32px` mobile) + mô tả ngắn + 2 nút pill (`Mua ngay` / `Xem bộ sưu tập`). Mobile: ảnh `4:5`, chữ đặt gọn dưới ảnh để giữ tương phản tốt.
3. **Bộ sưu tập nổi bật (Featured Collections):** 2–3 card ảnh lớn ngang nhau (vd: Bóng rổ, Chạy bộ, Sneaker đường phố). Mobile: cuộn ngang snap hoặc xếp dọc 1 cột.
4. **Sản phẩm mới / Bán chạy (Trending Grid):** lưới 4 cột desktop (2 cột mobile) với tab lọc nhanh `Mới về` / `Bán chạy` / `Giảm giá`.
5. **Mua theo danh mục (Shop by Category):** 4–5 card (Nam, Nữ, Trẻ em, Bóng rổ, Chạy bộ) có ảnh + nhãn rõ.
6. **Banner câu chuyện thương hiệu / STRIDE Lab:** khối nhấn nền tối `#111111` giới thiệu ngắn giá trị sản phẩm + CTA sang trang Giới thiệu.
7. **Tin tức & Mẹo chọn giày mới nhất:** 3 card bài viết (ảnh `16:10`, ngày đăng, tiêu đề, link `Đọc thêm`).
8. **Đăng ký bản tin (Newsletter)** đơn giản + **Footer dùng chung**.

### 6.2. Trang sản phẩm (`/shop.html`)
- Thanh tiêu đề dính: `h1` "Tất cả sản phẩm" + số lượng kết quả + nút `Ẩn/Hiện bộ lọc` + dropdown `Sắp xếp` (Mới nhất, Bán chạy, Giá thấp → cao, Giá cao → thấp).
- Thanh hiển thị các chip bộ lọc đang áp dụng (`Nam ×`, `EU 42 ×`, `Xoá tất cả`).
- 2 cột: Sidebar lọc trái (`240px–260px`) + Lưới sản phẩm phải (3 cột desktop / 2 cột mobile) + phân trang hoặc nút `Xem thêm`.
- Empty state rõ ràng khi không có kết quả khớp.

### 6.3. Trang danh mục (`/categories.html`)
- `h1` "Danh mục sản phẩm" + lưới card lớn theo **Loại giày** (Chạy bộ, Bóng rổ, Sneaker, Thời trang) và theo **Đối tượng** (Nam, Nữ, Trẻ em).
- Mỗi card dẫn thẳng tới `/shop.html?category=...` hoặc `?gender=...` đã áp sẵn bộ lọc.

### 6.4. Trang bộ sưu tập (`/collections.html`) — *tham khảo trực tiếp trang Caitlin Clark*
- Banner giới thiệu ngắn bộ sưu tập đang chọn (`h1` tên BST, đoạn mô tả 2 dòng, không chiếm quá nhiều chiều cao màn hình đầu).
- Thanh chọn bộ sưu tập ngang (pill tabs cuộn ngang trên mobile).
- Bố cục y hệt PLP Nike: sticky toolbar (số lượng + Ẩn/Hiện bộ lọc + Sắp xếp) → Sidebar bộ lọc trái → Lưới 3 cột ảnh lớn phải với swatch màu và nhãn `New` / `Bestseller` / `Sale`.

### 6.5. Trang chi tiết sản phẩm (`/product.html?slug=...`)
- Breadcrumb (`Trang chủ / Nam / Giày bóng rổ / Tên sản phẩm`).
- Desktop 2 cột:
  - Trái (`60%`): Gallery ảnh lớn (dọc hoặc thumbnail bên trái + ảnh chính) hỗ trợ zoom/chuyển phím mũi tên. Mobile: slider vuốt ngang có chỉ số `1/5`.
  - Phải (`40%`, sticky): nhãn (`New`/`Bestseller`/`Sale`), `h1` tên giày, danh mục, giá bán, swatches màu, lưới chọn kích cỡ EU (kèm link mở modal **Bảng quy đổi size**), chọn số lượng, nút `Thêm vào giỏ hàng` (primary pill full-width), nút `Mua ngay` (secondary pill).
- Bên dưới: accordion `Mô tả chi tiết`, `Thông số kỹ thuật`, `Vận chuyển & Đổi trả`, `Đánh giá khách hàng` + dải `Sản phẩm liên quan`.
- Mobile: thanh CTA cố định gọn ở đáy màn hình khi cuộn qua nút mua.

### 6.6. Trang giỏ hàng (`/cart.html`)
- 2 cột desktop (xếp dọc mobile):
  - Trái: danh sách sản phẩm trong giỏ (ảnh vuông nhỏ, tên, màu, size, đơn giá, bộ tăng/giảm số lượng, nút `Xoá`, cảnh báo nếu vượt tồn kho).
  - Phải (sticky): `Tóm tắt đơn hàng` (tạm tính, phí vận chuyển, mã giảm giá, tổng cộng, nút `Tiến hành thanh toán`).
- Empty state khi giỏ trống với nút quay lại `Khám phá sản phẩm`.

### 6.7. Trang thanh toán (`/checkout.html`)
- Bố cục 2 cột tối giản (giảm nhiễu để tăng tỷ lệ chốt đơn):
  - Trái: form từng bước rõ ràng — Thông tin người nhận & địa chỉ giao hàng → Phương thức giao hàng → Phương thức thanh toán (COD, Chuyển khoản VietQR / cổng thanh toán ở Giai đoạn 4) → Ghi chú đơn hàng.
  - Phải: tóm tắt giỏ hàng, mã giảm giá, tổng tiền cuối, nút `Đặt hàng`.
- Màn hình xác nhận đơn thành công hiển thị **mã đơn hàng** + nút `Theo dõi đơn hàng`.

### 6.8. Trang giới thiệu (`/about.html`)
- Hero ngắn + câu chuyện thương hiệu STRIDE → 3 giá trị cốt lõi (Thiết kế tối giản, Hiệu năng, Giá trị bền vững) → Con số nổi bật (`[NỘI DUNG TẠM]`) → CTA xem sản phẩm.

### 6.9. Trang liên hệ (`/contact.html`)
- 2 cột: bên trái thông tin cửa hàng, hotline, email, giờ mở cửa (`[NỘI DUNG TẠM]`); bên phải form liên hệ (họ tên, email, chủ đề, nội dung, nút gửi kèm xác thực & thông báo kết quả).
- Khu vực FAQ ngắn (accordion) về size, đổi trả, bảo hành và giao hàng.

### 6.10. Trang tin tức / Blog (`/news.html`)
- `h1` "Tin tức & Cẩm nang", lọc danh mục bài viết bằng pill tabs (Tất cả, Ra mắt mới, Hướng dẫn chọn giày, Tập luyện).
- Bài viết nổi bật đầu trang + lưới 3 cột (desktop) / 1 cột (mobile) các bài còn lại.

### 6.11. Trang đăng nhập / đăng ký (`/auth.html`)
- Thẻ giữa màn hình tối đa `440px`, 2 tab dễ chuyển đổi (`Đăng nhập` / `Đăng ký`) hỗ trợ `aria-selected` và bàn phím.
- Form rõ nhãn, nút hiện/ẩn mật khẩu, liên kết `Quên mật khẩu?`, thông báo lỗi trực tiếp. Khi đã đăng nhập: chuyển tới trang quản lý tài khoản/đơn hàng.

### 6.12. Trang quản lý / theo dõi đơn hàng (`/orders.html`)
- Cho phép tra cứu nhanh bằng **Mã đơn hàng + Số điện thoại/Email** (nếu chưa đăng nhập) hoặc xem danh sách lịch sử đơn (nếu đã đăng nhập).
- Timeline trạng thái trực quan: `Chờ xác nhận` → `Đang chuẩn bị` → `Đang giao` → `Đã giao` (hoặc `Đã huỷ`).
- Bảng/card đơn hàng responsive (dạng card xếp dọc trên mobile).

### 6.13. Trang quản trị (`/admin/index.html`)
- Bố cục sidebar trái (menu: `Tổng quan`, `Sản phẩm`, `Tồn kho theo size`, `Đơn hàng`, `Khách hàng`) + khu vực nội dung phải; mobile chuyển thành topbar + drawer.
- **Tổng quan:** 4 thẻ KPI (doanh thu tạm, đơn chờ xử lý, sản phẩm sắp hết hàng, tổng khách hàng) + bảng đơn hàng mới nhất.
- **Sản phẩm:** tìm kiếm, thêm/sửa/xoá sản phẩm, gán nhãn (`New`, `Bestseller`, `Sale`), upload ảnh (backend PHP), quản lý biến thể màu/size.
- **Tồn kho:** cập nhật nhanh số lượng theo từng size EU, tô màu cảnh báo khi `< 5` đôi (`--color-status-warning`).
- **Đơn hàng:** lọc theo trạng thái, xem chi tiết và đổi trạng thái giao hàng.

---

## 7. Chức năng & luồng dữ liệu
| Chức năng | Giai đoạn 2–3 (Frontend / demo) | Giai đoạn 4 (PHP + MySQL trên 123HOST) |
| --- | --- | --- |
| Đa ngôn ngữ VI / EN | Bộ từ điển JSON (`assets/js/i18n.js`) + lưu `localStorage`, cập nhật `lang` attribute | Lưu ngôn ngữ người dùng + bảng nội dung song ngữ |
| Tìm kiếm theo tên | Lọc tức thời trên `products.json` có debounce `200ms` | API PHP `GET /api/products.php?q=...` (MySQL fulltext/LIKE) |
| Lọc (danh mục, giới tính, size, màu, giá, nhãn) & Sắp xếp | Đồng bộ với URL query params (`?gender=men&size=42&sort=price_asc`) để chia sẻ link | Truy vấn MySQL có phân trang + index |
| Giỏ hàng (thêm/xoá/sửa số lượng, chọn size & màu) | Lưu `localStorage`, đồng bộ badge header | Đồng bộ session/bảng `carts` khi đăng nhập |
| Tài khoản (đăng ký / đăng nhập / hồ sơ) | Mock flow kiểm tra form đầy đủ | PHP `password_hash()`/`password_verify()`, session bảo mật, CSRF token |
| Đặt hàng & thanh toán | Validate form, sinh mã đơn demo, lưu `localStorage` | Lưu `orders` + `order_items`, trừ tồn kho trong transaction; COD + VietQR/cổng thanh toán (tuỳ chọn) |
| Theo dõi đơn hàng | Hiển thị timeline từ đơn demo | API kiểm tra mã đơn + email/SĐT hoặc theo tài khoản |
| Admin Dashboard | Giao diện CRUD đầy đủ với dữ liệu mẫu | Xác thực phân quyền `admin`, upload ảnh an toàn (kiểm tra MIME/size), prepared statements PDO |

---

## 8. Yêu cầu Accessibility (WCAG 2.2 AA) — Tiêu chí kiểm thử
- **Tương phản:** Mọi văn bản thường **phải** đạt `>= 4.5:1`, văn bản lớn (`>= 24px` hoặc `>= 18.67px` đậm) và thành phần UI **phải** đạt `>= 3:1` (đã xác minh tại mục 4.1).
- **Bàn phím:** Mọi nút, link, bộ lọc, swatch, size, tab, modal **phải** điều hướng được bằng `Tab` / `Shift+Tab` / `Enter` / `Space` / phím mũi tên (tab) / `Escape` (đóng drawer/modal). Không có keyboard trap ngoài modal đang mở.
- **Focus indicator:** `:focus-visible` **phải** hiển thị rõ (`outline: 2px solid` + `offset: 2px`); cấm `outline: none` mà không thay thế.
- **Vùng chạm:** Mọi control tương tác trên mobile **nên** đạt tối thiểu `44×44px` (tối thiểu cứng `24×24px` theo WCAG 2.2 SC 2.5.8).
- **Ngữ nghĩa & nhãn:** Mỗi trang **phải** có đúng 1 `<h1>`, landmark `<header>`, `<nav>`, `<main>`, `<footer>`, link `Skip to main content`, `aria-label` rõ cho nút chỉ có icon, `<label>` gắn với mọi input bằng `for`/`id`, lỗi báo qua `role="alert"`.
- **Giảm chuyển động:** Tôn trọng `prefers-reduced-motion: reduce`.

---

## 9. Quy chuẩn nội dung & giọng điệu
- **Giọng điệu:** Ngắn gọn, tự tin, hướng hành động, rõ ràng (không sáo rỗng, không dùng câu nhãn mơ hồ).
- **Ví dụ nên dùng / không nên dùng:**
  - Nên: `Thêm vào giỏ hàng` / `Add to bag` — Không nên: `Xác nhận` / `Bấm vào đây`
  - Nên: `Áp dụng bộ lọc (12)` / `Apply filters (12)` — Không nên: `OK`
  - Nên: `Không tìm thấy sản phẩm phù hợp. Hãy thử bỏ bớt bộ lọc.` — Không nên: `Trống.`
  - Nên: `Chữ có dấu tiếng Việt rõ, giá định dạng 2.490.000₫ (VI) hoặc 2,490,000 VND (EN).`
- Nội dung chưa được khách hàng cung cấp trong Mockup **phải** gắn nhãn `[NỘI DUNG TẠM]`.

---

## 10. Anti-patterns (Điều cấm)
- Không dùng mã hex rời rạc trong CSS component (phải dùng `--color-*`).
- Không dùng chữ `#FF7334` trên nền trắng cho chữ nhỏ (`2.71:1` — fail AA).
- Không dùng `#E5E5E5` làm viền ô nhập hay nút outline.
- Không ẩn vòng focus (`outline: none` không có kiểu thay thế).
- Không dùng logo, tên bộ sưu tập hay ảnh từ Nike.
- Không đẩy `mockup/`, `agent.md`, `design.md`, `skill.md`, `.git`, `.github` lên hosting khi deploy.
- Không ghi cứng thông tin FTP, mật khẩu DB hay API key vào mã nguồn.

---

## 11. QA Checklist (Dùng cho Giai đoạn 2–5)
- [ ] Kiểm tra responsive ở `390px`, `768px`, `1440px` (không tràn ngang `scrollWidth <= innerWidth`).
- [ ] Đúng 1 thẻ `<h1>` mỗi trang, cấu trúc heading không nhảy cấp.
- [ ] Toàn bộ control dùng được bằng bàn phím, thấy rõ `focus-visible`.
- [ ] Đã kiểm tra đủ 7 trạng thái của button, input, product card, filter chip.
- [ ] Đã kiểm tra tương phản màu thực tế, `alt` ảnh, `label` form, `prefers-reduced-motion`.
- [ ] Chuyển đổi ngôn ngữ VI ↔ EN không vỡ layout (chuỗi dài hơn không tràn nút/card).
- [ ] Không có lỗi trong Console trình duyệt và không có link/ảnh gãy (404).
- [ ] Kiểm tra SEO cơ bản: `title`, `meta description`, Open Graph, `sitemap.xml`, `robots.txt`.

---

## 12. Lịch sử thay đổi thiết kế
- **[2026-12-20]** Khởi tạo `design.md` cho dự án STRIDE – Sports Shoes Store dựa trên yêu cầu dự án và `skill.md` (chưa duyệt — Giai đoạn 1).
