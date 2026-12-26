/* ==========================================================================
   STRIDE — Shared PLP Filter & Sort Engine (shop.html & collections.html)
   ========================================================================== */
(function () {
  'use strict';

  const S = window.STRIDE;
  const D = window.STRIDE_DATA;
  const IS_COLLECTIONS = document.body.getAttribute('data-page') === 'collections';

  const DICT = {
    vi: {
      home: 'Trang chủ',
      shopTitle: 'Tất cả sản phẩm',
      shopLead: 'Lọc theo danh mục, giới tính, kích cỡ, màu sắc và mức giá để tìm đôi giày phù hợp nhất. [NỘI DUNG TẠM]',
      colTitle: 'Bộ sưu tập STRIDE',
      allSeries: 'Tất cả bộ sưu tập',
      results: 'sản phẩm',
      hideFilters: 'Ẩn bộ lọc',
      showFilters: 'Hiện bộ lọc',
      sortLabel: 'Sắp xếp',
      sortNew: 'Mới nhất',
      sortBest: 'Bán chạy',
      sortLow: 'Giá thấp → cao',
      sortHigh: 'Giá cao → thấp',
      grpCategory: 'Danh mục',
      grpGender: 'Giới tính',
      grpPrice: 'Khoảng giá',
      grpSize: 'Kích cỡ (EU)',
      grpColor: 'Màu sắc',
      grpBadge: 'Nhãn sản phẩm',
      priceAll: 'Tất cả mức giá',
      priceUnder15: 'Dưới 1.500.000₫',
      price15to25: '1.500.000₫ – 2.500.000₫',
      priceOver25: 'Trên 2.500.000₫',
      clearAll: 'Xoá tất cả',
      applyBtn: 'Xem kết quả',
      filtersTitle: 'Bộ lọc sản phẩm',
      emptyTitle: 'Không tìm thấy sản phẩm phù hợp.',
      emptySub: 'Hãy thử bỏ bớt một vài bộ lọc hoặc đổi từ khoá tìm kiếm.',
      searchChip: 'Từ khoá'
    },
    en: {
      home: 'Home',
      shopTitle: 'All Products',
      shopLead: 'Filter by category, gender, EU size, color, and price range to find your ideal pair. [PLACEHOLDER]',
      colTitle: 'STRIDE Collections',
      allSeries: 'All Collections',
      results: 'items',
      hideFilters: 'Hide Filters',
      showFilters: 'Show Filters',
      sortLabel: 'Sort by',
      sortNew: 'Newest',
      sortBest: 'Bestsellers',
      sortLow: 'Price: Low to High',
      sortHigh: 'Price: High to Low',
      grpCategory: 'Category',
      grpGender: 'Gender',
      grpPrice: 'Price Range',
      grpSize: 'Size (EU)',
      grpColor: 'Color',
      grpBadge: 'Badge',
      priceAll: 'All prices',
      priceUnder15: 'Under 1,500,000 VND',
      price15to25: '1,500,000 – 2,500,000 VND',
      priceOver25: 'Over 2,500,000 VND',
      clearAll: 'Clear all',
      applyBtn: 'View results',
      filtersTitle: 'Filters',
      emptyTitle: 'No matching products found.',
      emptySub: 'Try clearing some filters or adjusting your search query.',
      searchChip: 'Search'
    }
  };

  function tr(k) {
    return S.t(k, DICT);
  }

  const params = new URLSearchParams(window.location.search);
  const state = {
    series: params.get('series') || '',
    q: params.get('q') || '',
    categories: params.get('category') ? [params.get('category')] : [],
    genders: params.get('gender') ? [params.get('gender')] : [],
    badges: params.get('badge') ? [params.get('badge')] : [],
    sizes: params.get('size') ? [Number(params.get('size'))] : [],
    colors: params.get('color') ? [params.get('color')] : [],
    price: params.get('price') || 'all',
    sort: params.get('sort') || 'newest',
    filtersHidden: false
  };

  const layout = document.getElementById('plpLayout');
  const filterPanel = document.getElementById('filterPanel');
  const grid = document.getElementById('plpGrid');
  const countEl = document.getElementById('plpCount');
  const chipsEl = document.getElementById('activeChips');
  const toggleBtn = document.getElementById('toggleFiltersBtn');
  const sortSelect = document.getElementById('sortSelect');
  const mobileApplyBtn = document.getElementById('mobileApplyFilters');

  function getFiltered() {
    let items = [...S.getProducts()];
    if (IS_COLLECTIONS && state.series) {
      items = items.filter((p) => p.collection === state.series);
    }
    if (state.q.trim()) {
      const q = state.q.trim().toLowerCase();
      items = items.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        S.categoryLabel(p.category).toLowerCase().includes(q) ||
        S.genderLabel(p.gender).toLowerCase().includes(q)
      );
    }
    if (state.categories.length) {
      items = items.filter((p) => state.categories.includes(p.category));
    }
    if (state.genders.length) {
      items = items.filter((p) => state.genders.includes(p.gender) || p.gender === 'unisex');
    }
    if (state.badges.length) {
      items = items.filter((p) => state.badges.some((b) => (p.badges || []).includes(b)));
    }
    if (state.sizes.length) {
      items = items.filter((p) => state.sizes.some((sz) => p.sizes.includes(sz) && (!p.stock || p.stock[sz] > 0)));
    }
    if (state.colors.length) {
      items = items.filter((p) => state.colors.some((c) => p.colors.includes(c)));
    }
    if (state.price === 'under15') items = items.filter((p) => p.price < 1500000);
    if (state.price === '15to25') items = items.filter((p) => p.price >= 1500000 && p.price <= 2500000);
    if (state.price === 'over25') items = items.filter((p) => p.price > 2500000);

    if (state.sort === 'price_asc') items.sort((a, b) => a.price - b.price);
    else if (state.sort === 'price_desc') items.sort((a, b) => b.price - a.price);
    else if (state.sort === 'bestseller') items.sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
    else items.sort((a, b) => (b.releasedAt || '').localeCompare(a.releasedAt || ''));

    return items;
  }

  function renderCollectionBanner() {
    if (!IS_COLLECTIONS) return;
    const strip = document.getElementById('seriesStrip');
    const titleEl = document.getElementById('collectionHeading');
    const descEl = document.getElementById('collectionDesc');
    const imgEl = document.getElementById('collectionImg');
    const lang = S.getLang();

    const active = D.COLLECTIONS.find((c) => c.slug === state.series);
    if (titleEl) titleEl.textContent = active ? (lang === 'en' ? active.nameEn : active.nameVi) : tr('colTitle');
    if (descEl) descEl.textContent = active ? (lang === 'en' ? active.descEn : active.descVi) : tr('shopLead');
    if (imgEl) imgEl.src = S.asset(active ? active.img : 'assets/images/hero-stride.jpg');

    if (strip) {
      strip.innerHTML = [
        `<button type="button" class="pill-link ${!state.series ? 'is-active' : ''}" data-series="" aria-current="${!state.series}">${tr('allSeries')}</button>`,
        ...D.COLLECTIONS.map((c) => `
          <button type="button" class="pill-link ${state.series === c.slug ? 'is-active' : ''}"
                  data-series="${c.slug}" aria-current="${state.series === c.slug}">
            ${lang === 'en' ? c.nameEn : c.nameVi}
          </button>
        `)
      ].join('');
    }
  }

  function renderFilters() {
    if (!filterPanel) return;
    const cats = ['basketball', 'running', 'sneaker', 'fashion'];
    const genders = ['men', 'women', 'kids', 'unisex'];
    const badges = ['new', 'bestseller', 'sale'];

    filterPanel.innerHTML = `
      <div class="filter-panel__mobile-head">
        <strong>${tr('filtersTitle')}</strong>
        <button type="button" class="icon-btn" id="closeMobileFilters" aria-label="${S.t('closeMenu')}">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"></path></svg>
        </button>
      </div>

      <details class="filter-group" open>
        <summary>${tr('grpCategory')}</summary>
        <div class="filter-options">
          ${cats.map((c) => `
            <label class="filter-check">
              <input type="checkbox" data-filter="categories" value="${c}" ${state.categories.includes(c) ? 'checked' : ''}>
              <span>${S.categoryLabel(c)}</span>
            </label>
          `).join('')}
        </div>
      </details>

      <details class="filter-group" open>
        <summary>${tr('grpGender')}</summary>
        <div class="filter-options">
          ${genders.map((g) => `
            <label class="filter-check">
              <input type="checkbox" data-filter="genders" value="${g}" ${state.genders.includes(g) ? 'checked' : ''}>
              <span>${S.genderLabel(g)}</span>
            </label>
          `).join('')}
        </div>
      </details>

      <details class="filter-group" open>
        <summary>${tr('grpSize')}</summary>
        <div class="size-filter-grid">
          ${D.SIZES.map((sz) => `
            <button type="button" class="size-btn" data-size="${sz}" aria-pressed="${state.sizes.includes(sz)}">${sz}</button>
          `).join('')}
        </div>
      </details>

      <details class="filter-group" open>
        <summary>${tr('grpColor')}</summary>
        <div class="color-filter-grid">
          ${Object.values(D.COLORS).map((c) => `
            <button type="button" class="color-chip-btn" data-color="${c.key}" aria-pressed="${state.colors.includes(c.key)}">
              <span class="color-dot" style="background-color:${c.hex};"></span>
              <span>${S.getLang() === 'en' ? c.en : c.vi}</span>
            </button>
          `).join('')}
        </div>
      </details>

      <details class="filter-group" open>
        <summary>${tr('grpPrice')}</summary>
        <div class="filter-options">
          ${[
            ['all', tr('priceAll')],
            ['under15', tr('priceUnder15')],
            ['15to25', tr('price15to25')],
            ['over25', tr('priceOver25')]
          ].map(([v, label]) => `
            <label class="filter-check">
              <input type="radio" name="priceRange" data-price="${v}" ${state.price === v ? 'checked' : ''}>
              <span>${label}</span>
            </label>
          `).join('')}
        </div>
      </details>

      <details class="filter-group" open>
        <summary>${tr('grpBadge')}</summary>
        <div class="filter-options">
          ${badges.map((b) => `
            <label class="filter-check">
              <input type="checkbox" data-filter="badges" value="${b}" ${state.badges.includes(b) ? 'checked' : ''}>
              <span>${b === 'new' ? S.t('badgeNew') : b === 'bestseller' ? S.t('badgeBestseller') : S.t('badgeSale')}</span>
            </label>
          `).join('')}
        </div>
      </details>

      <div class="filter-panel__mobile-foot">
        <button type="button" class="btn btn--secondary" data-clear-all>${tr('clearAll')}</button>
        <button type="button" class="btn btn--primary" id="mobileApplyFilters">${tr('applyBtn')}</button>
      </div>
    `;

    filterPanel.querySelector('#closeMobileFilters')?.addEventListener('click', closeMobileFilters);
    filterPanel.querySelector('#mobileApplyFilters')?.addEventListener('click', closeMobileFilters);
  }

  function renderChips(items) {
    if (!chipsEl) return;
    const chips = [];
    if (state.q.trim()) chips.push({ type: 'q', val: state.q, label: `${tr('searchChip')}: "${state.q}"` });
    state.categories.forEach((c) => chips.push({ type: 'categories', val: c, label: S.categoryLabel(c) }));
    state.genders.forEach((g) => chips.push({ type: 'genders', val: g, label: S.genderLabel(g) }));
    state.badges.forEach((b) => chips.push({ type: 'badges', val: b, label: b.toUpperCase() }));
    state.sizes.forEach((sz) => chips.push({ type: 'sizes', val: String(sz), label: `EU ${sz}` }));
    state.colors.forEach((c) => chips.push({ type: 'colors', val: c, label: S.colorName(c) }));
    if (state.price !== 'all') {
      const map = { under15: tr('priceUnder15'), '15to25': tr('price15to25'), over25: tr('priceOver25') };
      chips.push({ type: 'price', val: state.price, label: map[state.price] });
    }

    if (!chips.length) {
      chipsEl.innerHTML = '';
      return;
    }

    chipsEl.innerHTML = [
      ...chips.map((c) => `<button type="button" class="filter-chip" data-remove-type="${c.type}" data-remove-val="${c.val}">${c.label} <span aria-hidden="true">×</span></button>`),
      `<button type="button" class="btn btn--ghost btn--sm" data-clear-all>${tr('clearAll')}</button>`
    ].join('');

    const applyMobile = document.getElementById('mobileApplyFilters');
    if (applyMobile) applyMobile.textContent = `${tr('applyBtn')} (${items.length})`;
  }

  function updateToggleLabel() {
    if (!toggleBtn) return;
    const isDesktop = window.innerWidth >= 1024;
    if (isDesktop) {
      toggleBtn.textContent = state.filtersHidden ? tr('showFilters') : tr('hideFilters');
    } else {
      toggleBtn.textContent = tr('filtersTitle');
    }
  }

  function renderAll() {
    S.applyLocalDict(DICT);
    if (sortSelect) sortSelect.value = state.sort;
    renderCollectionBanner();
    const items = getFiltered();
    if (countEl) countEl.textContent = `${items.length} ${tr('results')}`;
    renderChips(items);
    updateToggleLabel();

    if (grid) {
      if (!items.length) {
        grid.innerHTML = `
          <div class="empty-state">
            <h2 class="section__title">${tr('emptyTitle')}</h2>
            <p>${tr('emptySub')}</p>
            <button type="button" class="btn btn--primary" data-clear-all>${tr('clearAll')}</button>
          </div>
        `;
      } else {
        grid.innerHTML = items.map((p) => S.renderProductCard(p)).join('');
      }
    }
  }

  function clearFilters() {
    state.q = '';
    state.categories = [];
    state.genders = [];
    state.badges = [];
    state.sizes = [];
    state.colors = [];
    state.price = 'all';
    renderFilters();
    renderAll();
  }

  function closeMobileFilters() {
    filterPanel?.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  // Events
  filterPanel?.addEventListener('change', (e) => {
    const cb = e.target.closest('input[data-filter]');
    if (cb) {
      const key = cb.getAttribute('data-filter');
      const val = cb.value;
      state[key] = cb.checked
        ? [...new Set([...state[key], val])]
        : state[key].filter((x) => x !== val);
      renderAll();
      return;
    }
    const radio = e.target.closest('input[data-price]');
    if (radio) {
      state.price = radio.getAttribute('data-price');
      renderAll();
    }
  });

  filterPanel?.addEventListener('click', (e) => {
    const szBtn = e.target.closest('[data-size]');
    if (szBtn) {
      const sz = Number(szBtn.getAttribute('data-size'));
      state.sizes = state.sizes.includes(sz) ? state.sizes.filter((x) => x !== sz) : [...state.sizes, sz];
      szBtn.setAttribute('aria-pressed', String(state.sizes.includes(sz)));
      renderAll();
      return;
    }
    const colBtn = e.target.closest('[data-color]');
    if (colBtn) {
      const c = colBtn.getAttribute('data-color');
      state.colors = state.colors.includes(c) ? state.colors.filter((x) => x !== c) : [...state.colors, c];
      colBtn.setAttribute('aria-pressed', String(state.colors.includes(c)));
      renderAll();
      return;
    }
    if (e.target.closest('[data-clear-all]')) clearFilters();
  });

  document.addEventListener('click', (e) => {
    const remove = e.target.closest('[data-remove-type]');
    if (remove) {
      const type = remove.getAttribute('data-remove-type');
      const val = remove.getAttribute('data-remove-val');
      if (type === 'q') state.q = '';
      else if (type === 'price') state.price = 'all';
      else if (type === 'sizes') state.sizes = state.sizes.filter((x) => x !== Number(val));
      else state[type] = state[type].filter((x) => x !== val);
      renderFilters();
      renderAll();
      return;
    }
    if (e.target.closest('[data-clear-all]') && !e.target.closest('#filterPanel')) {
      clearFilters();
      return;
    }
    const seriesBtn = e.target.closest('[data-series]');
    if (seriesBtn) {
      state.series = seriesBtn.getAttribute('data-series');
      renderAll();
    }
  });

  toggleBtn?.addEventListener('click', () => {
    if (window.innerWidth >= 1024) {
      state.filtersHidden = !state.filtersHidden;
      layout?.classList.toggle('is-filters-hidden', state.filtersHidden);
      updateToggleLabel();
    } else {
      filterPanel?.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
  });

  sortSelect?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderAll();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && filterPanel?.classList.contains('is-open')) {
      closeMobileFilters();
    }
  });

  window.addEventListener('resize', updateToggleLabel);
  document.addEventListener('stride:langchange', () => { renderFilters(); renderAll(); });

  S.bindProductGridEvents(grid);
  renderFilters();
  renderAll();
})();
