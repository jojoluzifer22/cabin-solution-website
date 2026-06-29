/**
 * ================================================================
 * CABIN SOLUTION CO., LTD. — Premium Aerospace Corporate Website
 * script.js — Animations, Interactions & Functionality
 * ================================================================
 */

'use strict';

/* ----------------------------------------------------------------
   1. DOM READY
   ---------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initRevealAnimations();
  initCounters();
  initHeroParallax();
  initGalleryHover();
  initContactForm();
  initBackToTop();
  initSmoothScroll();
  initServiceCardHover();
  initTimelineHover();
  initNavActiveState();
});


/* ----------------------------------------------------------------
   2. NAVBAR — Scroll Behavior & State
   ---------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let lastScrollY = 0;
  let ticking = false;

  function updateNavbar() {
    const scrollY = window.scrollY;

    // Toggle scrolled class
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Hide/show navbar on scroll direction (subtle)
    if (scrollY > lastScrollY && scrollY > 200) {
      // Scrolling down — navbar stays, just scrolled styling
      navbar.style.transform = 'translateY(0)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }

    lastScrollY = scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });

  // Initial call
  updateNavbar();
}


/* ----------------------------------------------------------------
   3. MOBILE MENU
   ---------------------------------------------------------------- */
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!menuBtn || !mobileMenu) return;

  let isOpen = false;

  function openMenu() {
    isOpen = true;
    mobileMenu.classList.remove('hidden');
    menuBtn.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    // Animate items in
    const links = mobileMenu.querySelectorAll('.mobile-nav-link, .mobile-cta-btn');
    links.forEach((link, i) => {
      link.style.opacity = '0';
      link.style.transform = 'translateX(-16px)';
      setTimeout(() => {
        link.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        link.style.opacity = '1';
        link.style.transform = 'translateX(0)';
      }, i * 60);
    });
  }

  function closeMenu() {
    isOpen = false;
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    // Fade out
    mobileMenu.style.opacity = '0';
    mobileMenu.style.transition = 'opacity 0.2s ease';
    setTimeout(() => {
      mobileMenu.classList.add('hidden');
      mobileMenu.style.opacity = '';
      mobileMenu.style.transition = '';
    }, 200);
  }

  menuBtn.addEventListener('click', () => {
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close on nav link click
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (isOpen && !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
      closeMenu();
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) closeMenu();
  });
}


/* ----------------------------------------------------------------
   4. REVEAL ANIMATIONS — Intersection Observer
   ---------------------------------------------------------------- */
function initRevealAnimations() {
  const revealItems = document.querySelectorAll('.reveal-item');
  if (!revealItems.length) return;

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    revealItems.forEach(item => item.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.style.getPropertyValue('--delay') || '0ms';

          // Apply CSS custom property delay
          const delayMs = parseInt(delay) || 0;
          setTimeout(() => {
            el.classList.add('revealed');
          }, delayMs);

          observer.unobserve(el);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealItems.forEach(item => observer.observe(item));
}


/* ----------------------------------------------------------------
   5. ANIMATED COUNTERS
   ---------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target) || 0;
          const suffix = el.dataset.suffix || '';
          const duration = 2200;

          if (prefersReducedMotion) {
            el.textContent = target + suffix;
          } else {
            animateCounter(el, 0, target, suffix, duration);
          }

          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el, start, end, suffix, duration) {
  const startTime = performance.now();

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeOutQuart(progress);
    const current = Math.floor(easedProgress * (end - start) + start);

    el.textContent = current + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = end + suffix;
    }
  }

  requestAnimationFrame(update);
}


/* ----------------------------------------------------------------
   6. HERO PARALLAX
   ---------------------------------------------------------------- */
function initHeroParallax() {
  const heroImg = document.querySelector('.hero-bg img');
  if (!heroImg) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  let ticking = false;

  function updateParallax() {
    const scrollY = window.scrollY;
    const heroHeight = document.getElementById('hero')?.offsetHeight || window.innerHeight;

    if (scrollY <= heroHeight) {
      const parallaxY = scrollY * 0.35;
      heroImg.style.transform = `translate3d(0, ${parallaxY}px, 0) scale(1.05)`;
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });
}


/* ----------------------------------------------------------------
   7. GALLERY HOVER EFFECTS
   ---------------------------------------------------------------- */
function initGalleryHover() {
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    const caption = item.querySelector('.gallery-caption');
    const img = item.querySelector('.gallery-img');

    item.addEventListener('mouseenter', () => {
      if (caption) caption.style.opacity = '1';
    });

    item.addEventListener('mouseleave', () => {
      if (caption) caption.style.opacity = '0';
    });

    // Subtle tilt effect
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;

      if (img) {
        img.style.transform = `scale(1.06) rotateX(${-y}deg) rotateY(${x}deg)`;
        img.style.transition = 'transform 0.1s ease';
      }
    });

    item.addEventListener('mouseleave', () => {
      if (img) {
        img.style.transform = 'scale(1) rotateX(0deg) rotateY(0deg)';
        img.style.transition = 'transform 0.5s ease';
      }
    });
  });
}


