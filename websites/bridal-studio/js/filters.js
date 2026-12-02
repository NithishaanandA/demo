/* ==========================================================================
   MIKKUS | Jewellery Catalogue Filters, Sorting & Product Details Hydration
   ========================================================================== */

window.MIKKUS = window.MIKKUS || {};

window.MIKKUS.renderProductCard = function (product, options = {}) {
  const root = window.MIKKUS.getRootPrefix();
  const fmt = window.MIKKUS.formatPrice;
  const inWishlist = window.MIKKUS.Wishlist && window.MIKKUS.Wishlist.has(product.id);
  const inCompare = window.MIKKUS.Compare && window.MIKKUS.Compare.has(product.id);

  return `
    <article class="jewellery-card" data-product-id="${product.id}">
      <div class="jewellery-card__media" data-cursor="View">
        <a href="${root}/pages/product-details.html?id=${product.id}">
          <img
            src="${root}/${product.images[0]}"
            alt="${product.name} — ${product.category}"
            class="jewellery-card__img"
            loading="lazy"
            width="600"
            height="750"
          >
        </a>
        ${product.isNew ? '<span class="jewellery-card__badge">New Arrival</span>' : ''}
        <div class="jewellery-card__actions-overlay">
          <button
            type="button"
            class="icon-pill-btn${inWishlist ? ' is-active' : ''}"
            data-wishlist-btn="${product.id}"
            aria-label="${inWishlist ? 'Remove from wishlist' : 'Save to wishlist'}"
            aria-pressed="${inWishlist}"
          >
            <i data-lucide="heart" style="width:16px;height:16px;"></i>
          </button>
          <button
            type="button"
            class="icon-pill-btn${inCompare ? ' is-active' : ''}"
            data-compare-btn="${product.id}"
            aria-label="Compare ${product.name}"
            aria-pressed="${inCompare}"
          >
            <i data-lucide="scale" style="width:16px;height:16px;"></i>
          </button>
        </div>
        <div class="jewellery-card__quick-bar">
          <button type="button" class="jewellery-card__quick-btn" data-quick-view="${product.id}">Quick View</button>
          <a href="${root}/pages/product-details.html?id=${product.id}" class="jewellery-card__quick-btn">View Details</a>
        </div>
      </div>

      <div class="jewellery-card__body">
        <div class="jewellery-card__meta">
          <span>${product.category}</span>
          <span>${product.occasion}</span>
        </div>
        <h3 class="jewellery-card__title">
          <a href="${root}/pages/product-details.html?id=${product.id}">${product.name}</a>
        </h3>
        <p class="jewellery-card__occasion">Includes ${product.includedItems.length} curated pieces</p>
        <div class="jewellery-card__footer">
          <div class="jewellery-card__price">
            ${fmt(product.rentalPrice)}
            <span>Illustrative sample / ${product.rentalDuration.replace(' (Sample Term)', '')}</span>
          </div>
          ${
            options.showRemoveWishlist
              ? `<button type="button" class="btn-link" data-remove-wishlist="${product.id}" style="font-size:0.7rem;">Remove</button>`
              : `<a href="${root}/pages/product-details.html?id=${product.id}" class="btn-link">Details</a>`
          }
        </div>
      </div>
    </article>
  `;
};

window.MIKKUS.initCatalogue = function () {
  const grid = document.getElementById('catalogueGrid');
  if (!grid) return;

  const searchInput = document.getElementById('catalogueSearch');
  const categorySelect = document.getElementById('filterCategory');
  const occasionSelect = document.getElementById('filterOccasion');
  const priceSelect = document.getElementById('filterPrice');
  const sortSelect = document.getElementById('sortCatalogue');
  const countEl = document.getElementById('catalogueCount');
  const resetBtn = document.getElementById('resetFiltersBtn');
  const emptyEl = document.getElementById('catalogueEmpty');

  // Populate category dropdown
  if (categorySelect && window.MIKKUS_CATEGORIES) {
    window.MIKKUS_CATEGORIES.forEach((cat) => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      categorySelect.appendChild(opt);
    });
  }

  // Read URL query params (e.g. ?category=Temple+Jewellery or ?collection=royal-bridal)
  const params = new URLSearchParams(window.location.search);
  const urlCategory = params.get('category');
  const urlOccasion = params.get('occasion');
  const urlCollection = params.get('collection');

  if (urlCategory && categorySelect) categorySelect.value = urlCategory;
  if (urlOccasion && occasionSelect) occasionSelect.value = urlOccasion;

  function applyFilters() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const cat = categorySelect ? categorySelect.value : 'all';
    const occ = occasionSelect ? occasionSelect.value : 'all';
    const price = priceSelect ? priceSelect.value : 'all';
    const sort = sortSelect ? sortSelect.value : 'featured';

    let items = [...(window.MIKKUS_PRODUCTS || [])];

    if (urlCollection) {
      items = items.filter((p) => p.collection === urlCollection);
    }

    if (query) {
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    if (cat !== 'all') {
      items = items.filter((p) => p.category === cat);
    }

    if (occ !== 'all') {
      items = items.filter((p) => p.occasion === occ);
    }

    if (price === 'under-3000') {
      items = items.filter((p) => p.rentalPrice < 3000);
    } else if (price === '3000-5000') {
      items = items.filter((p) => p.rentalPrice >= 3000 && p.rentalPrice <= 5000);
    } else if (price === 'above-5000') {
      items = items.filter((p) => p.rentalPrice > 5000);
    }

    if (sort === 'price-asc') {
      items.sort((a, b) => a.rentalPrice - b.rentalPrice);
    } else if (sort === 'price-desc') {
      items.sort((a, b) => b.rentalPrice - a.rentalPrice);
    } else if (sort === 'newest') {
      items.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }

    if (countEl) {
      countEl.textContent = `${items.length} ${items.length === 1 ? 'piece' : 'pieces'} displayed`;
    }

    if (!items.length) {
      grid.innerHTML = '';
      if (emptyEl) emptyEl.style.display = 'block';
    } else {
      if (emptyEl) emptyEl.style.display = 'none';
      grid.innerHTML = items.map((p) => window.MIKKUS.renderProductCard(p)).join('');
    }

    if (window.lucide) window.lucide.createIcons();
    window.MIKKUS.Wishlist.syncUI();
    window.MIKKUS.Compare.syncUI();
  }

  [searchInput, categorySelect, occasionSelect, priceSelect, sortSelect].forEach((el) => {
    if (el) el.addEventListener('input', applyFilters);
    if (el) el.addEventListener('change', applyFilters);
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (categorySelect) categorySelect.value = 'all';
      if (occasionSelect) occasionSelect.value = 'all';
      if (priceSelect) priceSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'featured';
      window.history.replaceState({}, '', window.location.pathname);
      applyFilters();
    });
  }

  applyFilters();
};

