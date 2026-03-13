/* =============================================
   AnTeRa Kitchen & Bar — SPA Engine & Interactivity
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ──────────── SPA Router ────────────
  const pages = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('[data-page]');
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navLinks');

  function navigateTo(pageId) {
    // Hide all pages
    pages.forEach(page => {
      page.classList.remove('active');
      page.style.opacity = '0';
    });

    // Show target page
    const target = document.getElementById(`page-${pageId}`);
    if (target) {
      setTimeout(() => {
        target.classList.add('active');
        requestAnimationFrame(() => {
          target.style.opacity = '1';
        });
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        // Re-trigger animations
        triggerAnimations(target);
        // Animate stat counters on home page
        if (pageId === 'home') {
          animateCounters();
        }
      }, 100);
    }

    // Update active nav link
    navLinks.forEach(link => {
      if (!link.classList.contains('order-btn')) {
        link.classList.toggle('active', link.dataset.page === pageId);
      }
    });

    // Close mobile menu
    navMenu.classList.remove('open');
    hamburger.classList.remove('active');

    // Update URL hash
    history.pushState(null, '', `#${pageId}`);
  }

  // Attach click events to all nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.dataset.page);
    });
  });

  // Handle browser back/forward
  window.addEventListener('popstate', () => {
    const hash = window.location.hash.replace('#', '') || 'home';
    navigateTo(hash);
  });

  // Initial page load
  const initialPage = window.location.hash.replace('#', '') || 'home';
  navigateTo(initialPage);

  // ──────────── Hamburger Menu ────────────
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  // Close menu on clicking a link
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });

  // ──────────── Navbar Scroll Effect ────────────
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Add scrolled class
    navbar.classList.toggle('scrolled', scrollY > 60);

    // Back to top button
    const backToTop = document.getElementById('backToTop');
    backToTop.classList.toggle('visible', scrollY > 400);

    lastScroll = scrollY;
  });

  // ──────────── Back to Top ────────────
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ──────────── Scroll Animations (Intersection Observer) ────────────
  function triggerAnimations(container = document) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    container.querySelectorAll('.animate-on-scroll').forEach(el => {
      el.classList.remove('animated');
      observer.observe(el);
    });
  }

  // ──────────── Hero Particles ────────────
  function createParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;
    container.innerHTML = '';

    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 6 + 's';
      particle.style.animationDuration = (4 + Math.random() * 4) + 's';
      particle.style.width = (2 + Math.random() * 4) + 'px';
      particle.style.height = particle.style.width;
      container.appendChild(particle);
    }
  }
  createParticles();

  // ──────────── Counter Animation ────────────
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          countersAnimated = true;
          counters.forEach(counter => {
            const target = +counter.dataset.target;
            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              // Ease out quad
              const easedProgress = 1 - (1 - progress) * (1 - progress);
              counter.textContent = Math.floor(target * easedProgress);

              if (progress < 1) {
                requestAnimationFrame(updateCounter);
              } else {
                counter.textContent = target;
              }
            }
            requestAnimationFrame(updateCounter);
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    const statsSection = document.querySelector('.welcome-stats');
    if (statsSection) observer.observe(statsSection);
  }

  // ──────────── Menu Tab Filtering ────────────
  const menuTabs = document.querySelectorAll('.menu-tab');
  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      const foodItem = document.querySelector('.menu-item');
      const drinksGrid = document.querySelector('.menu-drinks-grid');

      if (filter === 'all') {
        foodItem && foodItem.classList.remove('hidden');
        drinksGrid && drinksGrid.classList.remove('hidden');
      } else if (filter === 'food') {
        foodItem && foodItem.classList.remove('hidden');
        drinksGrid && drinksGrid.classList.add('hidden');
      } else if (filter === 'drinks') {
        foodItem && foodItem.classList.add('hidden');
        drinksGrid && drinksGrid.classList.remove('hidden');
      }
    });
  });

  // ──────────── Gallery Tab Filtering ────────────
  const galleryTabs = document.querySelectorAll('.gallery-tab');
  galleryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      galleryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      const items = document.querySelectorAll('.gallery-item');

      items.forEach(item => {
        if (filter === 'all') {
          item.classList.remove('hidden');
        } else {
          item.classList.toggle('hidden', item.dataset.category !== filter);
        }
      });
    });
  });

  // ──────────── Gallery Lightbox ────────────
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentLightboxIndex = 0;
  let galleryImages = [];

  function getVisibleGalleryImages() {
    return Array.from(document.querySelectorAll('.gallery-item:not(.hidden) img'));
  }

  function openLightbox(index) {
    galleryImages = getVisibleGalleryImages();
    if (index < 0 || index >= galleryImages.length) return;
    currentLightboxIndex = index;
    lightboxImg.src = galleryImages[index].src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function navigateLightbox(direction) {
    galleryImages = getVisibleGalleryImages();
    currentLightboxIndex += direction;
    if (currentLightboxIndex < 0) currentLightboxIndex = galleryImages.length - 1;
    if (currentLightboxIndex >= galleryImages.length) currentLightboxIndex = 0;
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      lightboxImg.src = galleryImages[currentLightboxIndex].src;
      lightboxImg.style.opacity = '1';
    }, 200);
  }

  // Gallery click events
  document.querySelectorAll('.gallery-item').forEach((item, i) => {
    item.addEventListener('click', () => {
      const visibleImages = getVisibleGalleryImages();
      const img = item.querySelector('img');
      const visibleIndex = visibleImages.indexOf(img);
      openLightbox(visibleIndex >= 0 ? visibleIndex : 0);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
  lightboxNext.addEventListener('click', () => navigateLightbox(1));

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  // Click outside to close
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // ──────────── Contact Form ────────────
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn = document.getElementById('submitBtn');
      const originalText = btn.innerHTML;

      // Success state
      btn.innerHTML = '<span>✓ Message Sent!</span>';
      btn.style.background = 'linear-gradient(135deg, #27ae60, #1e8449)';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.disabled = false;
        contactForm.reset();
      }, 3000);
    });
  }

  // ──────────── Smooth Parallax on Hero ────────────
  window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
      const scrolled = window.scrollY;
      hero.style.backgroundPositionY = (scrolled * 0.4) + 'px';
    }
  });

  // ──────────── Tilt Effect on Food Cards ────────────
  document.querySelectorAll('.food-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ──────────── Smooth Lightbox Image Transition ────────────
  lightboxImg.style.transition = 'opacity 0.2s ease';

});