/* ----------------------------------------------------------------
   8. CONTACT FORM
   ---------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn = form.querySelector('.form-submit-btn');
  const inputs = form.querySelectorAll('.form-input');

  // Input focus animations
  inputs.forEach(input => {
    const formGroup = input.closest('.form-group');
    const label = formGroup?.querySelector('.form-label');

    input.addEventListener('focus', () => {
      if (label) label.style.color = 'var(--cs-orange)';
      input.style.background = '#ffffff';
    });

    input.addEventListener('blur', () => {
      if (label) label.style.color = '';
      if (!input.value) {
        input.style.background = '';
      }
    });
  });

  // Form Submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateForm(form)) return;

    // Loading state
    if (submitBtn) {
      submitBtn.classList.add('loading');
      submitBtn.innerHTML = `
        <svg class="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12a9 9 0 11-6.219-8.56"/>
        </svg>
        Sending...
      `;
    }

    // Simulate async submit (replace with real API call)
    await new Promise(resolve => setTimeout(resolve, 1600));

    // Success state
    if (submitBtn) {
      submitBtn.classList.remove('loading');
      submitBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        Message Sent!
      `;
      submitBtn.style.background = '#059669';
      submitBtn.style.borderColor = '#059669';
    }

    // Show success message
    showFormSuccess(form);

    // Reset after delay
    setTimeout(() => {
      form.reset();
      if (submitBtn) {
        submitBtn.innerHTML = `
          Send Message
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        `;
        submitBtn.style.background = '';
        submitBtn.style.borderColor = '';
      }
      hideFormSuccess(form);
    }, 5000);
  });
}

function validateForm(form) {
  let valid = true;
  const requiredInputs = form.querySelectorAll('[required]');

  requiredInputs.forEach(input => {
    const formGroup = input.closest('.form-group');
    removeFieldError(formGroup);

    if (!input.value.trim()) {
      showFieldError(formGroup, 'This field is required');
      valid = false;
    } else if (input.type === 'email' && !isValidEmail(input.value)) {
      showFieldError(formGroup, 'Please enter a valid email address');
      valid = false;
    }
  });

  return valid;
}

function showFieldError(formGroup, message) {
  if (!formGroup) return;
  const input = formGroup.querySelector('.form-input');
  if (input) {
    input.style.borderColor = '#ef4444';
    input.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
  }

  let errorEl = formGroup.querySelector('.field-error');
  if (!errorEl) {
    errorEl = document.createElement('p');
    errorEl.className = 'field-error';
    errorEl.style.cssText = 'color: #ef4444; font-size: 0.75rem; margin-top: 4px; font-family: var(--font-inter)';
    formGroup.appendChild(errorEl);
  }
  errorEl.textContent = message;
}

function removeFieldError(formGroup) {
  if (!formGroup) return;
  const input = formGroup.querySelector('.form-input');
  if (input) {
    input.style.borderColor = '';
    input.style.boxShadow = '';
  }
  const errorEl = formGroup.querySelector('.field-error');
  if (errorEl) errorEl.remove();
}

function showFormSuccess(form) {
  let successEl = form.querySelector('.form-success-msg');
  if (!successEl) {
    successEl = document.createElement('div');
    successEl.className = 'form-success-msg';
    successEl.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
      <span>Thank you! Your message has been sent. Our team will respond within 24 hours.</span>
    `;
    form.appendChild(successEl);
  }
  successEl.classList.add('show');
}

function hideFormSuccess(form) {
  const successEl = form.querySelector('.form-success-msg');
  if (successEl) {
    successEl.classList.remove('show');
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


/* ----------------------------------------------------------------
   9. BACK TO TOP
   ---------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  let ticking = false;

  function updateVisibility() {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateVisibility);
      ticking = true;
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ----------------------------------------------------------------
   10. SMOOTH SCROLL — For nav links
   ---------------------------------------------------------------- */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navHeight = document.getElementById('navbar')?.offsetHeight || 80;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    });
  });
}


