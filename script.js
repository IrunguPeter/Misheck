document.documentElement.classList.replace('no-js', 'js');
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileBtn && mobileMenu) {
    const closeMobileMenu = () => {
      mobileMenu.classList.add('hidden');
      mobileBtn.setAttribute('aria-expanded', 'false');
    };

    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', !isHidden);
      mobileBtn.setAttribute('aria-expanded', String(isHidden));
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        closeMobileMenu();
        mobileBtn.focus();
      }
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !mobileBtn.contains(e.target)) {
        closeMobileMenu();
      }
    });
  }

  // 2. Interactive Focus Cards (Section 02) - tap/click to activate
  const focusCards = document.querySelectorAll('.focus-card');

  function setActiveCard(selectedCard) {
    focusCards.forEach(card => {
      const isSelected = card === selectedCard;
      const tags = card.querySelectorAll('.card-tag');
      const watermark = card.querySelector('.card-watermark');
      const desc = card.querySelector('.card-desc');

      if (isSelected) {
        card.classList.remove('inactive-card');
        card.classList.add('active-card');
        card.setAttribute('aria-pressed', 'true');
        if (watermark) {
          watermark.style.opacity = '0.25';
          watermark.style.color = '#fff';
          watermark.style.transform = 'translateX(0)';
        }
        if (desc) {
          desc.style.opacity = '0.9';
        }
        tags.forEach(tag => {
          tag.style.borderColor = 'rgba(255,255,255,0.4)';
        });
      } else {
        card.classList.remove('active-card');
        card.classList.add('inactive-card');
        card.setAttribute('aria-pressed', 'false');
        if (watermark) {
          watermark.style.opacity = '0.1';
          watermark.style.color = '';
          watermark.style.transform = 'translateX(16px)';
        }
        if (desc) {
          desc.style.opacity = '0.75';
        }
        tags.forEach(tag => {
          tag.style.borderColor = 'var(--swiss-border-light)';
        });
      }
    });
  }

  focusCards.forEach(card => {
    card.addEventListener('click', () => setActiveCard(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setActiveCard(card);
      }
    });
  });

  // 3. Interactive Technical Tools Rows (Section 03) - Accordion tap/click
  const toolRows = document.querySelectorAll('.tool-row');

  toolRows.forEach(row => {
    const toggleRow = () => {
      const currentlyOpen = row.classList.contains('is-open');
      toolRows.forEach(r => {
        r.classList.remove('is-open');
        r.setAttribute('aria-expanded', 'false');
      });
      if (!currentlyOpen) {
        row.classList.add('is-open');
        row.setAttribute('aria-expanded', 'true');
      }
    };

    row.addEventListener('click', toggleRow);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleRow();
      }
    });
  });

  // 4. IntersectionObserver for scroll reveals - works on mobile and desktop
  const revealSelectors = [
    '.reveal-item',
    '.focus-card',
    '.tool-row',
    '.milestone-cell',
    '.section-header',
    '.hero-copy',
    '.hero-visual',
    '.footer-copy',
    '.footer-cta',
    '.footer-bar > *',
    '.footer-contact a'
  ];

  const revealItems = document.querySelectorAll(revealSelectors.join(', '));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealItems.forEach(item => observer.observe(item));
  } else {
    // Fallback: show all immediately
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // 5. Dynamic year in footer
  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // 6. Header scroll effect (subtle shadow)
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress-bar');
  let scrollTicking = false;

  const updateScrollUI = () => {
    const currentScroll = window.scrollY;
    if (header) {
      header.style.boxShadow = currentScroll > 20 ? '0 1px 8px rgba(0,0,0,0.04)' : 'none';
    }
    if (progressBar) {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? Math.min(currentScroll / scrollableHeight, 1) : 0;
      progressBar.style.transform = `scaleX(${progress})`;
    }
    scrollTicking = false;
  };

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScrollUI);
      scrollTicking = true;
    }
  }, { passive: true });
  updateScrollUI();

  // 7. Active navigation state: keep the current section visible in the header.
  const sectionLinks = document.querySelectorAll('.site-nav a[href^="#"]');
  const trackedSections = [...sectionLinks]
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setCurrentSection = (id) => {
    sectionLinks.forEach(link => {
      if (link.getAttribute('href') === `#${id}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if ('IntersectionObserver' in window && trackedSections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const visibleSection = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visibleSection) setCurrentSection(visibleSection.target.id);
    }, { threshold: [0.15, 0.35, 0.6], rootMargin: '-20% 0px -55% 0px' });
    trackedSections.forEach(section => sectionObserver.observe(section));
  }

  // 8. Desktop-only portrait tilt: adds depth without hijacking touch or keyboard use.
  const heroVisual = document.querySelector('.hero-visual');
  const portraitFrame = document.querySelector('.portrait-frame');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (heroVisual && portraitFrame && finePointer && !reduceMotion) {
    let tiltFrame;
    const resetTilt = () => {
      cancelAnimationFrame(tiltFrame);
      portraitFrame.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    };

    heroVisual.addEventListener('pointermove', (event) => {
      const bounds = heroVisual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      const rotateX = Math.max(-4, Math.min(4, y * -8));
      const rotateY = Math.max(-5, Math.min(5, x * 10));
      cancelAnimationFrame(tiltFrame);
      tiltFrame = requestAnimationFrame(() => {
        portraitFrame.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
    });
    heroVisual.addEventListener('pointerleave', resetTilt);
  }
});
