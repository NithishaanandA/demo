/* ==================================================
   VM WILD EXPEDITIONS
   MAIN JAVASCRIPT CONTROLLER
   Cinematic Motion & Interactive Storytelling
   Inspired by Rockstar Games GTA VI Web Architecture
================================================== */

/* ==================================================
   00. FORCE SCROLL RESTORATION TO TOP (ON PAGE REFRESH)
================================================== */
if (typeof window !== "undefined") {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  window.scrollTo(0, 0);

  window.addEventListener("beforeunload", () => {
    window.scrollTo(0, 0);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Always start at (0, 0) and strip anchor hashes on fresh page reloads
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  if (window.location.hash && window.location.hash !== "#home") {
    if (history.replaceState) {
      history.replaceState(null, null, window.location.pathname + window.location.search);
    }
  }

  /* ==================================================
     01. ELEMENT REFERENCES
  ================================================== */

  const loader = document.querySelector("#loader");
  const trackWrapper = document.querySelector("#cinematic-story-track");
  const presentationStage = document.querySelector("#presentation-stage");

  // Background slides
  const bg1 = document.querySelector("#story-bg-1");
  const bg2 = document.querySelector("#story-bg-2");
  const bg3 = document.querySelector("#story-bg-3");
  const bgImg1 = bg1 ? bg1.querySelector(".story-bg-img") : null;
  const bgImg2 = bg2 ? bg2.querySelector(".story-bg-img") : null;
  const bgImg3 = bg3 ? bg3.querySelector(".story-bg-img") : null;

  // Foreground scenes
  const fg1 = document.querySelector("#story-fg-1");
  const fg2 = document.querySelector("#story-fg-2");
  const fg3 = document.querySelector("#story-fg-3");

  // Navigation
  const navbar = document.querySelector(".navbar");
  const navToggle = document.querySelector("#nav-toggle");
  const mobileNav = document.querySelector("#mobile-nav");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  // Progress pills
  const progressPills = document.querySelectorAll(".progress-pill");
  const expeditionsIntro = document.querySelector(".expeditions-intro");

  /* ==================================================
     02. HELPERS
  ================================================== */

  const wait = (milliseconds) => {
    return new Promise((resolve) => {
      setTimeout(resolve, milliseconds);
    });
  };

  /* ==================================================
     03. WEBSITE LOADER & INITIALIZATION
  ================================================== */

  async function startWebsite() {
    const imageReady = bgImg1
      ? bgImg1.decode().catch(() => { })
      : Promise.resolve();

    const fontsReady = document.fonts
      ? document.fonts.ready
      : Promise.resolve();

    await Promise.all([imageReady, fontsReady, wait(900)]);

    window.scrollTo(0, 0);
    document.body.classList.add("is-loaded");

    if (loader) {
      loader.classList.add("is-hidden");
    }

    await wait(1800);

    initializeHeroSlideshow();
    initializeScrollReveals();
  }

  /* ==================================================
     04. HERO MOUSE PARALLAX (SCENE 1)
  ================================================== */

  function initializeHeroParallax() {
    if (!presentationStage) return;

    let mouseX = 0;
    let mouseY = 0;
    let animationFrame = null;

    presentationStage.addEventListener("mousemove", (event) => {
      if (window.scrollY > window.innerHeight * 0.8) return;

      const rect = presentationStage.getBoundingClientRect();
      const mousePositionX = (event.clientX - rect.left) / rect.width;
      const mousePositionY = (event.clientY - rect.top) / rect.height;

      mouseX = (mousePositionX - 0.5) * -16;
      mouseY = (mousePositionY - 0.5) * -16;

      if (animationFrame !== null) return;

      animationFrame = requestAnimationFrame(() => {
        const activeImg = bgSlides[currentSlide]?.querySelector(".story-bg-img");
        if (activeImg) {
          activeImg.style.translate = `${mouseX}px ${mouseY}px`;
        }
        animationFrame = null;
      });
    });

    presentationStage.addEventListener("mouseleave", () => {
      bgSlides.forEach((slide) => {
        const img = slide?.querySelector(".story-bg-img");
        if (img) img.style.translate = "0px 0px";
      });
    });
  }

  /* ==================================================
     05. HERO CINEMATIC SLIDESHOW
     3-Slide Documentary Showcase with Auto-Advance,
     Pause-on-Hover, Nav Arrows, Swipe, & Keyboard
  ================================================== */

  let currentSlide = 0;
  let slideTimer = null;
  const SLIDE_DURATION = 3000; // 3 seconds duration
  let slideStartTime = 0;
  let isSlidePaused = false;
  let progressAnimFrame = null;

  const bgSlides = [
    document.querySelector("#story-bg-1"),
    document.querySelector("#story-bg-2"),
    document.querySelector("#story-bg-3"),
  ];

  const fgScenes = [
    document.querySelector("#story-fg-1"),
    document.querySelector("#story-fg-2"),
    document.querySelector("#story-fg-3"),
  ];

  const prevArrow = document.querySelector("#hero-prev");
  const nextArrow = document.querySelector("#hero-next");
  const progressFill = document.querySelector("#hero-progress-fill");
  const slideCounterEl = document.querySelector("#hero-slide-counter") || document.querySelector("#scene-counter-display");
  const pills = Array.from(document.querySelectorAll(".scene-progress-pills .progress-pill"));

  function goToSlide(index) {
    if (index < 0) index = bgSlides.length - 1;
    if (index >= bgSlides.length) index = 0;

    currentSlide = index;

    // Toggle background slides
    bgSlides.forEach((slide, i) => {
      if (!slide) return;
      if (i === currentSlide) {
        slide.classList.add("is-active");
      } else {
        slide.classList.remove("is-active");
      }
    });

    // Toggle foreground scenes
    fgScenes.forEach((scene, i) => {
      if (!scene) return;
      if (i === currentSlide) {
        scene.classList.add("is-active");
      } else {
        scene.classList.remove("is-active");
      }
    });

    // Update progress pills
    pills.forEach((pill, i) => {
      if (i === currentSlide) {
        pill.classList.add("active");
      } else {
        pill.classList.remove("active");
      }
    });

    // Update slide counter display
    if (slideCounterEl) {
      slideCounterEl.textContent = `0${currentSlide + 1} / 03`;
    }

    // Reset and restart slide timer
    startSlideTimer();
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  function startSlideTimer() {
    cancelAnimationFrame(progressAnimFrame);
    if (slideTimer) clearTimeout(slideTimer);

    if (progressFill) progressFill.style.width = "0%";
    slideStartTime = performance.now();
    isSlidePaused = false;

    function step(now) {
      if (!isSlidePaused) {
        const elapsed = now - slideStartTime;
        const pct = Math.min(100, (elapsed / SLIDE_DURATION) * 100);
        if (progressFill) {
          progressFill.style.width = `${pct}%`;
        }

        if (elapsed >= SLIDE_DURATION) {
          nextSlide();
          return;
        }
      }
      progressAnimFrame = requestAnimationFrame(step);
    }

    progressAnimFrame = requestAnimationFrame(step);
  }

  function pauseSlideTimer() {
    isSlidePaused = true;
  }

  function resumeSlideTimer() {
    if (isSlidePaused) {
      const currentPct = parseFloat(progressFill?.style.width || "0") / 100;
      slideStartTime = performance.now() - (currentPct * SLIDE_DURATION);
      isSlidePaused = false;
    }
  }

  function initializeHeroSlideshow() {
    if (!presentationStage) return;

    // Set initial active state
    goToSlide(0);

    // Navigation arrows
    if (prevArrow) {
      prevArrow.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        prevSlide();
      });
    }

    if (nextArrow) {
      nextArrow.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        nextSlide();
      });
    }

    // Progress pills click
    pills.forEach((pill, idx) => {
      pill.addEventListener("click", (e) => {
        e.preventDefault();
        const slideIdx = pill.dataset.slide !== undefined ? parseInt(pill.dataset.slide, 10) : idx;
        goToSlide(slideIdx);
      });
    });

    // Hover pause / resume
    presentationStage.addEventListener("mouseenter", pauseSlideTimer);
    presentationStage.addEventListener("mouseleave", resumeSlideTimer);

    // Mobile touch swipe gestures
    let touchStartX = 0;
    let touchStartY = 0;

    presentationStage.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        pauseSlideTimer();
      }
    }, { passive: true });

    presentationStage.addEventListener("touchend", (e) => {
      if (e.changedTouches.length === 1) {
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        const deltaY = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
          if (deltaX < 0) {
            nextSlide();
          } else {
            prevSlide();
          }
        } else {
          resumeSlideTimer();
        }
      }
    }, { passive: true });

    // Keyboard navigation when hero is in view
    window.addEventListener("keydown", (e) => {
      if (window.scrollY < window.innerHeight * 0.7) {
        if (e.key === "ArrowLeft") {
          prevSlide();
        } else if (e.key === "ArrowRight") {
          nextSlide();
        }
      }
    });
  }

  /* ==================================================
     06. CONTENT SCROLL REVEALS (ALL SUBSEQUENT SECTIONS)
  ================================================== */

  function initializeScrollReveals() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      gsap.set(".expedition-reveal, .gallery-reveal", { clearProps: "all" });
      return;
    }

    /* ------------------------------------------
       EXPEDITION INTRO HEADING
    ------------------------------------------ */
    if (expeditionsIntro) {
      gsap.fromTo(
        expeditionsIntro,
        {
          autoAlpha: 0,
          y: 50,
          filter: "blur(10px)",
        },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: expeditionsIntro,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }

    /* ------------------------------------------
       ALL EXPEDITION CARDS BATCH REVEAL
    ------------------------------------------ */
    const cards = gsap.utils.toArray(".expedition-reveal");

    cards.forEach((card) => {
      gsap.fromTo(
        card,
        {
          autoAlpha: 0,
          y: 60,
          scale: 0.98,
          filter: "blur(10px)",
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    /* ------------------------------------------
       GALLERY ITEMS STAGGERED REVEAL (89 ITEMS PERFORMANCE OPTIMIZED)
    ------------------------------------------ */
    const galleryItems = gsap.utils.toArray(".gallery-reveal");

    ScrollTrigger.batch(galleryItems, {
      start: "top 92%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.05,
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
        });
      },
    });

    /* ------------------------------------------
       SECTION HEADINGS REVEAL
    ------------------------------------------ */
    gsap.utils.toArray(".section-heading:not(.expeditions-intro .section-heading)").forEach((heading) => {
      gsap.fromTo(
        heading,
        {
          autoAlpha: 0,
          y: 40,
          filter: "blur(8px)",
        },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    /* ------------------------------------------
       PILLARS STAGGERED REVEAL
    ------------------------------------------ */
    const pillarCards = gsap.utils.toArray(".pillar-card");
    if (pillarCards.length > 0) {
      ScrollTrigger.batch(pillarCards, {
        start: "top 85%",
        onEnter: (batch) => {
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            stagger: 0.1,
            duration: 0.7,
            ease: "power2.out",
          });
        },
      });
    }

    /* ------------------------------------------
       FEED IMAGES REVEAL
    ------------------------------------------ */
    const feedItems = gsap.utils.toArray(".field-feed-item");
    if (feedItems.length > 0) {
      ScrollTrigger.batch(feedItems, {
        start: "top 90%",
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { autoAlpha: 0, scale: 0.94 },
            { autoAlpha: 1, scale: 1, stagger: 0.06, duration: 0.6, ease: "power2.out" }
          );
        },
      });
    }
  }

  /* ==================================================
     07. EXPEDITION TABS FILTER (WILD vs BIRDS)
  ================================================== */

  function initializeExpeditionTabs() {
    const tabBtns = document.querySelectorAll(".exp-tab-btn");
    const cards = document.querySelectorAll(".expedition-grid article");
    const expSide = document.querySelector(".expedition-side");

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabBtns.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");

        const filter = btn.dataset.filter;

        if (expSide) {
          expSide.style.display = filter === "birds" ? "none" : "";
        }

        cards.forEach((card) => {
          const type = card.dataset.type;
          if (filter === "all" || type === filter) {
            card.style.display = "";
            gsap.fromTo(card, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4 });
          } else {
            card.style.display = "none";
          }
        });

        ScrollTrigger.refresh();
      });
    });
  }

  /* ==================================================
     08. GALLERY FILTER & LIGHTBOX MODAL
  ================================================== */

  function initializeGallery() {
    const filterBtns = document.querySelectorAll(".gallery-filter-btn");
    const items = Array.from(document.querySelectorAll(".gallery-item"));

    if (filterBtns.length > 0) {
      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          filterBtns.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");

          const filter = btn.dataset.galleryFilter;

          items.forEach((item) => {
            const cat = item.dataset.category;
            if (filter === "all" || cat === filter) {
              item.style.display = "";
              gsap.fromTo(item, { autoAlpha: 0, scale: 0.95 }, { autoAlpha: 1, scale: 1, duration: 0.4 });
            } else {
              item.style.display = "none";
            }
          });

          ScrollTrigger.refresh();
        });
      });
    }

    /* Lightbox Modal logic with full arrow & keyboard navigation */
    const modal = document.querySelector("#lightbox-modal");
    const closeBtn = document.querySelector("#lightbox-close");
    const prevBtn = document.querySelector("#lightbox-prev");
    const nextBtn = document.querySelector("#lightbox-next");
    const modalImg = document.querySelector("#lightbox-img");
    const modalTitle = document.querySelector("#lightbox-title");
    const modalSub = document.querySelector("#lightbox-sub");
    const modalTag = document.querySelector("#lightbox-tag");
    const modalSpecies = document.querySelector("#lightbox-species");
    const modalDesc = document.querySelector("#lightbox-desc");
    const modalCta = document.querySelector("#lightbox-cta");

    if (!modal || items.length === 0) return;

    let currentLightboxIndex = 0;

    const getVisibleItems = () => {
      const visible = items.filter((item) => item.style.display !== "none");
      return visible.length > 0 ? visible : items;
    };

    const showLightboxItem = (index) => {
      const visibleItems = getVisibleItems();
      if (visibleItems.length === 0) return;
      currentLightboxIndex = (index + visibleItems.length) % visibleItems.length;
      const item = visibleItems[currentLightboxIndex];
      const img = item.querySelector("img");
      const title = item.dataset.title || "";
      const species = item.dataset.species || "";
      const location = item.dataset.location || "";
      const caption = item.dataset.caption || "";
      const category = item.dataset.category || "wild";

      if (modalImg && img) {
        modalImg.src = img.src;
        modalImg.alt = img.alt || title;
      }
      if (modalTitle) modalTitle.textContent = title;
      if (modalSub) {
        modalSub.textContent = species ? `${species} · ${location}` : location;
      }
      if (modalTag) modalTag.textContent = `${category.toUpperCase()} · ${location.toUpperCase()}`;
      if (modalSpecies) modalSpecies.textContent = species;
      if (modalDesc) modalDesc.textContent = caption;
      if (modalCta) {
        modalCta.href = `#booking`;
        modalCta.onclick = () => {
          closeModal();
          const destInput = document.querySelector("#form-destination");
          if (destInput) destInput.value = location;
        };
      }
    };

    items.forEach((item) => {
      item.addEventListener("click", () => {
        const visibleItems = getVisibleItems();
        const clickedIndex = visibleItems.indexOf(item);
        showLightboxItem(clickedIndex !== -1 ? clickedIndex : 0);
        modal.classList.add("is-active");
        document.body.style.overflow = "hidden";
      });
    });

    const closeModal = () => {
      modal.classList.remove("is-active");
      document.body.style.overflow = "";
    };

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        showLightboxItem(currentLightboxIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        showLightboxItem(currentLightboxIndex + 1);
      });
    }

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-active")) return;
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowLeft") {
        showLightboxItem(currentLightboxIndex - 1);
      } else if (e.key === "ArrowRight") {
        showLightboxItem(currentLightboxIndex + 1);
      }
    });
  }

  /* ==================================================
     09. BOOKING FORM & DIRECT WHATSAPP / EMAIL
  ================================================== */

  function initializeBookingForm() {
    const form = document.querySelector("#expedition-form");
    const btnEmail = document.querySelector("#btn-submit-email");

    // Click handler for tour cards to pre-fill destination
    document.querySelectorAll(".expedition-link, .btn-secondary-teaser").forEach((link) => {
      link.addEventListener("click", () => {
        const tourName = link.dataset.tour;
        if (tourName) {
          const destInput = document.querySelector("#form-destination");
          if (destInput) {
            destInput.value = tourName;
          }
        }
      });
    });

    if (!form) return;

    // Submit via WhatsApp
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.querySelector("#form-name")?.value.trim() || "";
      const phone = document.querySelector("#form-phone")?.value.trim() || "";
      const email = document.querySelector("#form-email")?.value.trim() || "";
      const track = document.querySelector("#form-track")?.value || "";
      const destination = document.querySelector("#form-destination")?.value.trim() || "Not specified";
      const notes = document.querySelector("#form-notes")?.value.trim() || "None";

      const message = `Hello Vijay & Team VM Wild Expeditions,

I would like to enquire about an upcoming expedition departure:
• Name: ${name}
• WhatsApp / Phone: ${phone}
• Email: ${email}
• Photography Track: ${track}
• Destination / Dates: ${destination}
• Special Notes / Gear: ${notes}

Looking forward to hearing from you!`;

      const encoded = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/919087394546?text=${encoded}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });

    // Submit via Email
    if (btnEmail) {
      btnEmail.addEventListener("click", () => {
        if (form && !form.reportValidity()) return;

        const name = document.querySelector("#form-name")?.value.trim() || "";
        const phone = document.querySelector("#form-phone")?.value.trim() || "";
        const email = document.querySelector("#form-email")?.value.trim() || "";
        const track = document.querySelector("#form-track")?.value || "";
        const destination = document.querySelector("#form-destination")?.value.trim() || "Not specified";
        const notes = document.querySelector("#form-notes")?.value.trim() || "None";

        const subject = encodeURIComponent(`Expedition Enquiry — ${name} (${destination})`);
        const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nTrack: ${track}\nDestination / Dates: ${destination}\nNotes: ${notes}`);

        window.location.href = `mailto:admissions@vmwild.com?subject=${subject}&body=${body}`;
      });
    }
  }

  /* ==================================================
     10. MOBILE NAVIGATION TOGGLE & NAVBAR SCROLL
  ================================================== */

  function initializeNavbarScroll() {
    if (!navbar) return;
    const handleScroll = () => {
      // Add scrolled glass backdrop once scrolled 80px down
      if (window.scrollY > 80) {
        navbar.classList.add("is-scrolled");
      } else {
        navbar.classList.remove("is-scrolled");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
  }

  function initializeMobileNav() {
    if (!navToggle || !mobileNav) return;

    navToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      navToggle.classList.toggle("is-active", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        navToggle.classList.remove("is-active");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileNav.classList.contains("is-open")) {
        mobileNav.classList.remove("is-open");
        navToggle.classList.remove("is-active");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
  }

  /* ==================================================
     11. SMOOTH ANCHOR NAVIGATION, SCROLL SPY & HOME RESET
  ================================================== */

  function initializeSmoothNavScroll() {
    const navLinks = document.querySelectorAll(".nav-links .nav-link, .nav-links a");

    const updateNavActive = (activeHref) => {
      navLinks.forEach((link) => {
        if (link.getAttribute("href") === activeHref) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    };

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        if (!href || href === "#") return;

        e.preventDefault();

        // Clicking Home or Our World
        if (href === "#home") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          if (history.replaceState) {
            history.replaceState(null, null, window.location.pathname + window.location.search);
          }
          goToSlide(0);
          updateNavActive("#home");
          return;
        }

        // Clicking The Philosophy
        if (href === "#world") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          goToSlide(1);
          if (history.replaceState) history.replaceState(null, null, "#world");
          updateNavActive("#home");
          return;
        }

        // Other content sections
        const target = document.querySelector(href);
        if (target) {
          const navOffset = 64;
          const targetY = target.offsetTop - navOffset;
          window.scrollTo({ top: targetY, behavior: "smooth" });
          if (history.replaceState) history.replaceState(null, null, href);
          updateNavActive(href);
        }
      });
    });

    // Content sections for Scroll Spy (ordered bottom-to-top)
    const spySections = [
      { id: "#policy", el: document.querySelector("#policy") },
      { id: "#booking", el: document.querySelector("#booking") },
      { id: "#reviews", el: document.querySelector("#reviews") },
      { id: "#gallery", el: document.querySelector("#gallery") },
      { id: "#expeditions", el: document.querySelector("#expeditions") },
      { id: "#pillars", el: document.querySelector("#pillars") },
      { id: "#mentors", el: document.querySelector("#mentors") },
    ];

    window.addEventListener("scroll", () => {
      const scrollPos = window.scrollY;

      // 1. At or near top (Home intro slideshow)
      if (scrollPos <= 80) {
        if (window.location.hash && history.replaceState) {
          history.replaceState(null, null, window.location.pathname + window.location.search);
        }
        updateNavActive("#home");
        return;
      }

      // 2. Spy on sections below the hero
      for (const sec of spySections) {
        if (sec.el) {
          const rect = sec.el.getBoundingClientRect();
          if (rect.top <= 180) {
            updateNavActive(sec.id);
            break;
          }
        }
      }
    }, { passive: true });
  }

  /* ==================================================
     10. REVIEWS HORIZONTAL SCROLL TRACK
  ================================================== */

  function initializeReviewsScroll() {
    const track = document.querySelector("#reviews-track") || document.querySelector(".reviews-grid");
    const prevBtn = document.querySelector("#reviews-prev");
    const nextBtn = document.querySelector("#reviews-next");

    if (!track) return;

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -420, behavior: "smooth" });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: 420, behavior: "smooth" });
      });
    }

    // Allow horizontal wheel scroll across the reviews track
    track.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.shiftKey) {
        const maxScroll = track.scrollWidth - track.clientWidth;
        if ((e.deltaY > 0 && track.scrollLeft < maxScroll - 5) || (e.deltaY < 0 && track.scrollLeft > 5)) {
          e.preventDefault();
          track.scrollBy({ left: e.deltaY * 1.5, behavior: "auto" });
        }
      }
    }, { passive: false });
  }

  /* ==================================================
     12. INITIALIZE ALL MODULES
  ================================================== */

  initializeNavbarScroll();
  initializeSmoothNavScroll();
  initializeHeroParallax();
  initializeMobileNav();
  initializeExpeditionTabs();
  initializeGallery();
  initializeBookingForm();
  initializeReviewsScroll();

  startWebsite();
});
