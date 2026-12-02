/* ==========================================================================
   MIKKUS | GSAP & ScrollTrigger Motion System
   Intentional, fluid, luxury editorial motion with reduced-motion fallback.
   ========================================================================== */

window.MIKKUS = window.MIKKUS || {};

(function () {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hasGSAP() {
    return typeof window.gsap !== 'undefined' && !prefersReducedMotion;
  }

  window.MIKKUS.initHeroAnimation = function () {
    const hero = document.querySelector('.hero-cinematic');
    if (!hero || !hasGSAP()) return;

    const tl = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
    const bgImg = hero.querySelector('.hero-cinematic__img');
    const eyebrow = hero.querySelector('.hero-eyebrow');
    const titleLines = hero.querySelectorAll('.hero-title .split-line__inner');
    const subtitle = hero.querySelector('.hero-subtitle');
    const ctas = hero.querySelector('.hero-ctas');
    const floatLabels = hero.querySelectorAll('.hero-float-label');

    if (bgImg) {
      tl.fromTo(
        bgImg,
        { scale: 1.12, clipPath: 'inset(4% 4% 4% 4%)' },
        { scale: 1.02, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.out' },
        0
      );
    }

    if (eyebrow) {
      tl.from(eyebrow, { y: 18, opacity: 0, duration: 0.8 }, 0.25);
    }

    if (titleLines.length) {
      tl.from(titleLines, { yPercent: 110, opacity: 0, duration: 1.05, stagger: 0.14 }, 0.35);
    }

    if (subtitle) {
      tl.from(subtitle, { y: 20, opacity: 0, duration: 0.85 }, 0.65);
    }

    if (ctas) {
      tl.from(ctas, { y: 20, opacity: 0, duration: 0.8 }, 0.8);
    }

    if (floatLabels.length) {
      tl.from(floatLabels, { y: 16, opacity: 0, duration: 0.8, stagger: 0.15 }, 0.9);
    }
  };

  window.MIKKUS.initTextReveal = function () {
    if (!hasGSAP() || typeof window.ScrollTrigger === 'undefined') return;
    window.gsap.utils.toArray('[data-anim="text-reveal"]').forEach((el) => {
      window.gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
    });
  };

  window.MIKKUS.initImageReveal = function () {
    if (!hasGSAP() || typeof window.ScrollTrigger === 'undefined') return;
    window.gsap.utils.toArray('[data-anim="image-reveal"]').forEach((wrap) => {
      const img = wrap.querySelector('img') || wrap;
      window.gsap.fromTo(
        wrap,
        { clipPath: 'inset(8% 0% 8% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 85%',
            once: true
          }
        }
      );
      window.gsap.from(img, {
        scale: 1.08,
        duration: 1.25,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 85%',
          once: true
        }
      });
    });
  };

  window.MIKKUS.initParallax = function () {
    if (!hasGSAP() || typeof window.ScrollTrigger === 'undefined') return;
    window.gsap.utils.toArray('[data-parallax]').forEach((el) => {
      const speed = parseFloat(el.getAttribute('data-parallax')) || 30;
      window.gsap.to(el, {
        y: speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });
  };

  window.MIKKUS.initSectionReveal = function () {
    if (!hasGSAP() || typeof window.ScrollTrigger === 'undefined') return;
    window.gsap.utils.toArray('[data-anim="stagger-group"]').forEach((group) => {
      const children = group.children;
      if (!children.length) return;
      window.gsap.from(children, {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: group,
          start: 'top 84%',
          once: true
        }
      });
    });
  };

  window.MIKKUS.initMagneticButtons = function () {
    if (!hasGSAP() || window.innerWidth < 1024) return;
    document.querySelectorAll('.btn--magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
        window.gsap.to(btn, { x, y, duration: 0.3, ease: 'power2.out' });
      });
      btn.addEventListener('mouseleave', () => {
        window.gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: 'power3.out' });
      });
    });
  };

  window.MIKKUS.initImageHover = function () {
    // Handled cleanly via CSS transitions for zero-jank GPU performance
  };

  window.MIKKUS.initPageTransitions = function () {
    const veil = document.getElementById('pageTransitionVeil');
    if (!veil || prefersReducedMotion) return;

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('http') ||
        link.target === '_blank'
      ) {
        return;
      }

      e.preventDefault();
      veil.classList.add('is-active');
      setTimeout(() => {
        window.location.href = href;
      }, 240);
    });
  };

  window.MIKKUS.initScrollProgress = function () {
    const bar = document.getElementById('scrollProgressBar');
    if (!bar) return;

    function update() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  };

  window.MIKKUS.initCustomCursor = function () {
    // Disabled per user preference — use native browser cursor
  };

  window.MIKKUS.initAllAnimations = function () {
    if (hasGSAP() && typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }
    window.MIKKUS.initScrollProgress();
    window.MIKKUS.initHeroAnimation();
    window.MIKKUS.initTextReveal();
    window.MIKKUS.initImageReveal();
    window.MIKKUS.initParallax();
    window.MIKKUS.initSectionReveal();
    window.MIKKUS.initMagneticButtons();
    window.MIKKUS.initImageHover();
    window.MIKKUS.initPageTransitions();
    window.MIKKUS.initCustomCursor();
  };
})();
