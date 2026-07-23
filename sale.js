/* ===== SALE PAGE — Full-Screen Parallax + Premium Interactions ===== */
(function () {
  'use strict';

  // ==================== PARALLAX ON MOUSE MOVE ====================
  const heroSection = document.getElementById('heroSection');
  const layerBg = document.getElementById('layerBg');
  const layerMid = document.getElementById('layerMid');
  const layerFg = document.getElementById('layerFg');

  if (heroSection) {
    let mouseX = 0, mouseY = 0;
    let currentBgX = 0, currentBgY = 0;
    let currentMidX = 0, currentMidY = 0;

    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) / rect.width - 0.5;
      mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    });

    function animateParallax() {
      const targetBgX = -mouseX * 20;
      const targetBgY = -mouseY * 15;
      currentBgX += (targetBgX - currentBgX) * 0.06;
      currentBgY += (targetBgY - currentBgY) * 0.06;

      const targetMidX = mouseX * 30;
      const targetMidY = mouseY * 20;
      currentMidX += (targetMidX - currentMidX) * 0.06;
      currentMidY += (targetMidY - currentMidY) * 0.06;

      if (layerBg) {
        layerBg.style.transform = `translate(${currentBgX}px, ${currentBgY}px)`;
      }
      if (layerMid) {
        layerMid.style.transform = `translate(${currentMidX}px, ${currentMidY}px)`;
      }

      requestAnimationFrame(animateParallax);
    }
    animateParallax();
  }

  // ==================== FIXED HEADER — Scroll effect ====================
  const header = document.getElementById('siteHeader');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ==================== SCROLL SECTION COUNTER ====================
  const slideNum = document.getElementById('slideNum');
  const sections = document.querySelectorAll('.section');

  if (slideNum && sections.length > 0) {
    const updateCounter = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;
      let current = 1;
      sections.forEach((section, i) => {
        if (scrollPos >= section.offsetTop) {
          current = i + 1;
        }
      });
      slideNum.textContent = String(Math.min(current, sections.length)).padStart(2, '0');
    };

    const totalEl = document.querySelector('.slide-counter .total');
    if (totalEl) {
      totalEl.textContent = String(sections.length).padStart(2, '0');
    }

    window.addEventListener('scroll', updateCounter, { passive: true });
    updateCounter();
  }

  // ==================== SCROLL-REVEAL ANIMATIONS ====================
  const revealElements = document.querySelectorAll('[data-reveal]');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.revealDelay || 0;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach((el) => {
      const parent = el.parentElement;
      const siblings = parent.querySelectorAll('[data-reveal]');
      const index = Array.from(siblings).indexOf(el);
      el.dataset.revealDelay = index * 120;
      revealObserver.observe(el);
    });
  }

  // ==================== SMOOTH SCROLL NAVIGATION ====================
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      // Close mobile menu if open
      const menu = document.getElementById('headerMenu');
      const toggle = document.getElementById('menuToggle');
      if (menu && menu.classList.contains('open')) {
        menu.classList.remove('open');
        toggle?.classList.remove('active');
      }
    });
  });

  // ==================== MOBILE HAMBURGER MENU ====================
  const menuToggle = document.getElementById('menuToggle');
  const headerMenu = document.getElementById('headerMenu');
  if (menuToggle && headerMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      headerMenu.classList.toggle('open');
    });
    // Close on resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 767) {
        menuToggle.classList.remove('active');
        headerMenu.classList.remove('open');
      }
    });
  }

  // ==================== FAQ ACCORDION ====================
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // ==================== HIDE SCROLL INDICATOR ON SCROLL ====================
  const scrollIndicator = document.querySelector('.scroll-indicator');
  const slideCounter = document.querySelector('.slide-counter');
  
  if (scrollIndicator) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 200) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
      } else {
        scrollIndicator.style.opacity = '';
        scrollIndicator.style.pointerEvents = '';
      }
      if (slideCounter) {
        slideCounter.style.position = window.scrollY > window.innerHeight ? 'fixed' : 'absolute';
      }
    }, { passive: true });
  }

  // ==================== SECTION BG PARALLAX ON SCROLL ====================
  const sectionBgs = document.querySelectorAll('.section-bg');
  if (sectionBgs.length > 0) {
    let ticking = false;
    function updateSectionParallax() {
      const scrollY = window.scrollY;
      const viewH = window.innerHeight;
      sectionBgs.forEach(bg => {
        const section = bg.parentElement;
        const rect = section.getBoundingClientRect();
        // Only process sections near the viewport
        if (rect.bottom < -200 || rect.top > viewH + 200) return;
        // Calculate how far through this section the user has scrolled
        const progress = (viewH - rect.top) / (viewH + rect.height);
        // Move background at 30% of scroll speed — subtle parallax
        const offset = (progress - 0.5) * 60;
        bg.style.transform = `translateY(${offset}px)`;
      });
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateSectionParallax);
        ticking = true;
      }
    }, { passive: true });
    updateSectionParallax();
  }

  // ==================== CTA PARTICLE SYSTEM ====================
  const ctaCanvas = document.getElementById('ctaParticles');
  if (ctaCanvas) {
    const ctx = ctaCanvas.getContext('2d');
    let particles = [];
    const PARTICLE_COUNT = 50;

    function resizeCtaCanvas() {
      const section = ctaCanvas.parentElement;
      ctaCanvas.width = section.offsetWidth;
      ctaCanvas.height = section.offsetHeight;
    }

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * ctaCanvas.width;
        this.y = Math.random() * ctaCanvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
        this.pulsePhase = Math.random() * Math.PI * 2;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.pulsePhase += this.pulseSpeed;
        
        if (this.x < -10) this.x = ctaCanvas.width + 10;
        if (this.x > ctaCanvas.width + 10) this.x = -10;
        if (this.y < -10) this.y = ctaCanvas.height + 10;
        if (this.y > ctaCanvas.height + 10) this.y = -10;
      }
      draw() {
        const pulse = Math.sin(this.pulsePhase) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 107, 53, ${this.opacity * pulse})`;
        ctx.fill();
      }
    }

    function initCtaParticles() {
      resizeCtaCanvas();
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
      }
    }

    function drawConnections() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const opacity = (1 - dist / 120) * 0.08;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 107, 53, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }

    let ctaAnimating = false;
    function animateCtaParticles() {
      if (!ctaAnimating) return;
      ctx.clearRect(0, 0, ctaCanvas.width, ctaCanvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      drawConnections();
      requestAnimationFrame(animateCtaParticles);
    }

    // Only animate when CTA section is visible
    const ctaObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          ctaAnimating = true;
          animateCtaParticles();
        } else {
          ctaAnimating = false;
        }
      });
    }, { threshold: 0.1 });

    initCtaParticles();
    ctaObserver.observe(ctaCanvas.parentElement);
    window.addEventListener('resize', resizeCtaCanvas);
  }

  // ==================== ANIMATED NUMBER COUNTER ====================
  const counterElements = document.querySelectorAll('.stat-num[data-count]');
  if (counterElements.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.dataset.count);
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
          const duration = 1500;
          const startTime = performance.now();
          
          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;
            
            if (target % 1 !== 0) {
              el.textContent = prefix + current.toFixed(1) + suffix;
            } else {
              el.textContent = prefix + Math.round(current) + suffix;
            }
            
            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            }
          }
          requestAnimationFrame(updateCounter);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counterElements.forEach(el => counterObserver.observe(el));
  }

  // ==================== MAGNETIC BUTTON EFFECT ====================
  const ctaBtn = document.getElementById('ctaBtn');
  if (ctaBtn) {
    ctaBtn.addEventListener('mousemove', (e) => {
      const rect = ctaBtn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      ctaBtn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.03)`;
    });
    ctaBtn.addEventListener('mouseleave', () => {
      ctaBtn.style.transform = '';
    });
  }

  // ==================== 3D CAROUSEL ====================
  const carouselStack = document.getElementById('carouselStack');
  if (carouselStack) {
    const cards = carouselStack.querySelectorAll('.carousel-card');
    const dots = document.querySelectorAll('#carouselDots .dot');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const bgImg = document.getElementById('carouselBgImg');
    const titleEl = document.getElementById('carouselTitle');
    const descEl = document.getElementById('carouselDesc');
    const totalCards = cards.length;
    let currentIndex = 0;
    let autoSlideTimer = null;

    // Slide data — pulled from data attributes
    const slideData = Array.from(cards).map(card => ({
      label: card.dataset.label || '',
      desc: card.dataset.desc || '',
      imgSrc: card.querySelector('img')?.src || ''
    }));

    function updateCarousel(index) {
      currentIndex = ((index % totalCards) + totalCards) % totalCards;

      cards.forEach((card, i) => {
        // Calculate position relative to current
        let diff = i - currentIndex;
        // Wrap around
        if (diff > Math.floor(totalCards / 2)) diff -= totalCards;
        if (diff < -Math.floor(totalCards / 2)) diff += totalCards;

        if (diff === 0) card.setAttribute('data-pos', '0');
        else if (diff === 1) card.setAttribute('data-pos', '1');
        else if (diff === 2) card.setAttribute('data-pos', '2');
        else if (diff === -1) card.setAttribute('data-pos', '-1');
        else if (diff === -2) card.setAttribute('data-pos', '-2');
        else card.setAttribute('data-pos', 'hidden');
      });

      // Update dots
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });

      // Update background image with crossfade
      if (bgImg && slideData[currentIndex]) {
        bgImg.style.opacity = '0.3';
        setTimeout(() => {
          bgImg.src = slideData[currentIndex].imgSrc;
          bgImg.style.opacity = '1';
        }, 300);
      }

      // Update text content
      if (titleEl && slideData[currentIndex]) {
        const label = slideData[currentIndex].label;
        titleEl.style.opacity = '0';
        titleEl.style.transform = 'translateY(10px)';
        setTimeout(() => {
          titleEl.textContent = label;
          titleEl.style.opacity = '1';
          titleEl.style.transform = 'translateY(0)';
        }, 250);
      }

      if (descEl && slideData[currentIndex]) {
        descEl.style.opacity = '0';
        setTimeout(() => {
          descEl.textContent = slideData[currentIndex].desc;
          descEl.style.opacity = '1';
        }, 250);
      }
    }

    function nextSlide() {
      updateCarousel(currentIndex + 1);
    }

    function prevSlide() {
      updateCarousel(currentIndex - 1);
    }

    function startAutoSlide() {
      stopAutoSlide();
      autoSlideTimer = setTimeout(() => {
        autoSlideTimer = setInterval(nextSlide, 4000);
      }, 4000);
    }

    function stopAutoSlide() {
      if (autoSlideTimer) {
        clearTimeout(autoSlideTimer);
        clearInterval(autoSlideTimer);
        autoSlideTimer = null;
      }
    }

    // Button click
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoSlide(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoSlide(); });

    // Dot click
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { updateCarousel(i); startAutoSlide(); });
    });

    // Card click — go to that card
    cards.forEach((card, i) => {
      card.addEventListener('click', () => {
        if (i !== currentIndex) {
          updateCarousel(i);
          startAutoSlide();
        }
      });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { nextSlide(); startAutoSlide(); }
      if (e.key === 'ArrowLeft') { prevSlide(); startAutoSlide(); }
    });

    // Touch swipe support
    let touchStartX = 0;
    carouselStack.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoSlide();
    }, { passive: true });
    carouselStack.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 50) {
        if (diff < 0) nextSlide();
        else prevSlide();
      }
      startAutoSlide();
    }, { passive: true });

    // Pause on hover
    carouselStack.addEventListener('mouseenter', stopAutoSlide);
    carouselStack.addEventListener('mouseleave', startAutoSlide);

    // Initialize
    updateCarousel(0);
    startAutoSlide();
  }

  // ==================== TILT EFFECT ON FEATURE CARDS ====================
  document.querySelectorAll('.feature-card, .price-card, .testimonial-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(0)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ==================== LIGHTBOX ====================
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrevBtn = document.getElementById('lightboxPrev');
  const lightboxNextBtn = document.getElementById('lightboxNext');

  if (lightboxOverlay && lightboxImg) {
    let lightboxImages = []; // Array of { src, caption, el }
    let lightboxIndex = 0;
    let isSwitching = false;

    // Collect all lightbox-worthy images with element references
    function buildLightboxGallery() {
      lightboxImages = [];
      // Feature section images
      document.querySelectorAll('.feature-img-wrap img').forEach(img => {
        const card = img.closest('.feature-card');
        const caption = card ? (card.querySelector('h3')?.textContent || '') : '';
        lightboxImages.push({ src: img.src, caption, el: img });
      });
      // Carousel images
      document.querySelectorAll('.carousel-card img').forEach(img => {
        const card = img.closest('.carousel-card');
        const caption = card ? (card.querySelector('.card-title')?.textContent || '') : '';
        lightboxImages.push({ src: img.src, caption, el: img });
      });
    }
    buildLightboxGallery();

    function openLightbox(imgElement) {
      buildLightboxGallery();
      // Find index by matching the exact DOM element
      const idx = lightboxImages.findIndex(item => item.el === imgElement);
      lightboxIndex = idx >= 0 ? idx : 0;
      showLightboxImage(false);
      lightboxOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightboxOverlay.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => {
        lightboxImg.src = '';
        lightboxImg.classList.remove('switching');
      }, 450);
    }

    function showLightboxImage(animate) {
      const item = lightboxImages[lightboxIndex];
      if (!item) return;

      if (animate) {
        isSwitching = true;
        lightboxImg.classList.add('switching');
        setTimeout(() => {
          lightboxImg.src = item.src;
          lightboxImg.alt = item.caption;
          lightboxCaption.textContent = item.caption;
          lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
          lightboxImg.classList.remove('switching');
          isSwitching = false;
        }, 200);
      } else {
        lightboxImg.src = item.src;
        lightboxImg.alt = item.caption;
        lightboxCaption.textContent = item.caption;
        lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
      }
    }

    function lightboxGoNext() {
      if (isSwitching || lightboxImages.length <= 1) return;
      lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
      showLightboxImage(true);
    }

    function lightboxGoPrev() {
      if (isSwitching || lightboxImages.length <= 1) return;
      lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
      showLightboxImage(true);
    }

    // Click handlers — feature images
    document.querySelectorAll('.feature-img-wrap').forEach(wrap => {
      wrap.addEventListener('click', (e) => {
        e.stopPropagation();
        const img = wrap.querySelector('img');
        if (!img) return;
        openLightbox(img);
      });
    });

    // Click handlers — carousel active card
    document.querySelectorAll('.carousel-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (card.getAttribute('data-pos') !== '0') return;
        e.stopPropagation();
        const img = card.querySelector('img');
        if (!img) return;
        openLightbox(img);
      });
    });

    // Close
    lightboxClose.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLightbox();
    });
    lightboxOverlay.addEventListener('click', (e) => {
      if (e.target === lightboxOverlay) {
        closeLightbox();
      }
    });

    // Navigation arrows
    lightboxPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      lightboxGoPrev();
    });
    lightboxNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      lightboxGoNext();
    });

    // Keyboard
    document.addEventListener('keydown', (e) => {
      if (!lightboxOverlay.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') lightboxGoNext();
      if (e.key === 'ArrowLeft') lightboxGoPrev();
    });

    // Touch swipe inside lightbox
    let lbTouchStartX = 0;
    lightboxOverlay.addEventListener('touchstart', (e) => {
      lbTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    lightboxOverlay.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - lbTouchStartX;
      if (Math.abs(diff) > 60) {
        if (diff < 0) lightboxGoNext();
        else lightboxGoPrev();
      }
    }, { passive: true });
  }

  // ==================== UNIVERSAL MOUSE SPOTLIGHT EFFECT ====================
  const spotlightTargets = '.price-card, .testimonial-card, .faq-item, .feature-card, .btn-price, .hero-cta-btn, .header-cta, .cta-big-btn';
  document.querySelectorAll(spotlightTargets).forEach((el) => {
    const glow = document.createElement('div');
    glow.className = 'spotlight-glow';
    el.appendChild(glow);

    let bounds;

    el.addEventListener('mouseenter', () => {
      bounds = el.getBoundingClientRect();
      glow.style.opacity = '1';
    });

    el.addEventListener('mousemove', (e) => {
      if (!bounds) bounds = el.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const y = e.clientY - bounds.top;
      glow.style.setProperty('--mouse-x', `${x}px`);
      glow.style.setProperty('--mouse-y', `${y}px`);
    });

    el.addEventListener('mouseleave', () => {
      glow.style.opacity = '0';
    });
  });

})();
