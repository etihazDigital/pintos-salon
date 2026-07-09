/* ==========================================================================
   PINTO'S HAIR SPA & SALON — INTERACTIONS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* ------------------------------------------------------------------
     LENIS SMOOTH SCROLL
  ------------------------------------------------------------------ */
  let lenis;
  if (!reduceMotion) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* ------------------------------------------------------------------
     LUXURY LOADER
  ------------------------------------------------------------------ */
  const loader = document.getElementById('loader');
  const loaderProgress = document.getElementById('loaderProgress');
  const loaderLetters = document.querySelectorAll('.loader-word span');
  const loaderSub = document.querySelector('.loader-sub');

  const loadTl = gsap.timeline();
  loadTl
    .to(loaderLetters, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' })
    .to(loaderSub, { opacity: 1, duration: 0.5 }, '-=0.2')
    .to(loaderProgress, { width: '100%', duration: 1.1, ease: 'power2.inOut' }, '-=0.3')
    .to(loader, {
      yPercent: -100, duration: 0.9, ease: 'power4.inOut', delay: 0.2,
      onComplete: () => { loader.style.display = 'none'; playHeroIntro(); }
    });

  /* ------------------------------------------------------------------
     HERO INTRO ANIMATION
  ------------------------------------------------------------------ */
  function playHeroIntro() {
    const tl = gsap.timeline();
    tl.to('.hero-title .word', { yPercent: 0, duration: 1.1, stagger: 0.12, ease: 'power4.out' })
      .to('.hero .reveal-up', { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, '-=0.6')
      .to('.hero-content .eyebrow', { opacity: 1, y: 0, duration: 0.8 }, '-=1.4');
    gsap.to('.hero-bg img', { scale: 1, duration: 2.2, ease: 'power2.out' });
  }
  gsap.set('.hero-bg img', { scale: 1.15 });

  /* ------------------------------------------------------------------
     NAV: scroll state + burger menu
  ------------------------------------------------------------------ */
  const nav = document.getElementById('mainNav');
  ScrollTrigger.create({
    start: 'top -80',
    end: 99999,
    toggleClass: { targets: nav, className: 'scrolled' }
  });

  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    burger.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

  /* ------------------------------------------------------------------
     CURSOR GLOW + MAGNETIC DOT
  ------------------------------------------------------------------ */
  if (!reduceMotion && window.innerWidth > 900) {
    const glow = document.getElementById('cursorGlow');
    const dot = document.getElementById('cursorDot');
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let gx = mx, gy = my, dx = mx, dy = my;

    window.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });

    gsap.ticker.add(() => {
      gx += (mx - gx) * 0.08; gy += (my - gy) * 0.08;
      dx += (mx - dx) * 0.35; dy += (my - dy) * 0.35;
      glow.style.transform = `translate(${gx}px, ${gy}px)`;
      dot.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    document.querySelectorAll('a, button, .service-card, .masonry-item, input, select, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => dot.classList.add('hover'));
      el.addEventListener('mouseleave', () => dot.classList.remove('hover'));
    });

    /* magnetic buttons */
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const relX = e.clientX - r.left - r.width / 2;
        const relY = e.clientY - r.top - r.height / 2;
        gsap.to(btn, { x: relX * 0.35, y: relY * 0.5, duration: 0.4, ease: 'power2.out' });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' });
      });
    });
  }

  /* ------------------------------------------------------------------
     SCROLL REVEAL ANIMATIONS (fade up)
  ------------------------------------------------------------------ */
  document.querySelectorAll('.reveal-up').forEach((el) => {
    // hero handled separately by the intro timeline
    if (el.closest('.hero')) return;
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  /* stagger service + why cards a touch */
  gsap.utils.toArray('.services-grid .service-card').forEach((card, i) => {
    gsap.to(card, {
      opacity: 1, y: 0, duration: 0.9, delay: (i % 3) * 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 90%', once: true }
    });
  });

  /* ------------------------------------------------------------------
     GOLD THREAD DIVIDER — draw on scroll
  ------------------------------------------------------------------ */
  const threadPath = document.getElementById('threadPath');
  if (threadPath) {
    gsap.to(threadPath, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: { trigger: threadPath, start: 'top 95%', end: 'bottom 60%', scrub: 1 }
    });
  }

  /* ------------------------------------------------------------------
     PARALLAX — hero shapes + about image + stats bg
  ------------------------------------------------------------------ */
  gsap.utils.toArray('.floating-shape').forEach((shape, i) => {
    gsap.to(shape, {
      y: (i % 2 === 0 ? -60 : 60), ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
    });
  });

  gsap.to('.about-img img', {
    yPercent: -8, ease: 'none',
    scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: 1 }
  });

  /* ------------------------------------------------------------------
     ANIMATED COUNTERS
  ------------------------------------------------------------------ */
  document.querySelectorAll('.stat-number').forEach((el) => {
    const target = parseInt(el.dataset.count, 10);
    const counter = { val: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => {
        gsap.to(counter, {
          val: target, duration: 2.2, ease: 'power2.out',
          onUpdate: () => { el.textContent = Math.floor(counter.val).toLocaleString('en-IN'); }
        });
      }
    });
  });

  /* ------------------------------------------------------------------
     BEFORE / AFTER SLIDER
  ------------------------------------------------------------------ */
  const baSlider = document.getElementById('baSlider');
  const baAfter = document.getElementById('baAfter');
  const baHandle = document.getElementById('baHandle');

  function setBaPosition(percent) {
    percent = Math.max(2, Math.min(98, percent));
    baAfter.style.width = percent + '%';
    baHandle.style.left = percent + '%';
  }

  let baDragging = false;
  function baPointerMove(clientX) {
    const rect = baSlider.getBoundingClientRect();
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setBaPosition(percent);
  }
  baSlider.addEventListener('mousedown', (e) => { baDragging = true; baPointerMove(e.clientX); });
  window.addEventListener('mousemove', (e) => { if (baDragging) baPointerMove(e.clientX); });
  window.addEventListener('mouseup', () => baDragging = false);
  baSlider.addEventListener('touchstart', (e) => { baDragging = true; baPointerMove(e.touches[0].clientX); }, { passive: true });
  baSlider.addEventListener('touchmove', (e) => { if (baDragging) baPointerMove(e.touches[0].clientX); }, { passive: true });
  baSlider.addEventListener('touchend', () => baDragging = false);

  /* gentle auto-demo sweep on first view */
  ScrollTrigger.create({
    trigger: baSlider, start: 'top 80%', once: true,
    onEnter: () => {
      gsap.fromTo({ p: 50 }, { p: 50 }, {
        p: 62, duration: 1.1, yoyo: true, repeat: 1, ease: 'power1.inOut',
        onUpdate: function () { setBaPosition(this.targets()[0].p); }
      });
    }
  });

  /* ------------------------------------------------------------------
     MASONRY GALLERY LIGHTBOX
  ------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.masonry-item').forEach((item) => {
    item.addEventListener('click', () => {
      lightboxImg.src = item.dataset.full;
      lightboxImg.alt = item.querySelector('img').alt;
      lightbox.classList.add('open');
    });
  });
  function closeLightbox() { lightbox.classList.remove('open'); }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  /* ------------------------------------------------------------------
     SWIPER — TESTIMONIALS
  ------------------------------------------------------------------ */
  new Swiper('.testi-swiper', {
    loop: true,
    autoplay: { delay: 4200, disableOnInteraction: false },
    speed: 800,
    spaceBetween: 28,
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1100: { slidesPerView: 3 }
    }
  });

  /* ------------------------------------------------------------------
     BOOKING FORM
  ------------------------------------------------------------------ */
  const bookForm = document.getElementById('bookForm');
  const formSuccess = document.getElementById('formSuccess');
  bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formSuccess.classList.add('show');
    gsap.fromTo(formSuccess, { opacity: 0.4 }, { opacity: 1, duration: 0.6 });
    bookForm.reset();
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  });

  /* set min date = today */
  const dateInput = bookForm.querySelector('input[type="date"]');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

  /* ------------------------------------------------------------------
     REEL VIDEO FALLBACK — if the video source fails, show a static
     poster image instead so the section never looks broken.
  ------------------------------------------------------------------ */
  document.querySelectorAll('.reel-video').forEach((video) => {
    video.addEventListener('error', showPosterFallback, true);
    const src = video.querySelector('source');
    if (src) src.addEventListener('error', () => showPosterFallback({ target: video }));
    function showPosterFallback(e) {
      const v = e.target.closest ? e.target.closest('video') || video : video;
      const img = document.createElement('img');
      img.src = v.dataset.poster;
      img.alt = '';
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      v.replaceWith(img);
    }
  });

  /* ------------------------------------------------------------------
     FOOTER YEAR
  ------------------------------------------------------------------ */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* refresh ScrollTrigger once everything above the fold settles */
  window.addEventListener('load', () => ScrollTrigger.refresh());
});
