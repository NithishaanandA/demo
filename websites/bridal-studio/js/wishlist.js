/* ==========================================================================
   MIKKUS | Wishlist Manager (localStorage)
   ========================================================================== */

window.MIKKUS = window.MIKKUS || {};

window.MIKKUS.Wishlist = {
  getIds() {
    try {
      const raw = localStorage.getItem(window.MIKKUS_CONFIG.storageKeys.wishlist);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveIds(ids) {
    try {
      localStorage.setItem(window.MIKKUS_CONFIG.storageKeys.wishlist, JSON.stringify(ids));
    } catch {
      // Ignore storage errors in private browsing
    }
    this.syncUI();
  },

  has(id) {
    return this.getIds().includes(id);
  },

  toggle(id) {
    const ids = this.getIds();
    const exists = ids.includes(id);
    const updated = exists ? ids.filter((item) => item !== id) : [...ids, id];
    this.saveIds(updated);
    window.MIKKUS.showToast(exists ? 'Removed from your wishlist' : 'Saved to your wishlist');
    return !exists;
  },

  remove(id) {
    const updated = this.getIds().filter((item) => item !== id);
    this.saveIds(updated);
    window.MIKKUS.showToast('Removed from wishlist');
  },

  clear() {
    this.saveIds([]);
    window.MIKKUS.showToast('Wishlist cleared');
  },

  syncUI() {
    const ids = this.getIds();
    document.querySelectorAll('[data-wishlist-count]').forEach((el) => {
      el.textContent = String(ids.length);
      el.setAttribute('data-count', String(ids.length));
    });

    document.querySelectorAll('[data-wishlist-btn]').forEach((btn) => {
      const id = btn.getAttribute('data-wishlist-btn');
      const active = ids.includes(id);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  },

  renderPage() {
    const grid = document.getElementById('wishlistGrid');
    const emptyState = document.getElementById('wishlistEmpty');
    const actionsBar = document.getElementById('wishlistActionsBar');
    if (!grid || !emptyState) return;

    const ids = this.getIds();
    const products = (window.MIKKUS_PRODUCTS || []).filter((p) => ids.includes(p.id));

    if (!products.length) {
      grid.innerHTML = '';
      emptyState.style.display = 'block';
      if (actionsBar) actionsBar.style.display = 'none';
      return;
    }

    emptyState.style.display = 'none';
    if (actionsBar) actionsBar.style.display = 'flex';

    const root = window.MIKKUS.getRootPrefix();
    grid.innerHTML = products
      .map((p) => window.MIKKUS.renderProductCard(p, { showRemoveWishlist: true }))
      .join('');

    const enquireAllBtn = document.getElementById('wishlistEnquireAll');
    if (enquireAllBtn) {
      const names = products.map((p) => `${p.name} (${window.MIKKUS.formatPrice(p.rentalPrice)})`).join(', ');
      const msg = `Hello MIKKUS, I would like to enquire about renting the following saved jewellery pieces: ${names}. Please share availability and booking details.`;
      enquireAllBtn.href = window.MIKKUS.buildWhatsAppUrl(msg);
    }

    const clearBtn = document.getElementById('wishlistClearBtn');
    if (clearBtn) {
      clearBtn.onclick = () => {
        this.clear();
        this.renderPage();
      };
    }

    if (window.lucide) window.lucide.createIcons();
    this.syncUI();
    window.MIKKUS.Compare.syncUI();
  }
};
