/* ==========================================================================
   MIKKUS | Product Comparison Manager (Up to 3 items, localStorage)
   ========================================================================== */

window.MIKKUS = window.MIKKUS || {};

window.MIKKUS.Compare = {
  MAX_ITEMS: 3,

  getIds() {
    try {
      const raw = localStorage.getItem(window.MIKKUS_CONFIG.storageKeys.compare);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.slice(0, this.MAX_ITEMS) : [];
    } catch {
      return [];
    }
  },

  saveIds(ids) {
    try {
      localStorage.setItem(
        window.MIKKUS_CONFIG.storageKeys.compare,
        JSON.stringify(ids.slice(0, this.MAX_ITEMS))
      );
    } catch {
      // Ignore storage error
    }
    this.syncUI();
  },

  has(id) {
    return this.getIds().includes(id);
  },

  toggle(id) {
    const ids = this.getIds();
    const exists = ids.includes(id);

    if (exists) {
      this.saveIds(ids.filter((item) => item !== id));
      window.MIKKUS.showToast('Removed from comparison');
      return false;
    }

    if (ids.length >= this.MAX_ITEMS) {
      window.MIKKUS.showToast(`You can compare up to ${this.MAX_ITEMS} pieces at once`);
      return false;
    }

    this.saveIds([...ids, id]);
    window.MIKKUS.showToast('Added to comparison');
    return true;
  },

  remove(id) {
    this.saveIds(this.getIds().filter((item) => item !== id));
    window.MIKKUS.showToast('Removed from comparison');
  },

  clear() {
    this.saveIds([]);
    window.MIKKUS.showToast('Comparison cleared');
  },

  syncUI() {
    const ids = this.getIds();
    document.querySelectorAll('[data-compare-count]').forEach((el) => {
      el.textContent = String(ids.length);
      el.setAttribute('data-count', String(ids.length));
    });

    document.querySelectorAll('[data-compare-btn]').forEach((btn) => {
      const id = btn.getAttribute('data-compare-btn');
      const active = ids.includes(id);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const bar = document.getElementById('compareFloatingBar');
    const barCount = document.getElementById('compareBarCount');
    if (bar && barCount) {
      barCount.textContent = String(ids.length);
      const isComparePage = window.location.pathname.toLowerCase().includes('compare.html');
      bar.classList.toggle('is-visible', ids.length > 0 && !isComparePage);
    }
  },

  renderPage() {
    const wrap = document.getElementById('compareTableWrap');
    const emptyState = document.getElementById('compareEmpty');
    const clearBtn = document.getElementById('compareClearBtn');
    if (!wrap || !emptyState) return;

    const ids = this.getIds();
    const products = ids
      .map((id) => (window.MIKKUS_PRODUCTS || []).find((p) => p.id === id))
      .filter(Boolean);

    if (!products.length) {
      wrap.innerHTML = '';
      emptyState.style.display = 'block';
      if (clearBtn) clearBtn.style.display = 'none';
      return;
    }

    emptyState.style.display = 'none';
    if (clearBtn) {
      clearBtn.style.display = 'inline-flex';
      clearBtn.onclick = () => {
        this.clear();
        this.renderPage();
      };
    }

    const root = window.MIKKUS.getRootPrefix();
    const fmt = window.MIKKUS.formatPrice;

    const rows = [
      {
        label: 'Jewellery Piece',
        render: (p) => `
          <div class="compare-product-head">
            <div class="img-frame aspect-portrait" style="margin-bottom:0.85rem;">
              <img src="${root}/${p.images[0]}" alt="${p.name}" loading="lazy">
            </div>
            <h3 style="font-size:1.25rem;margin-bottom:0.35rem;">${p.name}</h3>
            <button type="button" class="btn-link" data-remove-compare="${p.id}" style="font-size:0.7rem;">Remove</button>
          </div>
        `
      },
      { label: 'Category', render: (p) => p.category },
      {
        label: 'Rental Price (Illustrative)',
        render: (p) => `<strong>${fmt(p.rentalPrice)}</strong>`
      },
      {
        label: 'Security Deposit (Illustrative)',
        render: (p) => fmt(p.securityDeposit)
      },
      { label: 'Rental Duration', render: (p) => p.rentalDuration },
      { label: 'Occasion', render: (p) => p.occasion },
      {
        label: 'Included Items',
        render: (p) => `<ul class="compare-items-list">${p.includedItems.map((i) => `<li>${i}</li>`).join('')}</ul>`
      },
      {
        label: 'Availability',
        render: (p) => `<span class="muted-text">${p.availabilityStatus}</span>`
      },
      {
        label: 'Action',
        render: (p) => {
          const waMsg = `Hello MIKKUS, I am comparing pieces and would like to enquire about "${p.name}" (${fmt(p.rentalPrice)} sample rate).`;
          return `
            <div style="display:flex;flex-direction:column;gap:0.5rem;">
              <a href="${root}/pages/product-details.html?id=${p.id}" class="btn btn--secondary btn--sm">View Details</a>
              <a href="${window.MIKKUS.buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">WhatsApp Enquiry</a>
            </div>
          `;
        }
      }
    ];

    wrap.innerHTML = `
      <div class="compare-table-scroll">
        <table class="compare-table">
          <tbody>
            ${rows
              .map(
                (row) => `
              <tr>
                <th scope="row">${row.label}</th>
                ${products.map((p) => `<td>${row.render(p)}</td>`).join('')}
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    wrap.querySelectorAll('[data-remove-compare]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.remove(btn.getAttribute('data-remove-compare'));
        this.renderPage();
      });
    });

    this.syncUI();
  }
};
