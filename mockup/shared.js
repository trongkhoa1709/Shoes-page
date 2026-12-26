/* ==========================================================================
   STRIDE — Shared Shell, State & i18n Engine (Phase 2 Mockup)
   One shared Header & Footer injected on every page.
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE = {
    lang: 'stride_lang',
    cart: 'stride_cart_items',
    favs: 'stride_favs',
    orders: 'stride_orders',
    user: 'stride_user',
    adminProducts: 'stride_admin_products'
  };

  const BASE = document.body.getAttribute('data-base') || '';
  const PAGE = document.body.getAttribute('data-page') || '';

  const COMMON_I18N = {
    vi: {
      skip: 'Chuyển tới nội dung chính',
      mockupBanner: 'BẢN MOCKUP GIAI ĐOẠN 2 — Dùng dữ liệu & nội dung giữ chỗ [NỘI DUNG TẠM] để duyệt giao diện.',
      utilityNote: 'Miễn phí giao hàng cho đơn từ 1.500.000₫ [NỘI DUNG TẠM]',
      trackOrder: 'Theo dõi đơn hàng',
      help: 'Hỗ trợ',
      auth: 'Đăng nhập / Đăng ký',
      account: 'Tài khoản',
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
      catBasketball: 'Giày bóng rổ',
      catRunning: 'Giày chạy bộ',
      catSneaker: 'Sneaker',
      catFashion: 'Giày thời trang',
      genderMen: 'Nam',
      genderWomen: 'Nữ',
      genderKids: 'Trẻ em',
      genderUnisex: 'Nam / Nữ',
      addToBag: 'Thêm vào giỏ hàng',
      addedToast: 'Đã thêm vào giỏ hàng:',
      favAdd: 'Thêm vào yêu thích',
      favRemove: 'Bỏ yêu thích',
      outOfStock: 'Hết hàng',
      colorLabel: 'màu',
      statusPending: 'Chờ xác nhận',
      statusPreparing: 'Đang chuẩn bị',
      statusShipping: 'Đang giao',
      statusDelivered: 'Đã giao',
      statusCancelled: 'Đã huỷ'
    },
    en: {
      skip: 'Skip to main content',
      mockupBanner: 'PHASE 2 MOCKUP — Using placeholder imagery & copy [NỘI DUNG TẠM] for UI review.',
      utilityNote: 'Free shipping on orders over 1,500,000 VND [PLACEHOLDER]',
      trackOrder: 'Track Order',
      help: 'Help',
      auth: 'Sign In / Join',
      account: 'Account',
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
      catBasketball: 'Basketball',
      catRunning: 'Running',
      catSneaker: 'Sneaker',
      catFashion: 'Fashion',
      genderMen: 'Men',
      genderWomen: 'Women',
      genderKids: 'Kids',
      genderUnisex: 'Unisex',
      addToBag: 'Add to bag',
      addedToast: 'Added to bag:',
      favAdd: 'Add to favorites',
      favRemove: 'Remove from favorites',
      outOfStock: 'Out of stock',
      colorLabel: 'colors',
      statusPending: 'Pending',
      statusPreparing: 'Preparing',
      statusShipping: 'Shipping',
      statusDelivered: 'Delivered',
      statusCancelled: 'Cancelled'
    }
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function asset(path) {
    return `${BASE}${path}`;
  }

  function getLang() {
    return localStorage.getItem(STORAGE.lang) === 'en' ? 'en' : 'vi';
  }

  function t(key, extraDict) {
    const lang = getLang();
    if (extraDict && extraDict[lang] && extraDict[lang][key] !== undefined) {
      return extraDict[lang][key];
    }
    return COMMON_I18N[lang][key] !== undefined ? COMMON_I18N[lang][key] : key;
  }

  function formatPrice(amount) {
    const num = Number(amount || 0);
    return getLang() === 'en'
      ? `${num.toLocaleString('en-US')} VND`
      : `${num.toLocaleString('vi-VN')}₫`;
  }

  function getProducts() {
    const saved = readJSON(STORAGE.adminProducts, null);
    if (Array.isArray(saved) && saved.length) return saved;
    return global.STRIDE_DATA ? global.STRIDE_DATA.PRODUCTS : [];
  }

  function saveProducts(list) {
    writeJSON(STORAGE.adminProducts, list);
  }

  function getCart() {
    const items = readJSON(STORAGE.cart, []);
    return Array.isArray(items) ? items : [];
  }

  function saveCart(items) {
    writeJSON(STORAGE.cart, items);
    updateCartBadge();
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + Number(item.qty || 0), 0);
  }

  function addToCart(productId, size, color, qty) {
    const products = getProducts();
    const prod = products.find((p) => p.id === productId);
    if (!prod) return null;
    const chosenSize = Number(size || (prod.sizes && prod.sizes[0]) || 40);
    const chosenColor = color || (prod.colors && prod.colors[0]) || 'black';
    const addQty = Math.max(1, Number(qty || 1));

    const cart = getCart();
    const existing = cart.find((i) => i.id === productId && Number(i.size) === chosenSize && i.color === chosenColor);
    if (existing) {
      existing.qty += addQty;
    } else {
      cart.push({
        id: prod.id,
        slug: prod.slug,
        name: prod.name,
        img: prod.img,
        price: prod.price,
        size: chosenSize,
        color: chosenColor,
        qty: addQty
      });
    }
    saveCart(cart);
    showToast(`${t('addedToast')} ${prod.name} (EU ${chosenSize})`);
    return prod;
  }

  function getFavs() {
    const list = readJSON(STORAGE.favs, []);
    return Array.isArray(list) ? list : [];
  }

  function toggleFav(id) {
    let favs = getFavs();
    favs = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id];
    writeJSON(STORAGE.favs, favs);
    return favs.includes(id);
  }

  function getOrders() {
    const saved = readJSON(STORAGE.orders, null);
    if (Array.isArray(saved) && saved.length) return saved;
    return global.STRIDE_DATA ? [...global.STRIDE_DATA.INITIAL_ORDERS] : [];
  }

  function saveOrders(list) {
    writeJSON(STORAGE.orders, list);
  }

  function getUser() {
    return readJSON(STORAGE.user, null);
  }

  function setUser(user) {
    if (user) writeJSON(STORAGE.user, user);
    else localStorage.removeItem(STORAGE.user);
  }

  function categoryLabel(cat) {
    const map = { basketball: 'catBasketball', running: 'catRunning', sneaker: 'catSneaker', fashion: 'catFashion' };
    return t(map[cat] || 'catSneaker');
  }

  function genderLabel(g) {
    const map = { men: 'genderMen', women: 'genderWomen', kids: 'genderKids', unisex: 'genderUnisex' };
    return t(map[g] || 'genderUnisex');
  }

  function statusLabel(status) {
    const map = {
      pending: 'statusPending',
      preparing: 'statusPreparing',
      shipping: 'statusShipping',
      delivered: 'statusDelivered',
      cancelled: 'statusCancelled'
    };
    return t(map[status] || 'statusPending');
  }

  function colorName(key) {
    const c = global.STRIDE_DATA?.COLORS?.[key];
    if (!c) return key;
    return getLang() === 'en' ? c.en : c.vi;
  }

  function colorHex(key) {
    return global.STRIDE_DATA?.COLORS?.[key]?.hex || '#111111';
  }

  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
      const count = getCartCount();
      badge.textContent = String(count);
      badge.setAttribute('aria-label', String(count));
    }
  }

  function renderHeaderFooter() {
    const headerSlot = document.getElementById('siteHeaderSlot');
    const footerSlot = document.getElementById('siteFooterSlot');
    const user = getUser();
    const authText = user ? `${t('account')}: ${user.name}` : t('auth');

    const navCurrent = (id) => (PAGE === id ? ' aria-current="page"' : '');

    if (headerSlot) {
      headerSlot.innerHTML = `
        <a href="#main-content" class="skip-link" data-common-i18n="skip">${t('skip')}</a>
        <div class="mockup-banner" role="note">
          <strong>MOCKUP</strong> · <span data-common-i18n="mockupBanner">${t('mockupBanner')}</span>
        </div>
        <header class="site-header">
          <div class="utility-bar">
            <div class="container utility-bar__inner">
              <span class="utility-bar__note" data-common-i18n="utilityNote">${t('utilityNote')}</span>
              <div class="utility-bar__links">
                <a href="${asset('orders.html')}" class="utility-bar__link" data-common-i18n="trackOrder">${t('trackOrder')}</a>
                <span class="utility-bar__sep" aria-hidden="true">|</span>
                <a href="${asset('contact.html')}" class="utility-bar__link" data-common-i18n="help">${t('help')}</a>
                <span class="utility-bar__sep" aria-hidden="true">|</span>
                <a href="${asset('auth.html')}" class="utility-bar__link" id="utilityAuthLink">${authText}</a>
                <div class="lang-toggle" role="group" aria-label="Ngôn ngữ / Language">
                  <button type="button" class="lang-toggle__btn" data-lang="vi" aria-pressed="${getLang() === 'vi'}">VI</button>
                  <button type="button" class="lang-toggle__btn" data-lang="en" aria-pressed="${getLang() === 'en'}">EN</button>
                </div>
              </div>
            </div>
          </div>

          <div class="navbar">
            <div class="container navbar__inner">
              <a href="${asset('index.html')}" class="brand-logo" aria-label="STRIDE Trang chủ">
                STRIDE<span class="brand-logo__dot" aria-hidden="true"></span>
              </a>

              <nav class="primary-nav" aria-label="Điều hướng chính">
                <a href="${asset('shop.html')}" class="primary-nav__link"${navCurrent('shop')} data-common-i18n="navNew">${t('navNew')}</a>
                <a href="${asset('shop.html?gender=men')}" class="primary-nav__link" data-common-i18n="navMen">${t('navMen')}</a>
                <a href="${asset('shop.html?gender=women')}" class="primary-nav__link" data-common-i18n="navWomen">${t('navWomen')}</a>
                <a href="${asset('shop.html?gender=kids')}" class="primary-nav__link" data-common-i18n="navKids">${t('navKids')}</a>
                <a href="${asset('collections.html')}" class="primary-nav__link"${navCurrent('collections')} data-common-i18n="navCollections">${t('navCollections')}</a>
                <a href="${asset('shop.html?badge=sale')}" class="primary-nav__link primary-nav__link--sale" data-common-i18n="navSale">${t('navSale')}</a>
                <a href="${asset('news.html')}" class="primary-nav__link"${navCurrent('news')} data-common-i18n="navNews">${t('navNews')}</a>
              </nav>

              <div class="navbar__actions">
                <form class="search-box" role="search" id="globalSearchForm">
                  <label for="searchInput" class="sr-only" data-common-i18n="searchLabel">${t('searchLabel')}</label>
                  <svg class="search-box__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <circle cx="11" cy="11" r="7"></circle>
                    <path d="m20 20-3.5-3.5"></path>
                  </svg>
                  <input id="searchInput" type="search" class="search-box__input" autocomplete="off"
                         placeholder="${t('searchPlaceholder')}">
                  <div id="searchDropdown" class="search-dropdown" hidden role="region" aria-label="Gợi ý tìm kiếm"></div>
                </form>

                <a href="${asset('shop.html')}" class="icon-btn icon-btn--tablet-hide" aria-label="${t('openSearch')}">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
                    <circle cx="11" cy="11" r="7"></circle>
                    <path d="m20 20-3.5-3.5"></path>
                  </svg>
                </a>

                <a href="${asset('cart.html')}" class="icon-btn" aria-label="${t('openCart')}">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
                    <path d="M6 8h12l1 12H5L6 8Z"></path>
                    <path d="M9 8V6a3 3 0 1 1 6 0v2"></path>
                  </svg>
                  <span id="cartBadge" class="cart-badge">${getCartCount()}</span>
                </a>

                <button type="button" id="mobileMenuBtn" class="icon-btn icon-btn--mobile-only"
                        aria-label="${t('openMenu')}" aria-expanded="false" aria-controls="mobileDrawer">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
                    <path d="M4 7h16M4 12h16M4 17h16"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>

        <div id="drawerBackdrop" class="drawer-backdrop" hidden></div>
        <aside id="mobileDrawer" class="mobile-drawer" hidden aria-label="Menu di động">
          <div class="mobile-drawer__head">
            <span class="brand-logo">STRIDE<span class="brand-logo__dot" aria-hidden="true"></span></span>
            <button type="button" id="closeDrawerBtn" class="icon-btn" aria-label="${t('closeMenu')}">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18"></path>
              </svg>
            </button>
          </div>
          <nav class="mobile-drawer__nav" aria-label="Menu chính di động">
            <a href="${asset('shop.html')}" class="mobile-drawer__link">${t('navNew')}</a>
            <a href="${asset('shop.html?gender=men')}" class="mobile-drawer__link">${t('navMen')}</a>
            <a href="${asset('shop.html?gender=women')}" class="mobile-drawer__link">${t('navWomen')}</a>
            <a href="${asset('shop.html?gender=kids')}" class="mobile-drawer__link">${t('navKids')}</a>
            <a href="${asset('collections.html')}" class="mobile-drawer__link">${t('navCollections')}</a>
            <a href="${asset('shop.html?badge=sale')}" class="mobile-drawer__link primary-nav__link--sale">${t('navSale')}</a>
            <a href="${asset('categories.html')}" class="mobile-drawer__link">${t('ftCategories')}</a>
            <a href="${asset('news.html')}" class="mobile-drawer__link">${t('navNews')}</a>
          </nav>
          <div class="mobile-drawer__utilities">
            <a href="${asset('orders.html')}">${t('trackOrder')}</a>
            <a href="${asset('contact.html')}">${t('help')}</a>
            <a href="${asset('auth.html')}">${authText}</a>
            <div class="lang-toggle" role="group" aria-label="Ngôn ngữ / Language">
              <button type="button" class="lang-toggle__btn" data-lang="vi" aria-pressed="${getLang() === 'vi'}">VI</button>
              <button type="button" class="lang-toggle__btn" data-lang="en" aria-pressed="${getLang() === 'en'}">EN</button>
            </div>
          </div>
        </aside>
      `;
    }

    if (footerSlot) {
      footerSlot.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <h3 class="footer-col__heading">${t('ftShop')}</h3>
                <ul class="footer-col__list">
                  <li><a href="${asset('shop.html')}" class="footer-col__link">${t('ftAllProducts')}</a></li>
                  <li><a href="${asset('categories.html')}" class="footer-col__link">${t('ftCategories')}</a></li>
                  <li><a href="${asset('collections.html')}" class="footer-col__link">${t('ftCollections')}</a></li>
                  <li><a href="${asset('shop.html?badge=sale')}" class="footer-col__link">${t('ftSale')}</a></li>
                </ul>
              </div>
              <div>
                <h3 class="footer-col__heading">${t('ftSupport')}</h3>
                <ul class="footer-col__list">
                  <li><a href="${asset('product.html?slug=stride-court-pulse-01#size-guide')}" class="footer-col__link">${t('ftSizeGuide')}</a></li>
                  <li><a href="${asset('contact.html#faq')}" class="footer-col__link">${t('ftShipping')}</a></li>
                  <li><a href="${asset('orders.html')}" class="footer-col__link">${t('ftOrders')}</a></li>
                  <li><a href="${asset('contact.html')}" class="footer-col__link">${t('ftContact')}</a></li>
                </ul>
              </div>
              <div>
                <h3 class="footer-col__heading">${t('ftAbout')}</h3>
                <ul class="footer-col__list">
                  <li><a href="${asset('about.html')}" class="footer-col__link">${t('ftAboutUs')}</a></li>
                  <li><a href="${asset('news.html')}" class="footer-col__link">${t('ftNews')}</a></li>
                  <li><a href="${asset('auth.html')}" class="footer-col__link">${t('ftAuth')}</a></li>
                  <li><a href="${asset('admin/index.html')}" class="footer-col__link">${t('ftAdmin')}</a></li>
                </ul>
              </div>
              <div>
                <h3 class="footer-col__heading">${t('ftConnect')}</h3>
                <ul class="footer-col__list">
                  <li><span class="footer-col__link">${t('ftAddress')}</span></li>
                  <li><span class="footer-col__link">${t('ftHotline')}</span></li>
                  <li><span class="footer-col__link">${t('ftEmail')}</span></li>
                  <li><span class="footer-col__link">${t('ftPay')}</span></li>
                </ul>
              </div>
            </div>
            <div class="footer-bottom">
              <p>${t('ftCopyright')}</p>
              <div class="footer-bottom__links">
                <a href="${asset('about.html')}" class="footer-col__link">${t('ftPrivacy')}</a>
                <a href="${asset('contact.html')}" class="footer-col__link">${t('ftTerms')}</a>
              </div>
            </div>
          </div>
        </footer>
      `;
    }

    bindShellEvents();
  }

  function bindShellEvents() {
    // Language switchers
    document.querySelectorAll('.lang-toggle__btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang') === 'en' ? 'en' : 'vi';
        localStorage.setItem(STORAGE.lang, nextLang);
        document.documentElement.lang = nextLang;
        renderHeaderFooter();
        document.dispatchEvent(new CustomEvent('stride:langchange', { detail: { lang: nextLang } }));
      });
    });

    // Global Search
    const searchForm = document.getElementById('globalSearchForm');
    const searchInput = document.getElementById('searchInput');
    const searchDropdown = document.getElementById('searchDropdown');
    let timer = null;

    searchForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (searchInput?.value || '').trim();
      if (q) window.location.href = `${asset('shop.html')}?q=${encodeURIComponent(q)}`;
    });

    searchInput?.addEventListener('input', (e) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const q = (e.target.value || '').trim().toLowerCase();
        if (!q || !searchDropdown) {
          if (searchDropdown) { searchDropdown.hidden = true; searchDropdown.innerHTML = ''; }
          return;
        }
        const matches = getProducts().filter((p) =>
          p.name.toLowerCase().includes(q) ||
          categoryLabel(p.category).toLowerCase().includes(q) ||
          genderLabel(p.gender).toLowerCase().includes(q)
        ).slice(0, 5);
        searchDropdown.innerHTML = matches.length
          ? matches.map((p) => `
              <a href="${asset('product.html?slug=' + encodeURIComponent(p.slug))}" class="search-dropdown__item">
                <img class="search-dropdown__thumb" src="${asset(p.img)}" alt="${p.name}" width="52" height="52">
                <div>
                  <div class="search-dropdown__title">${p.name}</div>
                  <div class="search-dropdown__meta">${formatPrice(p.price)}</div>
                </div>
              </a>
            `).join('')
          : `<p class="search-dropdown__empty">${t('searchEmpty')}</p>`;
        searchDropdown.hidden = false;
      }, 160);
    });

    searchInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchDropdown) {
        searchDropdown.hidden = true;
        searchInput.blur();
      }
    });

    // Mobile drawer
    const menuBtn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const closeBtn = document.getElementById('closeDrawerBtn');

    function closeDrawer() {
      if (!drawer || !backdrop) return;
      drawer.hidden = true;
      backdrop.hidden = true;
      menuBtn?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    menuBtn?.addEventListener('click', () => {
      if (!drawer || !backdrop) return;
      drawer.hidden = false;
      backdrop.hidden = false;
      menuBtn.setAttribute('aria-expanded', 'true');
      closeBtn?.focus();
      document.body.style.overflow = 'hidden';
    });
    closeBtn?.addEventListener('click', () => { closeDrawer(); menuBtn?.focus(); });
    backdrop?.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && !drawer.hidden) {
        closeDrawer();
        menuBtn?.focus();
      }
    });
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box')) {
      const dd = document.getElementById('searchDropdown');
      if (dd) dd.hidden = true;
    }
  });

  function renderProductCard(p, options) {
    const opts = options || {};
    const favs = getFavs();
    const isFav = favs.includes(p.id);
    const isSale = p.comparePrice !== null && p.comparePrice > p.price;
    const totalStock = p.stock ? Object.values(p.stock).reduce((a, b) => a + Number(b), 0) : 1;
    const isOOS = totalStock <= 0;
    const badges = (p.badges || []).map((b) => {
      const cls = b === 'new' ? 'badge--new' : b === 'bestseller' ? 'badge--bestseller' : 'badge--sale';
      const label = b === 'new' ? t('badgeNew') : b === 'bestseller' ? t('badgeBestseller') : t('badgeSale');
      return `<span class="badge ${cls}">${label}</span>`;
    }).join('');
    const swatches = (p.colors || []).map((cKey, idx) => `
      <button type="button" class="swatch" style="--swatch-color:${colorHex(cKey)};"
              data-color-key="${cKey}" aria-label="${p.name} — ${colorName(cKey)}" aria-pressed="${idx === 0}"></button>
    `).join('');
    const alt = getLang() === 'en' ? (p.altEn || p.name) : (p.altVi || p.name);
    const link = asset(`product.html?slug=${encodeURIComponent(p.slug)}`);
    const quickSize = (p.sizes && p.sizes.find((s) => !p.stock || p.stock[s] > 0)) || 40;

    return `
      <article class="product-card" data-product-id="${p.id}">
        <div class="product-card__media">
          <a href="${link}" class="product-card__link">
            <img class="product-card__img" src="${asset(p.img)}" alt="${alt}" width="600" height="600" loading="lazy">
          </a>
          <div class="product-card__badges">
            ${isOOS ? `<span class="badge badge--mockup">${t('outOfStock')}</span>` : badges}
          </div>
          <button type="button" class="product-card__fav" data-fav-id="${p.id}"
                  aria-pressed="${isFav}" aria-label="${isFav ? t('favRemove') : t('favAdd')}: ${p.name}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M12 20.5s-7.5-4.6-9.5-9.2C1.2 8.2 3.1 4.5 6.8 4.5c2.1 0 3.7 1.1 5.2 2.9 1.5-1.8 3.1-2.9 5.2-2.9 3.7 0 5.6 3.7 4.3 6.8-2 4.6-9.5 9.2-9.5 9.2Z"/>
            </svg>
          </button>
        </div>
        <div class="product-card__info">
          <div class="swatches" role="group" aria-label="${(p.colors || []).length} ${t('colorLabel')}">
            ${swatches}
          </div>
          <h3 class="product-card__title"><a href="${link}">${p.name}</a></h3>
          <p class="product-card__category">${categoryLabel(p.category)} · ${genderLabel(p.gender)}</p>
          <div class="product-card__pricing">
            <span class="product-card__price ${isSale ? 'product-card__price--sale' : ''}">${formatPrice(p.price)}</span>
            ${isSale ? `<span class="product-card__compare">${formatPrice(p.comparePrice)}</span>` : ''}
          </div>
          ${opts.showQuickAdd !== false ? `
            <button type="button" class="btn btn--secondary btn--sm product-card__action"
                    data-add-id="${p.id}" data-default-size="${quickSize}" ${isOOS ? 'disabled aria-disabled="true"' : ''}>
              ${isOOS ? t('outOfStock') : t('addToBag')}
            </button>
          ` : ''}
        </div>
      </article>
    `;
  }

  function bindProductGridEvents(container, onFavChange) {
    if (!container) return;
    container.addEventListener('click', (e) => {
      const swatch = e.target.closest('.swatch');
      if (swatch) {
        const group = swatch.closest('.swatches');
        group.querySelectorAll('.swatch').forEach((s) => s.setAttribute('aria-pressed', 'false'));
        swatch.setAttribute('aria-pressed', 'true');
        return;
      }
      const favBtn = e.target.closest('[data-fav-id]');
      if (favBtn) {
        const active = toggleFav(favBtn.getAttribute('data-fav-id'));
        favBtn.setAttribute('aria-pressed', String(active));
        const svg = favBtn.querySelector('svg');
        if (svg) svg.setAttribute('fill', active ? 'currentColor' : 'none');
        if (typeof onFavChange === 'function') onFavChange();
        return;
      }
      const addBtn = e.target.closest('[data-add-id]');
      if (addBtn) {
        const card = addBtn.closest('[data-product-id]');
        const activeSwatch = card?.querySelector('.swatch[aria-pressed="true"]');
        const color = activeSwatch?.getAttribute('data-color-key') || 'black';
        const size = addBtn.getAttribute('data-default-size') || 40;
        addToCart(addBtn.getAttribute('data-add-id'), size, color, 1);
      }
    });
  }

  function applyLocalDict(dict) {
    const lang = getLang();
    const d = dict[lang] || dict.vi;
    document.querySelectorAll('[data-page-i18n]').forEach((el) => {
      const k = el.getAttribute('data-page-i18n');
      if (d[k] !== undefined) el.textContent = d[k];
    });
    document.querySelectorAll('[data-page-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-page-placeholder');
      if (d[k] !== undefined) el.setAttribute('placeholder', d[k]);
    });
  }

  document.documentElement.lang = getLang();
  renderHeaderFooter();

  global.STRIDE = {
    getLang,
    t,
    formatPrice,
    asset,
    getProducts,
    saveProducts,
    getCart,
    saveCart,
    getCartCount,
    addToCart,
    getFavs,
    toggleFav,
    getOrders,
    saveOrders,
    getUser,
    setUser,
    categoryLabel,
    genderLabel,
    statusLabel,
    colorName,
    colorHex,
    showToast,
    updateCartBadge,
    renderHeaderFooter,
    renderProductCard,
    bindProductGridEvents,
    applyLocalDict
  };
})(window);
