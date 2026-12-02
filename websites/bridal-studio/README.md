# MIKKUS | Bridal Studio & Luxury Jewellery Rental

A complete, multi-page luxury bridal studio and jewellery rental website built with semantic HTML5, CSS3, Vanilla JavaScript, GSAP + ScrollTrigger, Google Fonts (`Cormorant Garamond` & `DM Sans`), and Lucide Icons.

## Project Structure

- `index.html` — Luxury campaign homepage
- `pages/` — 14 inner pages (`bridal-studio.html`, `jewellery.html`, `product-details.html`, `collections.html`, `rental-process.html`, `compare.html`, `wishlist.html`, `gallery.html`, `about.html`, `contact.html`, `faq.html`, `rental-policy.html`, `privacy-policy.html`, `enquiry-confirmation.html`)
- `css/` — Modular stylesheets (`style.css`, `components.css`, `animations.css`, `responsive.css`)
- `js/` — Modular scripts (`config.js`, `products.js`, `navigation.js`, `wishlist.js`, `comparison.js`, `filters.js`, `gallery.js`, `enquiry.js`, `animations.js`, `main.js`)
- `assets/images/` — Local bridal and jewellery photography

## Before Launch Checklist

1. **Update Contact Details**: Edit `js/config.js` to replace placeholder phone, WhatsApp number, email, studio address, hours, and Instagram handle.
2. **Confirm Pricing & Policies**: Replace illustrative sample prices in `js/products.js` and policy placeholders in `pages/rental-policy.html`, `pages/rental-process.html`, `pages/bridal-studio.html`, and `pages/faq.html`.
3. **Testimonials**: Replace placeholder testimonials in `index.html` with verified client reviews.
4. **Deployment**: Works directly via XAMPP (`http://localhost/WebProjects/demo/bridal-studio/`) and GitHub Pages using relative `data-root` path resolution.

## Future PHP & MySQL Integration

`js/config.js` and `js/products.js` are structured with product IDs, categories, deposit/duration fields, and `MIKKUS_CONFIG.api` endpoint hooks for connecting a future PHP/MySQL inventory, availability calendar, and booking management backend.
