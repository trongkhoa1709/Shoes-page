/* ==========================================================================
   STRIDE — Homepage Mockup Interactive Script
   Features:
   - Live VI / EN language switch (persisted in localStorage)
   - Trending product tabs (New / Bestseller / Sale) + color swatches
   - Search overlay suggestions with keyboard Escape handling
   - Mock Add-to-Cart counter + toast feedback
   - Favorite toggles & newsletter validation (with aria-invalid / role="alert")
   - Accessible mobile drawer with Escape close & focus return
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_LANG = 'stride_mockup_lang';
  const STORAGE_CART = 'stride_mockup_cart_count';
  const STORAGE_FAVS = 'stride_mockup_favs';

  const I18N = {
    vi: {
      skip: 'Chuyển tới nội dung chính',
      mockupBanner: 'BẢN MOCKUP TRANG CHỦ — Dùng ảnh minh hoạ & nội dung giữ chỗ [NỘI DUNG TẠM] để duyệt bố cục (Giai đoạn 2).',
      utilityNote: 'Miễn phí giao hàng cho đơn từ 1.500.000₫ [NỘI DUNG TẠM]',
      trackOrder: 'Theo dõi đơn hàng',
      help: 'Hỗ trợ',
      auth: 'Đăng nhập / Đăng ký',
      navNew: 'Mới & Nổi bật',
      navMen: 'Nam',
      navWomen: 'Nữ',
      navKids: 'Trẻ em',
      navCollections: 'Bộ sưu tập',
      navSale: 'Sale',
      navNews: 'Tin tức',
      searchPlaceholder: 'Tìm tên giày...',
      searchLabel: 'Tìm kiếm sản phẩm',
      searchEmpty: 'Không tìm thấy sản phẩm phù hợp. Hãy thử từ khoá khác.',
      openSearch: 'Mở tìm kiếm',
      openCart: 'Giỏ hàng',
      openMenu: 'Mở menu điều hướng',
      closeMenu: 'Đóng menu',
      promoText: 'Ưu đãi mở bán: Giảm 10% cho đơn đầu tiên — hỗ trợ COD & chuyển khoản VietQR.',
      promoCta: 'Khám phá ngay',
      heroEyebrow: 'BỘ SƯU TẬP MỚI · 2026 [NỘI DUNG TẠM]',
      heroTitle: 'Bước chạy tối giản. Hiệu năng tối đa.',
      heroSubtitle: 'Giày bóng rổ, chạy bộ và sneaker năng động được tuyển chọn cho nam, nữ và trẻ em. Thiết kế sạch, đệm êm và sẵn sàng cho mọi chuyển động. [NỘI DUNG TẠM]',
      heroCtaPrimary: 'Mua ngay',
      heroCtaSecondary: 'Xem bộ sưu tập',
      colEyebrow: 'BỘ SƯU TẬP NỔI BẬT',
      colTitle: 'Chọn phong cách của bạn',
      colViewAll: 'Xem tất cả',
      colCourtTitle: 'Court Series — Bóng rổ',
      colCourtDesc: 'Độ bám cao, khoá cổ chân ổn định cho những pha bứt tốc trên sân. [NỘI DUNG TẠM]',
      colRunTitle: 'Pace Series — Chạy bộ',
      colRunDesc: 'Upper lưới thoáng khí, đế foam nhẹ đàn hồi cho từng cây số. [NỘI DUNG TẠM]',
      colStreetTitle: 'Clean Low — Sneaker',
      colStreetDesc: 'Phom dáng thấp tối giản, dễ phối đồ mỗi ngày từ phố đến phòng gym. [NỘI DUNG TẠM]',
      colExplore: 'Khám phá bộ sưu tập',
      trendEyebrow: 'SẢN PHẨM NỔI BẬT',
      trendTitle: 'Đang được yêu thích',
      tabAll: 'Tất cả',
      tabNew: 'Mới về',
      tabBest: 'Bán chạy',
      tabSale: 'Giảm giá',
      addToBag: 'Thêm vào giỏ hàng',
      addedToast: 'Đã thêm vào giỏ hàng (demo):',
      favAdd: 'Thêm vào yêu thích',
      favRemove: 'Bỏ yêu thích',
      catEyebrow: 'MUA THEO DANH MỤC',
      catTitle: 'Tìm đúng đôi giày bạn cần',
      catMen: 'Nam',
      catWomen: 'Nữ',
      catKids: 'Trẻ em',
      catBasketball: 'Bóng rổ',
      catRunning: 'Chạy bộ',
      catCountSuffix: 'mẫu [TẠM]',
      storyEyebrow: 'CÂU CHUYỆN STRIDE',
      storyTitle: 'Thiết kế ít hơn để chuyển động nhiều hơn.',
      storyDesc: 'STRIDE ra đời với tinh thần tối giản và kỷ luật chi tiết — tập trung vào phom chân người Việt, chất liệu thoáng nhẹ và trải nghiệm chọn size rõ ràng. [NỘI DUNG TẠM]',
      storyCta: 'Tìm hiểu về STRIDE',
      stat1Val: '40+',
      stat1Label: 'Mẫu giày đa dạng [NỘI DUNG TẠM]',
      stat2Val: 'EU 35–46',
      stat2Label: 'Đủ kích cỡ nam, nữ, trẻ em',
      stat3Val: '30 ngày',
      stat3Label: 'Đổi size dễ dàng [NỘI DUNG TẠM]',
      stat4Val: '24/7',
      stat4Label: 'Hỗ trợ chọn size & đơn hàng [TẠM]',
      newsEyebrow: 'TIN TỨC & CẨM NANG',
      newsTitle: 'Mới nhất từ STRIDE',
      newsReadMore: 'Đọc thêm',
      news1Date: '20/12/2026 [NỘI DUNG TẠM]',
      news1Title: 'Cách chọn giày bóng rổ theo vị trí thi đấu và mặt sân',
      news1Excerpt: 'Mẹo chọn độ bám, đệm gót và cổ giày phù hợp khi chơi sân trong nhà hoặc ngoài trời.',
      news2Date: '16/12/2026 [NỘI DUNG TẠM]',
      news2Title: '5 bước đo bàn chân tại nhà để chọn đúng size EU',
      news2Excerpt: 'Tránh bị chật mũi hoặc tuột gót khi đặt giày online chỉ với một tờ giấy và thước kẻ.',
      news3Date: '11/12/2026 [NỘI DUNG TẠM]',
      news3Title: 'Vệ sinh và bảo quản sneaker trắng luôn sắc nét',
      news3Excerpt: 'Hướng dẫn ngắn gọn giúp giữ lớp da và lưới giày sạch bền qua nhiều mùa.',
      nlTitle: 'Nhận thông báo bộ sưu tập mới',
      nlDesc: 'Đăng ký email để nhận tin mở bán sớm và ưu đãi thành viên STRIDE. [NỘI DUNG TẠM]',
      nlLabel: 'Địa chỉ email',
      nlPlaceholder: 'ten-cua-ban@email.com',
      nlSubmit: 'Đăng ký',
      nlErrEmpty: 'Vui lòng nhập địa chỉ email.',
      nlErrInvalid: 'Email chưa đúng định dạng. Vui lòng kiểm tra lại.',
      nlSuccess: 'Cảm ơn bạn đã đăng ký (dữ liệu mockup demo, chưa gửi server).',
      ftShop: 'Mua sắm',
      ftSupport: 'Hỗ trợ khách hàng',
      ftAbout: 'Về STRIDE',
      ftConnect: 'Liên hệ & Thanh toán',
      ftAllProducts: 'Tất cả sản phẩm',
      ftCategories: 'Danh mục',
      ftCollections: 'Bộ sưu tập',
      ftSale: 'Khuyến mãi / Sale',
      ftSizeGuide: 'Hướng dẫn chọn size',
      ftShipping: 'Giao hàng & Đổi trả',
      ftOrders: 'Tra cứu đơn hàng',
      ftContact: 'Liên hệ cửa hàng',
      ftAboutUs: 'Giới thiệu',
      ftNews: 'Tin tức / Blog',
      ftAdmin: 'Quản trị (Admin demo)',
      ftAuth: 'Tài khoản khách hàng',
      ftAddress: 'Địa chỉ: [NỘI DUNG TẠM]',
      ftHotline: 'Hotline: [NỘI DUNG TẠM]',
      ftEmail: 'Email: [NỘI DUNG TẠM]',
      ftPay: 'Thanh toán: COD · VietQR [TẠM]',
      ftCopyright: '© 2026 STRIDE – Sports Shoes Store. Mọi quyền được bảo lưu.',
      ftPrivacy: 'Chính sách bảo mật',
      ftTerms: 'Điều khoản sử dụng',
      badgeNew: 'New',
      badgeBestseller: 'Bestseller',
      badgeSale: 'Sale',
      colorLabel: 'màu',
      emptyFilter: 'Chưa có sản phẩm nào trong nhóm này.'
    },
    en: {
      skip: 'Skip to main content',
      mockupBanner: 'HOMEPAGE MOCKUP — Using generated imagery & placeholder copy [NỘI DUNG TẠM] for layout review (Phase 2).',
      utilityNote: 'Free shipping on orders over 1,500,000 VND [PLACEHOLDER]',
      trackOrder: 'Track Order',
      help: 'Help',
      auth: 'Sign In / Join',
      navNew: 'New & Featured',
      navMen: 'Men',
      navWomen: 'Women',
      navKids: 'Kids',
      navCollections: 'Collections',
      navSale: 'Sale',
      navNews: 'News',
      searchPlaceholder: 'Search shoes...',
      searchLabel: 'Search products',
      searchEmpty: 'No matching shoes found. Try another keyword.',
      openSearch: 'Open search',
      openCart: 'Shopping bag',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close menu',
      promoText: 'Launch offer: 10% off your first order — COD & VietQR bank transfer supported.',
      promoCta: 'Shop now',
      heroEyebrow: 'NEW COLLECTION · 2026 [PLACEHOLDER]',
      heroTitle: 'Minimalist stride. Maximum performance.',
      heroSubtitle: 'Basketball, running, and everyday sneakers curated for men, women, and kids. Clean silhouettes, responsive cushioning, ready to move. [PLACEHOLDER]',
      heroCtaPrimary: 'Shop now',
      heroCtaSecondary: 'View collections',
      colEyebrow: 'FEATURED COLLECTIONS',
      colTitle: 'Pick your pace',
      colViewAll: 'View all',
      colCourtTitle: 'Court Series — Basketball',
      colCourtDesc: 'High-traction grip and locked-down stability for fast cuts on the hardwood. [PLACEHOLDER]',
      colRunTitle: 'Pace Series — Running',
      colRunDesc: 'Breathable engineered mesh with responsive lightweight foam for every mile. [PLACEHOLDER]',
      colStreetTitle: 'Clean Low — Sneaker',
      colStreetDesc: 'Minimal low-top silhouette built to pair effortlessly from street to studio. [PLACEHOLDER]',
      colExplore: 'Explore collection',
      trendEyebrow: 'FEATURED FOOTWEAR',
      trendTitle: 'Trending now',
      tabAll: 'All',
      tabNew: 'New',
      tabBest: 'Bestseller',
      tabSale: 'Sale',
      addToBag: 'Add to bag',
      addedToast: 'Added to bag (demo):',
      favAdd: 'Add to favorites',
      favRemove: 'Remove from favorites',
      catEyebrow: 'SHOP BY CATEGORY',
      catTitle: 'Find your next pair',
      catMen: 'Men',
      catWomen: 'Women',
      catKids: 'Kids',
      catBasketball: 'Basketball',
      catRunning: 'Running',
      catCountSuffix: 'styles [TEMP]',
      storyEyebrow: 'THE STRIDE STORY',
      storyTitle: 'Designed with less so you can move more.',
      storyDesc: 'Built with clean discipline and everyday comfort — tailored around true-to-size fit, breathable materials, and an effortless shopping experience. [PLACEHOLDER]',
      storyCta: 'About STRIDE',
      stat1Val: '40+',
      stat1Label: 'Curated footwear styles [PLACEHOLDER]',
      stat2Val: 'EU 35–46',
      stat2Label: 'Full sizing for men, women & kids',
      stat3Val: '30 days',
      stat3Label: 'Easy size exchanges [PLACEHOLDER]',
      stat4Val: '24/7',
      stat4Label: 'Sizing & order support [TEMP]',
      newsEyebrow: 'NEWS & GUIDES',
      newsTitle: 'Latest from STRIDE',
      newsReadMore: 'Read more',
      news1Date: 'Dec 20, 2026 [PLACEHOLDER]',
      news1Title: 'How to pick basketball shoes by position and court surface',
      news1Excerpt: 'Practical tips on outsole traction, heel cushioning, and ankle support indoors or outdoors.',
      news2Date: 'Dec 16, 2026 [PLACEHOLDER]',
      news2Title: '5-step guide to measuring your feet at home for EU sizing',
      news2Excerpt: 'Avoid tight toes or heel slip when buying shoes online with just paper and a ruler.',
      news3Date: 'Dec 11, 2026 [PLACEHOLDER]',
      news3Title: 'Keeping minimalist white sneakers crisp season after season',
      news3Excerpt: 'Quick care habits to preserve leather panels, mesh uppers, and bright midsoles.',
      nlTitle: 'Get early access to new drops',
      nlDesc: 'Subscribe for collection launches and STRIDE member exclusives. [PLACEHOLDER]',
      nlLabel: 'Email address',
      nlPlaceholder: 'you@example.com',
      nlSubmit: 'Subscribe',
      nlErrEmpty: 'Please enter your email address.',
      nlErrInvalid: 'Please enter a valid email address.',
      nlSuccess: 'Thanks for subscribing (mockup demo only — not sent to a server).',
      ftShop: 'Shop',
      ftSupport: 'Customer Support',
      ftAbout: 'About STRIDE',
      ftConnect: 'Contact & Payment',
      ftAllProducts: 'All Products',
      ftCategories: 'Categories',
      ftCollections: 'Collections',
      ftSale: 'Sale',
      ftSizeGuide: 'Size Guide',
      ftShipping: 'Shipping & Returns',
      ftOrders: 'Order Tracking',
      ftContact: 'Contact Store',
      ftAboutUs: 'About Us',
      ftNews: 'News / Blog',
      ftAdmin: 'Admin Dashboard (demo)',
      ftAuth: 'Customer Account',
      ftAddress: 'Address: [PLACEHOLDER]',
      ftHotline: 'Hotline: [PLACEHOLDER]',
      ftEmail: 'Email: [PLACEHOLDER]',
      ftPay: 'Payment: COD · VietQR [TEMP]',
      ftCopyright: '© 2026 STRIDE – Sports Shoes Store. All rights reserved.',
      ftPrivacy: 'Privacy Policy',
      ftTerms: 'Terms of Use',
      badgeNew: 'New',
      badgeBestseller: 'Bestseller',
      badgeSale: 'Sale',
      colorLabel: 'colors',
      emptyFilter: 'No products in this tab yet.'
    }
  };

  const PRODUCTS = [
    {
      id: 'stride-court-01',
      name: 'STRIDE Court Pulse 01',
      categoryVi: 'Giày bóng rổ · Nam / Nữ',
      categoryEn: 'Basketball · Unisex',
      price: 2890000,
      comparePrice: null,
      badges: ['new', 'bestseller'],
      img: 'images/shoe-basketball.jpg',
      altVi: 'Giày bóng rổ STRIDE Court Pulse 01 phối trắng đen điểm cam',
      altEn: 'STRIDE Court Pulse 01 basketball shoe in white, black and burnt orange',
      colors: [
        { hex: '#FFFFFF', labelVi: 'Trắng / Đen / Cam', labelEn: 'White / Black / Orange' },
        { hex: '#111111', labelVi: 'Đen tuyền', labelEn: 'Triple Black' },
        { hex: '#FF7334', labelVi: 'Cam năng động', labelEn: 'Pulse Orange' }
      ]
    },
    {
      id: 'stride-pace-aero',
      name: 'STRIDE Pace Aero Pro',
      categoryVi: 'Giày chạy bộ · Nam',
      categoryEn: "Running · Men's",
      price: 2290000,
      comparePrice: 2790000,
      badges: ['sale', 'bestseller'],
      img: 'images/shoe-running.jpg',
      altVi: 'Giày chạy bộ STRIDE Pace Aero Pro màu đen lưới đế trắng',
      altEn: 'STRIDE Pace Aero Pro running shoe in matte black mesh and white midsole',
      colors: [
        { hex: '#111111', labelVi: 'Đen / Trắng', labelEn: 'Black / White' },
        { hex: '#707072', labelVi: 'Xám khói', labelEn: 'Smoke Grey' }
      ]
    },
    {
      id: 'stride-clean-low',
      name: 'STRIDE Clean Low Leather',
      categoryVi: 'Sneaker thời trang · Nữ',
      categoryEn: "Lifestyle Sneaker · Women's",
      price: 1890000,
      comparePrice: null,
      badges: ['new'],
      img: 'images/shoe-sneaker.jpg',
      altVi: 'Giày sneaker STRIDE Clean Low Leather trắng kem gót đen',
      altEn: 'STRIDE Clean Low Leather sneaker in off-white with black heel tab',
      colors: [
        { hex: '#F5F5F5', labelVi: 'Trắng kem / Đen', labelEn: 'Off-White / Black' },
        { hex: '#111111', labelVi: 'Đen / Trắng', labelEn: 'Black / White' }
      ]
    },
    {
      id: 'stride-spark-jr',
      name: 'STRIDE Spark Junior',
      categoryVi: 'Giày thể thao · Trẻ em',
      categoryEn: "Athletic Shoe · Kids'",
      price: 1190000,
      comparePrice: 1490000,
      badges: ['sale', 'new'],
      img: 'images/shoe-kids.jpg',
      altVi: 'Giày thể thao trẻ em STRIDE Spark Junior trắng xám điểm cam',
      altEn: 'STRIDE Spark Junior kids sneaker in white, charcoal and orange accent',
      colors: [
        { hex: '#FF7334', labelVi: 'Trắng / Cam', labelEn: 'White / Orange' },
        { hex: '#111111', labelVi: 'Đen / Xám', labelEn: 'Black / Grey' }
      ]
    }
  ];

  let currentLang = localStorage.getItem(STORAGE_LANG) || 'vi';
  let currentTab = 'all';
  let cartCount = Number(localStorage.getItem(STORAGE_CART) || 0);
  let favs = [];
  try {
    favs = JSON.parse(localStorage.getItem(STORAGE_FAVS) || '[]');
  } catch {
    favs = [];
  }

  let toastTimer = null;

  function formatPrice(amount) {
    if (currentLang === 'en') {
      return `${amount.toLocaleString('en-US')} VND`;
    }
    return `${amount.toLocaleString('vi-VN')}₫`;
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
      badge.textContent = String(cartCount);
      badge.setAttribute('aria-label', `${cartCount}`);
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'vi';
    localStorage.setItem(STORAGE_LANG, currentLang);
    document.documentElement.lang = currentLang;

    const dict = I18N[currentLang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    document.querySelectorAll('.lang-toggle__btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === currentLang ? 'true' : 'false');
    });

    renderProducts();
  }

  function badgeText(type) {
    const dict = I18N[currentLang];
    if (type === 'new') return dict.badgeNew;
    if (type === 'bestseller') return dict.badgeBestseller;
    return dict.badgeSale;
  }

  function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    const dict = I18N[currentLang];
    const filtered = currentTab === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.badges.includes(currentTab));

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state"><p>${dict.emptyFilter}</p></div>`;
      return;
    }

    grid.innerHTML = filtered.map((p) => {
      const isFav = favs.includes(p.id);
      const isSale = p.comparePrice !== null;
      const category = currentLang === 'en' ? p.categoryEn : p.categoryVi;
      const alt = currentLang === 'en' ? p.altEn : p.altVi;

      const badgesHtml = p.badges.map((b) =>
        `<span class="badge badge--${b}">${badgeText(b)}</span>`
      ).join('');

      const swatchesHtml = p.colors.map((c, idx) => {
        const cLabel = currentLang === 'en' ? c.labelEn : c.labelVi;
        return `<button type="button" class="swatch" style="--swatch-color: ${c.hex};" aria-label="${p.name} — ${cLabel}" aria-pressed="${idx === 0 ? 'true' : 'false'}"></button>`;
      }).join('');

      return `
        <article class="product-card">
          <div class="product-card__media">
            <img class="product-card__img" src="${p.img}" alt="${alt}" width="600" height="600" loading="lazy">
            <div class="product-card__badges">${badgesHtml}</div>
            <button type="button" class="product-card__fav" data-fav-id="${p.id}" aria-pressed="${isFav ? 'true' : 'false'}" aria-label="${isFav ? dict.favRemove : dict.favAdd}: ${p.name}">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M12 20.5s-7.5-4.6-9.5-9.2C1.2 8.2 3.1 4.5 6.8 4.5c2.1 0 3.7 1.1 5.2 2.9 1.5-1.8 3.1-2.9 5.2-2.9 3.7 0 5.6 3.7 4.3 6.8-2 4.6-9.5 9.2-9.5 9.2Z"/>
              </svg>
            </button>
          </div>
          <div class="product-card__info">
            <div class="swatches" role="group" aria-label="${p.colors.length} ${dict.colorLabel}">
              ${swatchesHtml}
            </div>
            <h3 class="product-card__title">${p.name}</h3>
            <p class="product-card__category">${category}</p>
            <div class="product-card__pricing">
              <span class="product-card__price ${isSale ? 'product-card__price--sale' : ''}">${formatPrice(p.price)}</span>
              ${isSale ? `<span class="product-card__compare">${formatPrice(p.comparePrice)}</span>` : ''}
            </div>
            <button type="button" class="btn btn--secondary btn--sm product-card__action" data-add-id="${p.id}">
              ${dict.addToBag}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderSearchResults(query) {
    const dropdown = document.getElementById('searchDropdown');
    if (!dropdown) return;
    const dict = I18N[currentLang];
    const q = query.trim().toLowerCase();

    if (!q) {
      dropdown.hidden = true;
      dropdown.innerHTML = '';
      return;
    }

    const matches = PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(q) ||
      p.categoryVi.toLowerCase().includes(q) ||
      p.categoryEn.toLowerCase().includes(q)
    );

    if (!matches.length) {
      dropdown.innerHTML = `<p class="search-dropdown__empty">${dict.searchEmpty}</p>`;
    } else {
      dropdown.innerHTML = matches.map((p) => `
        <a href="#trending" class="search-dropdown__item" data-search-pick="${p.id}">
          <img class="search-dropdown__thumb" src="${p.img}" alt="${currentLang === 'en' ? p.altEn : p.altVi}" width="52" height="52">
          <div>
            <div class="search-dropdown__title">${p.name}</div>
            <div class="search-dropdown__meta">${formatPrice(p.price)}</div>
          </div>
        </a>
      `).join('');
    }
    dropdown.hidden = false;
  }

  // Event Delegation: Product Grid
  document.getElementById('productGrid')?.addEventListener('click', (e) => {
    const swatch = e.target.closest('.swatch');
    if (swatch) {
      const group = swatch.closest('.swatches');
      group.querySelectorAll('.swatch').forEach((s) => s.setAttribute('aria-pressed', 'false'));
      swatch.setAttribute('aria-pressed', 'true');
      return;
    }

    const favBtn = e.target.closest('[data-fav-id]');
    if (favBtn) {
      const id = favBtn.getAttribute('data-fav-id');
      if (favs.includes(id)) {
        favs = favs.filter((f) => f !== id);
      } else {
        favs.push(id);
      }
      localStorage.setItem(STORAGE_FAVS, JSON.stringify(favs));
      renderProducts();
      return;
    }

    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      const id = addBtn.getAttribute('data-add-id');
      const prod = PRODUCTS.find((p) => p.id === id);
      cartCount += 1;
      localStorage.setItem(STORAGE_CART, String(cartCount));
      updateCartBadge();
      if (prod) {
        showToast(`${I18N[currentLang].addedToast} ${prod.name}`);
      }
    }
  });

  // Tabs (with keyboard arrow support)
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  tabButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      currentTab = btn.getAttribute('data-tab') || 'all';
      tabButtons.forEach((b) => b.setAttribute('aria-selected', b === btn ? 'true' : 'false'));
      renderProducts();
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = e.key === 'ArrowRight'
          ? (idx + 1) % tabButtons.length
          : (idx - 1 + tabButtons.length) % tabButtons.length;
        tabButtons[nextIdx].focus();
        tabButtons[nextIdx].click();
      }
    });
  });

  // Language Toggles
  document.querySelectorAll('.lang-toggle__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  // Search Input
  const searchInput = document.getElementById('searchInput');
  const searchDropdown = document.getElementById('searchDropdown');
  let searchDebounce = null;

  searchInput?.addEventListener('input', (e) => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      renderSearchResults(e.target.value);
    }, 180);
  });

  searchInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchDropdown) {
      searchDropdown.hidden = true;
      searchInput.blur();
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box') && searchDropdown) {
      searchDropdown.hidden = true;
    }
  });

  // Mobile Menu Drawer
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.hidden = false;
    backdrop.hidden = false;
    menuBtn?.setAttribute('aria-expanded', 'true');
    closeDrawerBtn?.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.hidden = true;
    backdrop.hidden = true;
    menuBtn?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    menuBtn?.focus();
  }

  menuBtn?.addEventListener('click', openDrawer);
  closeDrawerBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);

  drawer?.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeDrawer();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && !drawer.hidden) {
      closeDrawer();
    }
  });

  // Newsletter Validation
  const nlForm = document.getElementById('newsletterForm');
  const nlInput = document.getElementById('newsletterEmail');
  const nlFeedback = document.getElementById('newsletterFeedback');

  nlForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const dict = I18N[currentLang];
    const value = (nlInput?.value || '').trim();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value) {
      nlInput?.setAttribute('aria-invalid', 'true');
      nlFeedback.textContent = dict.nlErrEmpty;
      nlFeedback.className = 'form-feedback form-feedback--error';
      nlInput?.focus();
      return;
    }

    if (!emailRe.test(value)) {
      nlInput?.setAttribute('aria-invalid', 'true');
      nlFeedback.textContent = dict.nlErrInvalid;
      nlFeedback.className = 'form-feedback form-feedback--error';
      nlInput?.focus();
      return;
    }

    nlInput?.setAttribute('aria-invalid', 'false');
    nlFeedback.textContent = dict.nlSuccess;
    nlFeedback.className = 'form-feedback form-feedback--success';
    nlForm.reset();
  });

  // Mock placeholder link notice
  document.querySelectorAll('[data-demo-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-demo-link');
      showToast(currentLang === 'en'
        ? `Mockup homepage only — "${target}" will be built after homepage approval.`
        : `Đang ở bản mockup trang chủ — trang "${target}" sẽ làm sau khi bạn duyệt.`);
    });
  });

  // Mobile search button focuses scrolling/toast hint
  document.getElementById('mobileSearchBtn')?.addEventListener('click', () => {
    const trending = document.getElementById('trending');
    trending?.scrollIntoView({ behavior: 'smooth' });
    showToast(currentLang === 'en'
      ? 'Full mobile search drawer will be included in Phase 3.'
      : 'Thanh tìm kiếm mobile đầy đủ sẽ tích hợp ở Giai đoạn 3.');
  });

  // Init
  updateCartBadge();
  applyLanguage(currentLang);
})();
