/* ==========================================================================
   MIKKUS | Central Brand & Contact Configuration
   Update the placeholder values below before publishing.
   ========================================================================== */

window.MIKKUS_CONFIG = {
  brandName: 'MIKKUS',
  tagline: 'Bridal Studio & Luxury Jewellery Rental',

  // Contact Placeholders — Replace with verified business details before launch
  contact: {
    whatsappNumber: '910000000000', // Placeholder format: country code + number, no + or spaces
    phoneDisplay: '[+91 00000 00000 — Editable Placeholder]',
    whatsappDisplay: '[+91 00000 00000 — Editable Placeholder]',
    email: 'hello@mikkus-bridal.example', // Placeholder email
    address: '[Studio Street Address, City, State, PIN — Editable Placeholder]',
    hours: '[By Appointment: Tue – Sun, 10:30 AM – 7:30 PM — Placeholder]',
    instagramHandle: '@mikkus.bridal.placeholder',
    instagramUrl: 'https://instagram.com/'
  },

  // Currency & Pricing Disclaimer
  currencySymbol: '₹',
  pricingNote: 'Illustrative sample rental rate — final quote confirmed on enquiry',

  // Storage Keys
  storageKeys: {
    wishlist: 'mikkus_wishlist_v1',
    compare: 'mikkus_compare_v1',
    lastEnquiry: 'mikkus_last_enquiry_v1'
  },

  // Future PHP/MySQL Backend Integration Hooks (not active in static build)
  api: {
    enabled: false,
    endpoints: {
      products: '/api/products.php',
      availability: '/api/availability.php',
      enquiries: '/api/enquiries.php',
      bookings: '/api/bookings.php'
    }
  }
};

window.MIKKUS = window.MIKKUS || {};

/**
 * Resolves relative root prefix so links and assets work from both
 * root (index.html) and nested pages (pages/*.html), on XAMPP & GitHub Pages.
 */
window.MIKKUS.getRootPrefix = function () {
  const rootAttr = document.documentElement.getAttribute('data-root');
  if (rootAttr) return rootAttr;
  return window.location.pathname.includes('/pages/') ? '..' : '.';
};

window.MIKKUS.resolvePath = function (relativePath) {
  const prefix = window.MIKKUS.getRootPrefix();
  const clean = relativePath.replace(/^\.?\//, '');
  return `${prefix}/${clean}`;
};

window.MIKKUS.formatPrice = function (amount) {
  const num = Number(amount) || 0;
  return `${window.MIKKUS_CONFIG.currencySymbol}${num.toLocaleString('en-IN')}`;
};

window.MIKKUS.buildWhatsAppUrl = function (message) {
  const num = window.MIKKUS_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${num}?text=${encoded}`;
};