/* ----------------------------------------------------------------
   11. SERVICE CARD — Image Zoom on Hover
   ---------------------------------------------------------------- */
function initServiceCardHover() {
  const serviceCards = document.querySelectorAll('.service-card');

  serviceCards.forEach(card => {
    const img = card.querySelector('img');

    card.addEventListener('mouseenter', () => {
      if (img) img.style.transform = 'scale(1.06)';
    });

    card.addEventListener('mouseleave', () => {
      if (img) img.style.transform = 'scale(1)';
    });
  });
}


/* ----------------------------------------------------------------
   12. TIMELINE HOVER — Activate dots on scroll into view
   ---------------------------------------------------------------- */
function initTimelineHover() {
  const timelineItems = document.querySelectorAll('.timeline-item');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const dot = entry.target.querySelector('.timeline-dot');
          if (dot) {
            setTimeout(() => {
              dot.style.background = 'var(--cs-orange)';
              dot.style.color = 'white';
              dot.style.borderColor = 'var(--cs-orange)';
              dot.style.boxShadow = '0 0 0 6px rgba(232, 98, 26, 0.12)';

              // Reset after a moment
              setTimeout(() => {
                dot.style.background = '';
                dot.style.color = '';
                dot.style.borderColor = '';
                dot.style.boxShadow = '';
              }, 800);
            }, i * 150);
          }
        }
      });
    },
    { threshold: 0.6 }
  );

  timelineItems.forEach(item => observer.observe(item));
}


/* ----------------------------------------------------------------
   13. NAVBAR ACTIVE STATE — Highlight current section
   ---------------------------------------------------------------- */
function initNavActiveState() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');

          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
              link.style.color = 'var(--cs-orange)';
              link.classList.add('active-nav');
            } else {
              link.classList.remove('active-nav');
              // Only reset if navbar is scrolled
              if (document.getElementById('navbar')?.classList.contains('scrolled')) {
                link.style.color = '';
              }
            }
          });
        }
      });
    },
    {
      threshold: 0.35,
      rootMargin: '-80px 0px -40% 0px'
    }
  );

  sections.forEach(section => observer.observe(section));
}


/* ----------------------------------------------------------------
   14. HERO — Subtle scroll fade effect on content
   ---------------------------------------------------------------- */
