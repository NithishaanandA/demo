/* ==========================================================================
   MIKKUS | Main Application Bootstrap & Shared Interactions
   ========================================================================== */

window.MIKKUS = window.MIKKUS || {};

window.MIKKUS.showToast = function (message) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2600);
};

window.MIKKUS.initLoader = function () {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;

  const hide = () => loader.classList.add('is-hidden');
  if (document.readyState === 'complete') {
    setTimeout(hide, 280);
  } else {
    window.addEventListener('load', () => setTimeout(hide, 320), { once: true });
    // Safety fallback so loader never blocks content
    setTimeout(hide, 1800);
  }
};

window.MIKKUS.initQuickView = function () {
  const modal = document.getElementById('quickViewModal');
  if (!modal) return;
  const closeBtn = document.getElementById('quickViewClose');
  const body = document.getElementById('quickViewBody');

  function close() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-quick-view]');
    if (!trigger) return;
    const id = trigger.getAttribute('data-quick-view');
    const product = (window.MIKKUS_PRODUCTS || []).find((p) => p.id === id);
    if (!product || !body) return;

    const root = window.MIKKUS.getRootPrefix();
    const fmt = window.MIKKUS.formatPrice;
    const waMsg = `Hello MIKKUS, I would like to enquire about "${product.name}" (${fmt(product.rentalPrice)} sample rate).`;

    body.innerHTML = `
      <div class="grid grid-2" style="gap:0;">
        <div class="img-frame aspect-portrait">
          <img src="${root}/${product.images[0]}" alt="${product.name}">
        </div>
        <div style="padding:clamp(1.5rem,3vw,2.5rem);display:flex;flex-direction:column;gap:0.9rem;">
          <span class="eyebrow">${product.category}</span>
          <h3 style="font-size:2rem;">${product.name}</h3>
          <p class="muted-text">${product.description}</p>
          <div style="padding-block:0.85rem;border-top:1px solid var(--border-subtle);border-bottom:1px solid var(--border-subtle);display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;font-size:var(--text-sm);">
            <div><span class="muted-text">Rental (Sample):</span><br><strong>${fmt(product.rentalPrice)}</strong></div>
            <div><span class="muted-text">Security Deposit:</span><br><strong>${fmt(product.securityDeposit)}</strong></div>
            <div><span class="muted-text">Duration:</span><br><strong>${product.rentalDuration}</strong></div>
            <div><span class="muted-text">Occasion:</span><br><strong>${product.occasion}</strong></div>
          </div>
          <div>
            <p class="form-label" style="margin-bottom:0.4rem;">Included Pieces</p>
            <p class="muted-text">${product.includedItems.join(' • ')}</p>
          </div>
          <div style="margin-top:auto;display:flex;flex-wrap:wrap;gap:0.75rem;padding-top:1rem;">
            <a href="${root}/pages/product-details.html?id=${product.id}" class="btn btn--primary btn--sm">Full Details</a>
            <a href="${window.MIKKUS.buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">WhatsApp Enquiry</a>
          </div>
        </div>
      </div>
    `;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
};

window.MIKKUS.initAccordions = function () {
  const triggers = document.querySelectorAll('.accordion-trigger');
  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panel = btn.nextElementSibling;
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) {
        panel.style.maxHeight = expanded ? '0px' : `${panel.scrollHeight}px`;
      }
    });
  });
};

window.MIKKUS.initDelegatedCardActions = function () {
  document.addEventListener('click', (e) => {
    const wishBtn = e.target.closest('[data-wishlist-btn]');
    if (wishBtn && wishBtn.id !== 'pdWishlistBtn') {
      const id = wishBtn.getAttribute('data-wishlist-btn');
      window.MIKKUS.Wishlist.toggle(id);
      wishBtn.classList.add('is-popping');
      setTimeout(() => wishBtn.classList.remove('is-popping'), 400);
    }

    const removeWish = e.target.closest('[data-remove-wishlist]');
    if (removeWish) {
      const id = removeWish.getAttribute('data-remove-wishlist');
      window.MIKKUS.Wishlist.remove(id);
      window.MIKKUS.Wishlist.renderPage();
    }

    const cmpBtn = e.target.closest('[data-compare-btn]');
    if (cmpBtn && cmpBtn.id !== 'pdCompareBtn') {
      const id = cmpBtn.getAttribute('data-compare-btn');
      window.MIKKUS.Compare.toggle(id);
    }
  });
};

window.MIKKUS.initHomeSections = function () {
  const featuredGrid = document.getElementById('homeFeaturedJewellery');
  if (featuredGrid && window.MIKKUS_PRODUCTS) {
    const featured = window.MIKKUS_PRODUCTS.filter((p) => p.featured).slice(0, 4);
    featuredGrid.innerHTML = featured.map((p) => window.MIKKUS.renderProductCard(p)).join('');
  }

  // Testimonial Slider
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  if (slides.length) {
    let idx = 0;
    const showSlide = (i) => {
      idx = (i + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle('is-active', n === idx));
    };
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(idx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(idx + 1));
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.MIKKUS.initLoader();
  window.MIKKUS.initNavigation();
  window.MIKKUS.initHomeSections();
  window.MIKKUS.initCatalogue();
  window.MIKKUS.initProductDetails();
  window.MIKKUS.initGallery();
  window.MIKKUS.Wishlist.renderPage();
  window.MIKKUS.Compare.renderPage();
  window.MIKKUS.Wishlist.syncUI();
  window.MIKKUS.Compare.syncUI();
  window.MIKKUS.initQuickView();
  window.MIKKUS.initAccordions();
  window.MIKKUS.initEnquiryForms();
  window.MIKKUS.renderConfirmationPage();
  window.MIKKUS.initDelegatedCardActions();

  if (window.lucide) {
    window.lucide.createIcons();
  }

  if (window.MIKKUS.initAllAnimations) {
    window.MIKKUS.initAllAnimations();
  }
});
