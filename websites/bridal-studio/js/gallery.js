/* ==========================================================================
   MIKKUS | Editorial Bridal Gallery & Accessible Lightbox
   ========================================================================== */

window.MIKKUS = window.MIKKUS || {};

window.MIKKUS.initGallery = function () {
  const galleryGrid = document.getElementById('masonryGallery');
  if (!galleryGrid) return;

  const filterButtons = document.querySelectorAll('[data-gallery-filter]');
  const items = Array.from(galleryGrid.querySelectorAll('[data-gallery-item]'));
  const lightbox = document.getElementById('galleryLightbox');
  const lbImg = document.getElementById('lightboxImage');
  const lbCaption = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');

  let visibleItems = [...items];
  let currentIndex = 0;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-gallery-filter');
      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      items.forEach((item) => {
        const itemCat = item.getAttribute('data-category');
        const show = cat === 'all' || itemCat === cat;
        item.style.display = show ? 'block' : 'none';
      });

      visibleItems = items.filter((item) => item.style.display !== 'none');
    });
  });

  function openLightbox(index) {
    if (!lightbox || !visibleItems.length) return;
    currentIndex = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[currentIndex];
    const img = item.querySelector('img');
    const caption = item.getAttribute('data-caption') || img.alt;

    lbImg.src = img.src;
    lbImg.alt = img.alt;
    if (lbCaption) lbCaption.textContent = caption;

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  items.forEach((item) => {
    const trigger = item.querySelector('button') || item;
    trigger.addEventListener('click', () => {
      const idx = visibleItems.indexOf(item);
      if (idx !== -1) openLightbox(idx);
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => openLightbox(currentIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => openLightbox(currentIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
  });
};
