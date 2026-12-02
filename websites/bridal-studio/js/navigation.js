/* ==========================================================================
   MIKKUS | Shared Navigation, Header & Footer Component Renderer
   Ensures 100% consistent navigation and relative paths across all 15 pages.
   ========================================================================== */

window.MIKKUS = window.MIKKUS || {};

window.MIKKUS.initNavigation = function () {
  const root = window.MIKKUS.getRootPrefix();
  const path = window.location.pathname.toLowerCase();
  const isHome = document.body.classList.contains('is-home');

  const navItems = [
    { label: 'Home', href: `${root}/index.html`, match: ['index.html', '/'] },
    { label: 'Bridal Studio', href: `${root}/pages/bridal-studio.html`, match: ['bridal-studio.html'] },
    { label: 'Jewellery', href: `${root}/pages/jewellery.html`, match: ['jewellery.html', 'product-details.html'] },
    { label: 'Collections', href: `${root}/pages/collections.html`, match: ['collections.html'] },
    { label: 'Rental Process', href: `${root}/pages/rental-process.html`, match: ['rental-process.html'] },
    { label: 'Gallery', href: `${root}/pages/gallery.html`, match: ['gallery.html'] },
    { label: 'About', href: `${root}/pages/about.html`, match: ['about.html'] },
    { label: 'Contact', href: `${root}/pages/contact.html`, match: ['contact.html'] }
  ];

  function isActiveItem(item) {
    if (isHome && item.label === 'Home') return true;
    return item.match.some((m) => m !== '/' && path.endsWith(m));
  }

  const headerSlot = document.getElementById('site-header-slot');
  if (headerSlot) {
    const navLinksHtml = navItems
      .map(
        (item) =>
          `<a href="${item.href}" class="nav-link${isActiveItem(item) ? ' is-active' : ''}">${item.label}</a>`
      )
      .join('');

    const mobileLinksHtml = navItems
      .map(
        (item) =>
          `<a href="${item.href}" class="mobile-drawer__link${isActiveItem(item) ? ' is-active' : ''}">
            <span>${item.label}</span>
            <i data-lucide="arrow-up-right" style="width:18px;height:18px;"></i>
          </a>`
      )
      .join('');

    headerSlot.innerHTML = `
      <div class="announcement-bar">
        <div class="container announcement-bar__inner">
          <span>MIKKUS &bull; Elegance for your forever. &mdash; Bridal Beauty &middot; Jewellery &middot; Celebrations</span>
          <a href="${root}/pages/contact.html" class="announcement-bar__link">Request Consultation</a>
        </div>
      </div>

      <header class="site-header${isHome ? ' site-header--transparent' : ''}" id="siteHeader">
        <div class="container header-inner">
          <a href="${root}/index.html" class="brand-logo" aria-label="MIKKUS Home">
            <svg class="brand-logo__mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M16 3L21 11L29 16L21 21L16 29L11 21L3 16L11 11L16 3Z" stroke="currentColor" stroke-width="1.2"/>
              <circle cx="16" cy="16" r="3" stroke="currentColor" stroke-width="1.2"/>
            </svg>
            <span class="brand-logo__text">MIKKUS</span>
          </a>

          <nav class="desktop-nav" aria-label="Primary Navigation">
            ${navLinksHtml}
          </nav>

          <div class="header-actions">
            <a href="${root}/pages/compare.html" class="header-icon-btn" aria-label="Compare Jewellery">
              <i data-lucide="scale" style="width:19px;height:19px;"></i>
              <span class="header-badge" data-compare-count="0" data-count="0">0</span>
            </a>
            <a href="${root}/pages/wishlist.html" class="header-icon-btn" aria-label="Saved Wishlist">
              <i data-lucide="heart" style="width:19px;height:19px;"></i>
              <span class="header-badge" data-wishlist-count="0" data-count="0">0</span>
            </a>
            <button type="button" class="mobile-menu-toggle" id="mobileMenuOpen" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobileDrawer">
              <i data-lucide="menu" style="width:22px;height:22px;"></i>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true" role="dialog" aria-label="Mobile Navigation">
        <div class="mobile-drawer__header">
          <span class="brand-logo__text" style="color:var(--color-ivory);">MIKKUS</span>
          <button type="button" id="mobileMenuClose" aria-label="Close navigation menu" style="color:var(--color-ivory);width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;">
            <i data-lucide="x" style="width:24px;height:24px;"></i>
          </button>
        </div>
        <nav class="mobile-drawer__nav" aria-label="Mobile Navigation Links">
          ${mobileLinksHtml}
          <a href="${root}/pages/wishlist.html" class="mobile-drawer__link"><span>Wishlist</span><i data-lucide="heart" style="width:18px;height:18px;"></i></a>
          <a href="${root}/pages/compare.html" class="mobile-drawer__link"><span>Compare</span><i data-lucide="scale" style="width:18px;height:18px;"></i></a>
        </nav>
        <div class="mobile-drawer__footer">
          <a href="${root}/pages/contact.html" class="btn btn--gold">Book Appointment</a>
          <a href="${root}/pages/faq.html" class="btn btn--light-outline">Rental FAQs</a>
        </div>
      </div>
    `;
  }

  const footerSlot = document.getElementById('site-footer-slot');
  if (footerSlot) {
    const cfg = window.MIKKUS_CONFIG.contact;
    footerSlot.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="${root}/index.html" class="brand-logo" style="margin-bottom:1.25rem;">
                <span class="brand-logo__text" style="color:var(--color-ivory);">MIKKUS</span>
              </a>
              <p style="font-size:var(--text-sm);color:rgba(250,247,242,0.75);max-width:320px;line-height:1.7;margin-bottom:1.25rem;">
                A cohesive bridal beauty studio and curated luxury jewellery rental house crafted for unforgettable wedding moments.
              </p>
              <span class="placeholder-note">Placeholder contact details — update in js/config.js</span>
            </div>

            <div>
              <h3 class="footer-heading">Explore</h3>
              <ul class="footer-links">
                <li><a href="${root}/pages/bridal-studio.html">Bridal Studio</a></li>
                <li><a href="${root}/pages/jewellery.html">Jewellery Catalogue</a></li>
                <li><a href="${root}/pages/collections.html">Collections</a></li>
                <li><a href="${root}/pages/gallery.html">Bridal Gallery</a></li>
                <li><a href="${root}/pages/about.html">About MIKKUS</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Client Care</h3>
              <ul class="footer-links">
                <li><a href="${root}/pages/rental-process.html">Rental Process</a></li>
                <li><a href="${root}/pages/compare.html">Compare Jewellery</a></li>
                <li><a href="${root}/pages/wishlist.html">Saved Wishlist</a></li>
                <li><a href="${root}/pages/faq.html">FAQs</a></li>
                <li><a href="${root}/pages/rental-policy.html">Rental Terms &amp; Policies</a></li>
                <li><a href="${root}/pages/privacy-policy.html">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Studio &amp; Enquiries</h3>
              <ul class="footer-links">
                <li>${cfg.address}</li>
                <li>${cfg.hours}</li>
                <li>Phone: ${cfg.phoneDisplay}</li>
                <li>Email: ${cfg.email}</li>
                <li><a href="${root}/pages/contact.html" class="btn-link" style="color:var(--color-gold);margin-top:0.5rem;">Prepare an Enquiry</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; <span id="footerYear">2026</span> MIKKUS Bridal Studio &amp; Jewellery Rental. All rights reserved.</p>
            <p>Crafted for luxury bridal styling &amp; curated rentals.</p>
          </div>
        </div>
      </footer>

      <div class="compare-bar" id="compareFloatingBar" role="region" aria-label="Comparison Selection">
        <span style="font-size:var(--text-xs);letter-spacing:0.1em;text-transform:uppercase;">
          Compare: <strong id="compareBarCount">0</strong>/3 selected
        </span>
        <a href="${root}/pages/compare.html" class="btn btn--gold btn--sm">View Comparison</a>
      </div>

      <div class="floating-actions">
        <button type="button" class="back-to-top" id="backToTopBtn" aria-label="Back to top">
          <i data-lucide="arrow-up" style="width:18px;height:18px;"></i>
        </button>
      </div>
    `;
  }

  // Mobile Drawer Events
  const openBtn = document.getElementById('mobileMenuOpen');
  const closeBtn = document.getElementById('mobileMenuClose');
  const drawer = document.getElementById('mobileDrawer');

  function toggleDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (openBtn) openBtn.addEventListener('click', () => toggleDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => toggleDrawer(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      toggleDrawer(false);
    }
  });

  // Sticky Header & Back to Top Scroll Listener
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTopBtn');

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 48);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 420);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
};