(function initHeroFade() {
  const heroContent = document.querySelector('#hero .relative.z-10');
  if (!heroContent) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const heroHeight = window.innerHeight;
        const progress = Math.min(scrollY / (heroHeight * 0.6), 1);

        heroContent.style.opacity = String(1 - progress * 0.6);
        heroContent.style.transform = `translateY(${progress * 30}px)`;

        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();


/* ----------------------------------------------------------------
   15. INDUSTRY CARDS — Stagger Animation
   ---------------------------------------------------------------- */
(function initIndustryStagger() {
  const industryCards = document.querySelectorAll('.industry-card');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) return;

  industryCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = `opacity 0.55s ease ${i * 80}ms, transform 0.55s ease ${i * 80}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  industryCards.forEach(card => observer.observe(card));
})();


/* ----------------------------------------------------------------
   16. WHY CARDS — Stagger Animation
   ---------------------------------------------------------------- */
(function initWhyCardsStagger() {
  const whyCards = document.querySelectorAll('.why-card');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) return;

  whyCards.forEach((card, i) => {
    const delay = parseInt(card.style.getPropertyValue('--delay')) || i * 100;
    card.style.transitionDelay = `${delay}ms`;
  });
})();


/* ----------------------------------------------------------------
   17. LAZY LOAD IMAGES — Enhanced
   ---------------------------------------------------------------- */
(function initLazyLoad() {
  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading supported
    return;
  }

  // Fallback for older browsers
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    },
    { rootMargin: '200px 0px' }
  );

  lazyImages.forEach(img => observer.observe(img));
})();


/* ----------------------------------------------------------------
   18. SECTION LABELS — Line Width Animation
   ---------------------------------------------------------------- */
(function initSectionLabels() {
  const labels = document.querySelectorAll('.section-label');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const lines = entry.target.querySelectorAll('.w-10.h-px');
          lines.forEach((line, i) => {
            line.style.width = '0';
            line.style.transition = `width 0.6s ease ${i * 0.15}s`;
            // Force reflow
            line.offsetWidth;
            line.style.width = '2.5rem';
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  labels.forEach(label => observer.observe(label));
})();


/* ----------------------------------------------------------------
   19. CURSOR GLOW (Subtle — Desktop only)
   ---------------------------------------------------------------- */
(function initCursorGlow() {
  if (window.innerWidth < 1024) return;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    background: radial-gradient(circle, rgba(232,98,26,0.04) 0%, transparent 65%);
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    top: -200px;
    left: -200px;
    will-change: transform;
  `;
  document.body.appendChild(glow);

  let mouseX = -200, mouseY = -200;
  let glowX = -200, glowY = -200;
  let animating = false;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!animating) {
      animating = true;
      animateGlow();
    }
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    glow.style.left = glowX + 'px';
    glow.style.top = glowY + 'px';

    if (Math.abs(mouseX - glowX) > 0.5 || Math.abs(mouseY - glowY) > 0.5) {
      requestAnimationFrame(animateGlow);
    } else {
      animating = false;
    }
  }

  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    glow.style.opacity = '1';
  });
})();


/* ----------------------------------------------------------------
   20. STATS BAR — Animate on reveal
   ---------------------------------------------------------------- */
(function initStatsBar() {
  const statsBar = document.querySelector('.hero-stats-inner');
  if (!statsBar) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const statItems = statsBar.querySelectorAll('.hero-stat-item');

  statItems.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(12px)';
    setTimeout(() => {
      item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }, 800 + i * 120);
  });
})();


/* ----------------------------------------------------------------
   21. PERFORMANCE — Prevent layout thrashing
   ---------------------------------------------------------------- */
// Debounce resize events
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    // Re-initialize any size-dependent logic if needed
    const isMobile = window.innerWidth < 1024;
    const mobileMenu = document.getElementById('mobile-menu');
    if (!isMobile && mobileMenu && !mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.add('hidden');
      document.getElementById('menu-btn')?.classList.remove('open');
      document.body.style.overflow = '';
    }
  }, 150);
});


/* ----------------------------------------------------------------
   22. ACCESSIBILITY — Focus management
   ---------------------------------------------------------------- */
// Add visible focus for keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('using-keyboard');
  }
});

document.addEventListener('mousedown', () => {
  document.body.classList.remove('using-keyboard');
});


/* ----------------------------------------------------------------
   23. HERO HEADLINE — Split text animation on load
   ---------------------------------------------------------------- */
(function initHeroHeadlineAnimation() {
  const headline1 = document.querySelector('.hero-headline-1');
  const headline2 = document.querySelector('.hero-headline-2');
  const heroPre   = document.querySelector('.hero-tag');
  const heroSub   = document.querySelector('.hero-sub');
  const heroCtaBtns = document.querySelector('.reveal-delay-3');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const elements = [heroPre, headline1, headline2, heroSub, heroCtaBtns].filter(Boolean);

  elements.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
  });

  window.addEventListener('load', () => {
    elements.forEach((el, i) => {
      setTimeout(() => {
        el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 200 + i * 130);
    });
  });
})();


/* ----------------------------------------------------------------
   24. INIT LOG (Development)
   ---------------------------------------------------------------- */
console.log('%c✈ Cabin Solution Co., Ltd.', 'color: #E8621A; font-size: 16px; font-weight: 700;');
console.log('%cKeep You Flying — Premium Aircraft Cabin Solutions', 'color: #3A3A3C; font-size: 12px;');