window.MIKKUS.initProductDetails = function () {
  const container = document.getElementById('productDetailsRoot');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id') || 'mk-001';
  const products = window.MIKKUS_PRODUCTS || [];
  const product = products.find((p) => p.id === productId) || products[0];
  if (!product) return;

  document.title = `${product.name} | MIKKUS Jewellery Rental`;

  const root = window.MIKKUS.getRootPrefix();
  const fmt = window.MIKKUS.formatPrice;

  const breadcrumbName = document.getElementById('pdBreadcrumbName');
  if (breadcrumbName) breadcrumbName.textContent = product.name;

  const mainImg = document.getElementById('pdMainImage');
  const thumbsWrap = document.getElementById('pdThumbs');
  if (mainImg && thumbsWrap) {
    mainImg.src = `${root}/${product.images[0]}`;
    mainImg.alt = `${product.name} — primary view`;
    thumbsWrap.innerHTML = product.images
      .map(
        (img, idx) => `
      <button type="button" class="pd-thumb${idx === 0 ? ' is-active' : ''}" data-thumb-src="${root}/${img}" aria-label="View angle ${idx + 1}">
        <img src="${root}/${img}" alt="${product.name} angle ${idx + 1}" loading="lazy">
      </button>
    `
      )
      .join('');

    thumbsWrap.querySelectorAll('.pd-thumb').forEach((btn) => {
      btn.addEventListener('click', () => {
        thumbsWrap.querySelectorAll('.pd-thumb').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        mainImg.src = btn.getAttribute('data-thumb-src');
      });
    });
  }

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText('pdCategory', product.category);
  setText('pdName', product.name);
  setText('pdDescription', product.description);
  setText('pdPrice', fmt(product.rentalPrice));
  setText('pdDeposit', fmt(product.securityDeposit));
  setText('pdDuration', product.rentalDuration);
  setText('pdOccasion', product.occasion);
  setText('pdAvailability', product.availabilityStatus);
  setText('pdCare', product.careNotes);

  const itemsList = document.getElementById('pdIncludedItems');
  if (itemsList) {
    itemsList.innerHTML = product.includedItems.map((item) => `<li>${item}</li>`).join('');
  }

  const wishlistBtn = document.getElementById('pdWishlistBtn');
  if (wishlistBtn) {
    wishlistBtn.setAttribute('data-wishlist-btn', product.id);
    wishlistBtn.onclick = () => window.MIKKUS.Wishlist.toggle(product.id);
  }

  const compareBtn = document.getElementById('pdCompareBtn');
  if (compareBtn) {
    compareBtn.setAttribute('data-compare-btn', product.id);
    compareBtn.onclick = () => window.MIKKUS.Compare.toggle(product.id);
  }

  const dateInput = document.getElementById('pdEventDate');
  const waBtn = document.getElementById('pdWhatsAppBtn');
  function updateWhatsAppHref() {
    if (!waBtn) return;
    const dateVal = dateInput && dateInput.value ? dateInput.value : 'Not selected yet';
    const msg = `Hello MIKKUS, I would like to enquire about renting "${product.name}" (${product.category}, illustrative rate ${fmt(product.rentalPrice)}). Preferred event date: ${dateVal}. Please confirm availability and booking terms.`;
    waBtn.href = window.MIKKUS.buildWhatsAppUrl(msg);
  }
  if (dateInput) dateInput.addEventListener('change', updateWhatsAppHref);
  updateWhatsAppHref();

  const relatedGrid = document.getElementById('pdRelatedGrid');
  if (relatedGrid) {
    const related = products.filter((p) => p.id !== product.id).slice(0, 3);
    relatedGrid.innerHTML = related.map((p) => window.MIKKUS.renderProductCard(p)).join('');
  }

  if (window.lucide) window.lucide.createIcons();
  window.MIKKUS.Wishlist.syncUI();
  window.MIKKUS.Compare.syncUI();
};
