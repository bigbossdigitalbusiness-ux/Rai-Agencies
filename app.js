(() => {
  'use strict';

  /* ---------- Sticky Header ---------- */
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 12) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  }, { passive: true });

  /* ---------- Mobile Navigation Drawer ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    mobileDrawer?.classList.add('open');
    mobileDrawer?.setAttribute('aria-hidden', 'false');
    menuToggle?.setAttribute('aria-expanded', 'true');
    if (drawerBackdrop) drawerBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer?.classList.remove('open');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
    menuToggle?.setAttribute('aria-expanded', 'false');
    if (drawerBackdrop) drawerBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  menuToggle?.addEventListener('click', openDrawer);
  drawerClose?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  /* ---------- 100% Width 3-Image Hero Slider ---------- */
  const heroSlider = document.getElementById('hero-slider');
  const heroSlides = document.getElementById('hero-slides');
  const heroPrev = document.getElementById('hero-prev');
  const heroNext = document.getElementById('hero-next');
  const heroDots = Array.from(document.querySelectorAll('.slider-dot'));
  const totalSlides = heroDots.length;
  let currentSlide = 0;
  let sliderTimer = null;
  let touchStartX = 0;

  function goToSlide(index) {
    currentSlide = (index + totalSlides) % totalSlides;
    if (heroSlides) {
      heroSlides.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    heroDots.forEach((dot, i) => {
      const active = i === currentSlide;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    sliderTimer = window.setInterval(() => goToSlide(currentSlide + 1), 4500);
  }

  function stopAutoSlide() {
    if (sliderTimer !== null) {
      window.clearInterval(sliderTimer);
      sliderTimer = null;
    }
  }

  heroPrev?.addEventListener('click', () => {
    goToSlide(currentSlide - 1);
    startAutoSlide();
  });

  heroNext?.addEventListener('click', () => {
    goToSlide(currentSlide + 1);
    startAutoSlide();
  });

  heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.slide || 0);
      goToSlide(idx);
      startAutoSlide();
    });
  });

  heroSlider?.addEventListener('mouseenter', stopAutoSlide);
  heroSlider?.addEventListener('mouseleave', startAutoSlide);

  heroSlider?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
    stopAutoSlide();
  }, { passive: true });

  heroSlider?.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 40) {
      goToSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
    }
    startAutoSlide();
  }, { passive: true });

  startAutoSlide();

  /* ---------- Scroll Reveal & Stat Counters ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  const statValues = document.querySelectorAll('.stat-value[data-count]');
  let statsAnimated = false;

  function animateCounters() {
    if (statsAnimated) return;
    statsAnimated = true;
    statValues.forEach((el) => {
      const target = Number(el.dataset.count || 0);
      const duration = 900;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = String(Math.round(target * progress));
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.classList.contains('intro-stats')) {
            animateCounters();
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
    animateCounters();
  }

  /* ---------- EV Scooter Filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const modelCards = document.querySelectorAll('.model-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      modelCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-card', !match);
      });
    });
  });

  /* ---------- Model Specs Modal & Quick Book ---------- */
  const specsModal = document.getElementById('specs-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalBrand = document.getElementById('modal-brand');
  const modalTitle = document.getElementById('modal-title');
  const modalRange = document.getElementById('modal-range');
  const modalCharge = document.getElementById('modal-charge');
  const modalSpeed = document.getElementById('modal-speed');
  const modalFeatures = document.getElementById('modal-features');
  const modalBookBtn = document.getElementById('modal-book-btn');
  const modelSelect = document.getElementById('cust-model');

  let activeModelName = '';

  function openSpecsModal(btn) {
    activeModelName = btn.dataset.title || '';
    if (modalImg) {
      modalImg.src = btn.dataset.image || '';
      modalImg.alt = activeModelName;
    }
    if (modalBrand) modalBrand.textContent = btn.dataset.brand || '';
    if (modalTitle) modalTitle.textContent = activeModelName;
    if (modalRange) modalRange.textContent = btn.dataset.range || '';
    if (modalCharge) modalCharge.textContent = btn.dataset.charge || '';
    if (modalSpeed) modalSpeed.textContent = btn.dataset.speed || '';
    if (modalFeatures) modalFeatures.textContent = btn.dataset.features || '';
    if (specsModal) specsModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeSpecsModal() {
    if (specsModal) specsModal.hidden = true;
    document.body.style.overflow = '';
  }

  function jumpToBooking(modelName) {
    if (modelSelect) {
      const option = Array.from(modelSelect.options).find((o) =>
        o.value.toLowerCase().includes(modelName.toLowerCase().split(' ')[0]) ||
        o.value === modelName
      );
      if (option) modelSelect.value = option.value;
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  document.querySelectorAll('.view-specs-btn').forEach((btn) => {
    btn.addEventListener('click', () => openSpecsModal(btn));
  });

  document.querySelectorAll('.book-model-btn').forEach((btn) => {
    btn.addEventListener('click', () => jumpToBooking(btn.dataset.model || ''));
  });

  modalClose?.addEventListener('click', closeSpecsModal);
  specsModal?.addEventListener('click', (e) => {
    if (e.target === specsModal) closeSpecsModal();
  });

  modalBookBtn?.addEventListener('click', () => {
    closeSpecsModal();
    jumpToBooking(activeModelName);
  });

  /* ---------- Petrol vs. EV Savings Calculator ---------- */
  const kmRange = document.getElementById('daily-km-range');
  const kmOutput = document.getElementById('daily-km-output');
  const yearlySavingsEl = document.getElementById('yearly-savings');
  const monthlySavingsEl = document.getElementById('monthly-savings');
  const co2SavedEl = document.getElementById('co2-saved');

  function updateSavings() {
    const km = Number(kmRange?.value || 30);
    // Petrol (~₹2.30/km at ₹105/L & 45 km/L) vs EV (~₹0.20/km) => ₹2.10/km saved
    const dailySaved = km * 2.1;
    const yearly = Math.round(dailySaved * 365);
    const monthly = Math.round(yearly / 12);
    const co2 = Math.round(km * 365 * 0.045);

    if (kmOutput) kmOutput.textContent = `${km} km / day`;
    if (yearlySavingsEl) yearlySavingsEl.textContent = `₹${yearly.toLocaleString('en-IN')}`;
    if (monthlySavingsEl) monthlySavingsEl.textContent = `₹${monthly.toLocaleString('en-IN')}`;
    if (co2SavedEl) co2SavedEl.textContent = `${co2.toLocaleString('en-IN')} kg`;
  }

  kmRange?.addEventListener('input', updateSavings);
  updateSavings();

  /* ---------- Gallery Lightbox ---------- */
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let activeGalleryIndex = 0;

  function showLightbox(index) {
    activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeGalleryIndex];
    if (lightboxImg) {
      lightboxImg.src = item.dataset.src || '';
      lightboxImg.alt = item.dataset.caption || 'Showroom photo';
    }
    if (lightboxCaption) lightboxCaption.textContent = item.dataset.caption || '';
    if (lightbox) lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener('click', () => showLightbox(idx));
  });

  lightboxPrev?.addEventListener('click', () => showLightbox(activeGalleryIndex - 1));
  lightboxNext?.addEventListener('click', () => showLightbox(activeGalleryIndex + 1));
  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* ---------- Keyboard Shortcuts for Modals ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeSpecsModal();
      closeLightbox();
    } else if (lightbox && !lightbox.hidden) {
      if (e.key === 'ArrowLeft') showLightbox(activeGalleryIndex - 1);
      if (e.key === 'ArrowRight') showLightbox(activeGalleryIndex + 1);
    }
  });

  /* ---------- Enquiry Form Submission ---------- */
  const enquiryForm = document.getElementById('enquiry-form');
  const formFeedback = document.getElementById('form-feedback');

  enquiryForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cust-name')?.value.trim() || '';
    const phone = document.getElementById('cust-phone')?.value.trim() || '';
    const model = modelSelect?.value || 'EV Scooter';
    const message = document.getElementById('cust-message')?.value.trim() || '';

    if (name.length < 2 || phone.replace(/\D/g, '').length < 10) {
      if (formFeedback) {
        formFeedback.hidden = false;
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Please enter your full name and a valid 10-digit mobile number.';
      }
      return;
    }

    if (formFeedback) {
      formFeedback.hidden = false;
      formFeedback.className = 'form-feedback success';
      const waText = encodeURIComponent(
        `Hello Rai Agencies, I am ${name} (${phone}). I want to book a test ride / enquire about ${model}. ${message}`
      );
      formFeedback.innerHTML = `Thank you, <strong>${name}</strong>! Your request for <strong>${model}</strong> is noted. Call <a href="tel:+919874043748" style="text-decoration:underline;">098740 43748</a> or <a href="https://wa.me/919874043748?text=${waText}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">send directly on WhatsApp</a> for instant confirmation.`;
    }
    enquiryForm.reset();
  });

  /* ---------- Footer Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
