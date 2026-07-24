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

  // ==================== SCROLL PROGRESS BAR ====================
  const progressBar = document.getElementById('scrollProgressBar');

  function handleScrollProgress() {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const progress = (window.scrollY / totalHeight) * 100;
      if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
  }

  window.addEventListener('scroll', handleScrollProgress, { passive: true });
  handleScrollProgress();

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

  // ==================== I18N MULTI-LANGUAGE SYSTEM ====================
  const I18N = {
    vi: {
      navFeatures: 'Tính năng', navPricing: 'Bảng giá', navFaq: 'FAQ', btnStart: 'Bắt đầu',
      heroSubtitle: 'Xây dựng thói quen. Làm chủ cuộc sống.', heroCta: 'Bắt đầu miễn phí →',
      scrollDown: 'cuộn xuống',
      sectionTag: '✨ Giao diện premium',
      carouselTitle: 'Dashboard trực quan',
      carouselDesc: 'Theo dõi thói quen hàng ngày, nhìn một cái biết ngay tiến trình cả tháng. Dark mode mặc định.',
      statUptimeLabel: 'Uptime', statPageLoadLabel: 'Tải trang', statDevicesLabel: 'Thiết bị',
      carouselExplore: 'Khám phá',
      cardTitleDashboard: 'Dashboard', cardDescDashboard: 'Theo dõi thói quen hàng ngày, nhìn một cái biết ngay tiến trình cả tháng. Dark mode mặc định.',
      cardTitleStreak: 'Streak', cardDescStreak: 'Chuỗi ngày liên tiếp, confetti khi hoàn thành 100%. Bảng xếp hạng cộng đồng tạo động lực mỗi ngày.',
      cardTitleCustom: 'Tùy chỉnh', cardDescCustom: 'Thêm emoji, đặt mục tiêu, chỉnh sửa tần suất — mọi thứ chỉ vài click.',
      cardTitleActive: 'Hoạt động', cardDescActive: 'Giao diện khi đang sử dụng — mượt mà, responsive, tối ưu cho mọi thiết bị.',
      cardTitleAuth: 'Đăng nhập', cardDescAuth: 'Đăng nhập bảo mật với Google. Một click — vào ngay, không cần nhớ mật khẩu.',
      featuresTitle: 'Tất cả công cụ bạn cần',
      feat1Title: 'Bảng theo dõi trực quan', feat1Desc: 'Check thói quen hàng ngày, nhìn một cái biết ngay tiến trình cả tháng.',
      feat2Title: 'Streak & Gamification', feat2Desc: 'Chuỗi ngày liên tiếp, confetti khi hoàn thành 100%, hệ thống động lực.',
      feat3Title: 'Tùy chỉnh dễ dàng', feat3Desc: 'Thêm emoji, đặt mục tiêu, chỉnh sửa — mọi thứ chỉ vài click.',
      howTitle: 'Đơn giản chỉ 3 bước',
      step1Title: 'Tạo thói quen', step1Desc: 'Đặt tên, chọn tần suất, thêm emoji. Xong trong 10 giây.',
      step2Title: 'Check-in hàng ngày', step2Desc: 'Một click — done. Streak tự động tăng, confetti bay ra khi đạt 100%.',
      step3Title: 'Xem tiến trình', step3Desc: 'Heatmap, biểu đồ, streak — thấy rõ sự tiến bộ từng ngày.',
      pricingTitle: 'Đầu tư cho bản thân',
      planFreeDesc: '/ mãi mãi',
      planFreeFeat1: '✓ Tối đa 3 thói quen', planFreeFeat2: '✓ Streak tracking 🔥', planFreeFeat3: '✓ Đồng bộ đa thiết bị', planFreeFeat4: '✗ Heatmap', planFreeFeat5: '✗ Biểu đồ thống kê',
      btnFree: 'Bắt đầu miễn phí',
      pricePopular: '🔥 Phổ biến', planPremDesc: '/ tháng',
      planPremFeat1: '✓ Không giới hạn thói quen', planPremFeat2: '✓ Heatmap hoạt động', planPremFeat3: '✓ Ghi chú hàng ngày', planPremFeat4: '✓ Biểu đồ thống kê', planPremFeat5: '✓ Đồng bộ realtime',
      btnPrem: 'Nâng cấp ngay',
      priceGold: '👑 Tiết kiệm 67%', planYearlyDesc: '/ năm (~33K/tháng)',
      planYearlyFeat1: '✓ Tất cả tính năng Premium', planYearlyFeat2: '✓ Tiết kiệm 789.000₫', planYearlyFeat3: '✓ Ưu tiên hỗ trợ', planYearlyFeat4: '✓ Tính năng mới sớm nhất',
      btnYearly: 'Chọn gói năm',
      testiTitle: 'Người dùng nói gì',
      testi1Text: '"Dùng được 2 tháng, không bỏ ngày nào. Streak tracking khiến mình không muốn break chuỗi."', testi1Tag: '30 ngày streak 🔥',
      testi2Text: '"Giao diện đẹp, dark mode dễ chịu. Heatmap nhìn cực motivate luôn."', testi2Tag: 'Premium user',
      testi3Text: '"Sync giữa điện thoại và laptop mượt. Không cần lo mất data."', testi3Tag: '5 habits daily',
      faqTitle: 'Câu hỏi thường gặp',
      faqQ1: 'Dữ liệu có bị mất khi đổi thiết bị không?', faqA1: 'Không. Tất cả dữ liệu được lưu trên đám mây. Đăng nhập cùng tài khoản trên thiết bị mới → dữ liệu tự động đồng bộ.',
      faqQ2: 'Trial hết hạn, dữ liệu có bị xóa không?', faqA2: 'Không. Dữ liệu vẫn giữ nguyên. Bạn chỉ bị giới hạn tính năng. Nâng cấp Premium để mở khóa lại.',
      faqQ3: 'Thanh toán như thế nào?', faqA3: 'Thanh toán qua QR VietinBank. Hỗ trợ tất cả ngân hàng Việt Nam. Hệ thống tự động kích hoạt trong vài giây.',
      faqQ4: 'Có thể dùng trên bao nhiêu thiết bị?', faqA4: 'Không giới hạn. Điện thoại, máy tính, tablet — đăng nhập cùng tài khoản là xong.',
      ctaHeadline: 'Sẵn sàng thay đổi?', ctaSub: '14 ngày dùng thử Premium hoàn toàn miễn phí. Không cần thẻ tín dụng.', ctaBtn: 'Bắt đầu ngay',
      // start.html
      btnBackHomeText: 'Quay lại trang chủ', startPill: '🎯 Chọn phương thức trải nghiệm',
      startTitle: 'Sẵn sàng nâng tầm thói quen của bạn', startSub: 'Lựa chọn 1 trong 3 phương thức bên dưới để bắt đầu sử dụng Habit Mastery ngay lập tức trên thiết bị của bạn.',
      cardWebBadge: '🚀 Nhanh nhất — Không cần cài đặt', cardWebTitle: 'Dùng Trực Tiếp Trên Web', cardWebDesc: 'Chạy trực tiếp trên trình duyệt Chrome, Edge, Safari, Firefox. Không tốn dung lượng ổ cứng, đồng bộ đám mây tức thì.',
      cardWebF1: 'Truy cập tức thì mọi lúc mọi nơi', cardWebF2: 'Không cần cài đặt, không lo vi-rút', cardWebF3: 'Tự động cập nhật phiên bản mới nhất', cardWebBtn: 'Mở bản Web Ngay →',
      cardWinBadge: '⚡ Tối ưu Windows — Chạy độc lập', cardWinTitle: 'Tải App Cho Máy Tính Windows', cardWinDesc: 'Ứng dụng Desktop (.exe) chuyên nghiệp. Khởi động cùng Windows, chạy mượt mà không cần mở trình duyệt.',
      cardWinF1: 'Giao diện mượt hơn, phản hồi tức thì', cardWinF2: 'Khởi động nhanh cùng hệ thống', cardWinF3: 'Hỗ trợ gõ tiếng Việt Telex tự động', cardWinBtn: 'Tải File Cài Đặt (.EXE)',
      cardMobileBadge: '📱 Mọi lúc mọi nơi — Web App (PWA)', cardMobileTitle: 'Cài Đặt Trên Điện Thoại (iOS & Android)', cardMobileDesc: 'Trải nghiệm như ứng dụng native từ App Store/Google Play mà không cần tải qua cửa hàng ứng dụng.',
      cardMobileF1: 'Thêm vào màn hình chính (Add to Home Screen)', cardMobileF2: 'Hoạt động mượt trên cả iPhone & Android', cardMobileF3: 'Icon ứng dụng riêng biệt ngoài màn hình', cardMobileBtn: 'Xem Hướng Dẫn Cài PWA',
    },
    zh: {
      navFeatures: '功能特点', navPricing: '价格方案', navFaq: '常见问题', btnStart: '立即开始',
      heroSubtitle: '培养习惯，主宰生活。', heroCta: '免费开始 →',
      scrollDown: '向下滚动',
      sectionTag: '✨ 高级界面',
      carouselTitle: '直观仪表板',
      carouselDesc: '追踪每日习惯，一目了然整月进度。默认支持深色模式。',
      statUptimeLabel: '在线率', statPageLoadLabel: '加载时间', statDevicesLabel: '支持设备',
      carouselExplore: '立即探索',
      cardTitleDashboard: '仪表板', cardDescDashboard: '追踪每日习惯，一目了然整月进度。默认支持深色模式。',
      cardTitleStreak: '连续打卡', cardDescStreak: '连续打卡天数，100%完成时触发彩带特效。社区排行榜每日激励。',
      cardTitleCustom: '自定义', cardDescCustom: '添加表情符号，设定目标，调整频率 — 只需点击几下。',
      cardTitleActive: '实时体验', cardDescActive: '流畅的使用界面 — 响应迅速，针对所有设备进行了优化。',
      cardTitleAuth: '安全登录', cardDescAuth: '使用 Google 安全登录。一键进入，无需记住密码。',
      featuresTitle: '您所需的一切工具',
      feat1Title: '直观追踪板', feat1Desc: '打卡每日习惯，轻松掌握整月进度。',
      feat2Title: '连续打卡与游戏化', feat2Desc: '连续打卡追踪，100%完成彩带动画，全方位动力系统。',
      feat3Title: '轻松自定义', feat3Desc: '添加 Emoji、设定目标、自定义频率，几秒内即可搞定。',
      howTitle: '只需简单 3 步',
      step1Title: '创建习惯', step1Desc: '输入名称，选择频率，添加表情符号。10 秒内完成。',
      step2Title: '每日打卡', step2Desc: '点击一下 — 完成。自动增加连续打卡天数，达到100%出现彩带。',
      step3Title: '查看进度', step3Desc: '热力图、分析图表、打卡记录 — 见证每一天的进步。',
      pricingTitle: '投资未来的自己',
      planFreeDesc: '/ 永久免费',
      planFreeFeat1: '✓ 最多 3 个习惯', planFreeFeat2: '✓ 连续打卡追踪 🔥', planFreeFeat3: '✓ 多设备云同步', planFreeFeat4: '✗ 活动热力图', planFreeFeat5: '✗ 统计分析图表',
      btnFree: '免费开始使用',
      pricePopular: '🔥 热门推荐', planPremDesc: '/ 月',
      planPremFeat1: '✓ 无限制习惯数量', planPremFeat2: '✓ 活动热力图', planPremFeat3: '✓ 每日随手笔记', planPremFeat4: '✓ 统计分析图表', planPremFeat5: '✓ 实时云端同步',
      btnPrem: '立即升级',
      priceGold: '👑 立省 67%', planYearlyDesc: '/ 年 (约 33K/月)',
      planYearlyFeat1: '✓ 包含所有高级版功能', planYearlyFeat2: '✓ 优惠省钱 789.000₫', planYearlyFeat3: '✓ 优先客服支持', planYearlyFeat4: '✓ 优先体验新功能',
      btnYearly: '选择年度方案',
      testiTitle: '用户真实评价',
      testi1Text: '"用了2个月，一天都没中断。连续打卡功能让我完全不想打破纪录。"', testi1Tag: '30 天打卡 🔥',
      testi2Text: '"界面非常漂亮，暗黑模式看着很舒服。热力图特别有激励感。"', testi2Tag: '高级版用户',
      testi3Text: '"手机和电脑之间的同步非常流畅，不用担心数据丢失。"', testi3Tag: '每日 5 个习惯',
      faqTitle: '常见问题解答',
      faqQ1: '更换设备后数据会丢失吗？', faqA1: '不会。所有数据均安全保存在云端。在新设备上登录同一个账号，数据将自动同步。',
      faqQ2: '试用到期后，数据会被删除吗？', faqA2: '不会。您的数据将原封不动保留。仅受限于免费版功能，升级高级版即可重新解锁。',
      faqQ3: '如何进行支付？', faqA3: '通过 VietinBank QR 码支付。支持越南所有银行，系统将在几秒内自动激活账号。',
      faqQ4: '可以在多少台设备上使用？', faqA4: '无设备数量限制。手机、电脑、平板 — 登录同一个账号即可全平台通用。',
      ctaHeadline: '准备好迎接改变了吗？', ctaSub: '14 天免费体验高级版全功能。无需绑定信用卡。', ctaBtn: '立即开始体验',
      // start.html
      btnBackHomeText: '返回首页', startPill: '🎯 选择您的体验方式',
      startTitle: '准备好提升您的生活习惯', startSub: '从下方 3 种方式中选择一种，立即在您的设备上体验 Habit Mastery。',
      cardWebBadge: '🚀 最快捷 — 无需安装', cardWebTitle: '在 Web 浏览器直接使用', cardWebDesc: '直接在 Chrome, Edge, Safari, Firefox 浏览器上运行。不占用硬盘空间，云端实时同步。',
      cardWebF1: '随时随地即刻访问', cardWebF2: '无需安装，无病毒隐患', cardWebF3: '自动更新至最新版本', cardWebBtn: '立即打开网页版 →',
      cardWinBadge: '⚡ Windows 专属优化 — 独立运行', cardWinTitle: '下载 Windows 桌面版', cardWinDesc: '专业的 Windows 桌面应用 (.exe)。随系统开机启动，运行流畅无需打开浏览器。',
      cardWinF1: '界面更流畅，响应更快速', cardWinF2: '支持随系统开机快速启动', cardWinF3: '内置 Telex 越语输入法支持', cardWinBtn: '下载安装包 (.EXE)',
      cardMobileBadge: '📱 随时随地 — 渐进式 Web 应用 (PWA)', cardMobileTitle: '在手机上安装 (iOS & Android)', cardMobileDesc: '无需通过 App Store/Google Play 商店，即可享受原生应用级别的顺滑体验。',
      cardMobileF1: '添加至手机主屏幕 (Add to Home Screen)', cardMobileF2: '在 iPhone & Android 上均可流畅运行', cardMobileF3: '独立的应用桌面图标', cardMobileBtn: '查看 PWA 安装指南',
    },
    en: {
      navFeatures: 'Features', navPricing: 'Pricing', navFaq: 'FAQ', btnStart: 'Get Started',
      heroSubtitle: 'Build habits. Master life.', heroCta: 'Start for Free →',
      scrollDown: 'scroll down',
      sectionTag: '✨ Premium Interface',
      carouselTitle: 'Intuitive Dashboard',
      carouselDesc: 'Track daily habits and instantly view whole-month progress. Dark mode by default.',
      statUptimeLabel: 'Uptime', statPageLoadLabel: 'Page Load', statDevicesLabel: 'Devices',
      carouselExplore: 'Explore Now',
      cardTitleDashboard: 'Dashboard', cardDescDashboard: 'Track daily habits and instantly view whole-month progress. Dark mode by default.',
      cardTitleStreak: 'Streak', cardDescStreak: 'Consecutive day streaks, confetti explosion on 100% completion. Community leaderboard for daily motivation.',
      cardTitleCustom: 'Customization', cardDescCustom: 'Add emojis, set target goals, adjust frequency — all in just a few clicks.',
      cardTitleActive: 'In Action', cardDescActive: 'Smooth, responsive interface optimized for all modern devices.',
      cardTitleAuth: 'Sign In', cardDescAuth: 'Secure Google Sign-In. One click to access, no need to remember passwords.',
      featuresTitle: 'All the Tools You Need',
      feat1Title: 'Visual Tracking Board', feat1Desc: 'Check daily habits and see your entire month\'s progress at a single glance.',
      feat2Title: 'Streak & Gamification', feat2Desc: 'Consecutive streaks, confetti bursts at 100%, and a complete motivational system.',
      feat3Title: 'Easy Customization', feat3Desc: 'Add emojis, set target numbers, edit frequencies — done in seconds.',
      howTitle: 'Simple 3 Steps',
      step1Title: 'Create a Habit', step1Desc: 'Enter title, select frequency, pick an emoji. Done in 10 seconds.',
      step2Title: 'Daily Check-in', step2Desc: 'One click — done. Streak increases automatically, confetti flies at 100%.',
      step3Title: 'View Progress', step3Desc: 'Heatmaps, charts, and streaks — see your daily growth clearly.',
      pricingTitle: 'Invest in Yourself',
      planFreeDesc: '/ forever',
      planFreeFeat1: '✓ Up to 3 habits', planFreeFeat2: '✓ Streak tracking 🔥', planFreeFeat3: '✓ Multi-device sync', planFreeFeat4: '✗ Activity Heatmap', planFreeFeat5: '✗ Analytics charts',
      btnFree: 'Start for Free',
      pricePopular: '🔥 Popular', planPremDesc: '/ month',
      planPremFeat1: '✓ Unlimited habits', planPremFeat2: '✓ Activity Heatmap', planPremFeat3: '✓ Daily journal notes', planPremFeat4: '✓ Analytics charts', planPremFeat5: '✓ Realtime cloud sync',
      btnPrem: 'Upgrade Now',
      priceGold: '👑 Save 67%', planYearlyDesc: '/ year (~$1.5/mo)',
      planYearlyFeat1: '✓ All Premium features', planYearlyFeat2: '✓ Save 789.000₫', planYearlyFeat3: '✓ Priority customer support', planYearlyFeat4: '✓ Early access to new features',
      btnYearly: 'Get Yearly Plan',
      testiTitle: 'What Users Say',
      testi1Text: '"Using it for 2 months, haven\'t missed a day. Streak tracking keeps me from breaking the chain."', testi1Tag: '30-day streak 🔥',
      testi2Text: '"Beautiful interface, dark mode is soothing. Seeing the heatmap gives me so much motivation."', testi2Tag: 'Premium user',
      testi3Text: '"Syncing between my phone and laptop is seamless. Never worry about losing data."', testi3Tag: '5 habits daily',
      faqTitle: 'Frequently Asked Questions',
      faqQ1: 'Will my data be lost if I switch devices?', faqA1: 'No. All data is securely stored in the cloud. Log into the same account on any device → your data syncs automatically.',
      faqQ2: 'Will my data be deleted when the trial ends?', faqA2: 'No. Your data remains completely safe. You\'ll only have free-tier limits. Upgrade to Premium to unlock everything again.',
      faqQ3: 'How does payment work?', faqA3: 'Pay via VietinBank QR code. Supports all Vietnamese bank apps. Your account activates automatically within seconds.',
      faqQ4: 'How many devices can I use it on?', faqA4: 'Unlimited. Phone, laptop, tablet — just log into your account.',
      ctaHeadline: 'Ready for a Change?', ctaSub: '14-day free trial of Premium. No credit card required.', ctaBtn: 'Get Started Now',
      // start.html
      btnBackHomeText: 'Back to Home', startPill: '🎯 Choose Your Experience',
      startTitle: 'Ready to Elevate Your Daily Habits', startSub: 'Choose 1 of the 3 methods below to start using Habit Mastery instantly on your device.',
      cardWebBadge: '🚀 Fastest — No Installation Needed', cardWebTitle: 'Use Directly on Web Browser', cardWebDesc: 'Runs directly in Chrome, Edge, Safari, Firefox. Zero disk space needed, instant cloud sync.',
      cardWebF1: 'Instant access anytime, anywhere', cardWebF2: 'No installation, no virus concerns', cardWebF3: 'Auto-updates to the latest version', cardWebBtn: 'Open Web App Now →',
      cardWinBadge: '⚡ Windows Optimized — Standalone', cardWinTitle: 'Download Windows Desktop App', cardWinDesc: 'Professional Desktop app (.exe). Launches with Windows, runs smoothly without opening a browser.',
      cardWinF1: 'Smoother UI, instant response time', cardWinF2: 'Auto start option with Windows system', cardWinF3: 'Built-in Vietnamese Telex input support', cardWinBtn: 'Download Installer (.EXE)',
      cardMobileBadge: '📱 Anywhere, Anytime — Web App (PWA)', cardMobileTitle: 'Install on Phone (iOS & Android)', cardMobileDesc: 'Enjoy a native app experience without downloading from App Store or Google Play.',
      cardMobileF1: 'Add to Home Screen in one tap', cardMobileF2: 'Runs smoothly on both iPhone & Android', cardMobileF3: 'Independent launcher icon on screen', cardMobileBtn: 'View PWA Setup Guide',
    }
  };

  let curLang = localStorage.getItem('hg_lang') || 'vi';

  function t(k) {
    return (I18N[curLang] || I18N.en)[k] || I18N.en[k] || k;
  }

  function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const key = el.dataset.i18nPh;
      el.placeholder = t(key);
    });
    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.lang === curLang);
    });

    // Update dynamic cards data attributes for 3D carousel if on index.html
    const cards = document.querySelectorAll('.carousel-card');
    if (cards.length > 0) {
      const cardData = [
        { label: t('cardTitleDashboard'), desc: t('cardDescDashboard') },
        { label: t('cardTitleStreak'), desc: t('cardDescStreak') },
        { label: t('cardTitleCustom'), desc: t('cardDescCustom') },
        { label: t('cardTitleActive'), desc: t('cardDescActive') },
        { label: t('cardTitleAuth'), desc: t('cardDescAuth') },
      ];
      cards.forEach((card, idx) => {
        if (cardData[idx]) {
          card.dataset.label = cardData[idx].label;
          card.dataset.desc = cardData[idx].desc;
          const titleSpan = card.querySelector('.card-title');
          if (titleSpan) titleSpan.textContent = cardData[idx].label;
        }
      });

      const activeCard = document.querySelector('.carousel-card[data-pos="0"]') || cards[0];
      if (activeCard) {
        const cTitle = document.getElementById('carouselTitle');
        const cDesc = document.getElementById('carouselDesc');
        if (cTitle && activeCard.dataset.label) cTitle.textContent = activeCard.dataset.label;
        if (cDesc && activeCard.dataset.desc) cDesc.textContent = activeCard.dataset.desc;
      }
    }
  }

  function initLang() {
    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.onclick = (e) => {
        e.preventDefault();
        curLang = b.dataset.lang;
        localStorage.setItem('hg_lang', curLang);
        applyI18n();
      };
    });
    applyI18n();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLang);
  } else {
    initLang();
  }

})();

