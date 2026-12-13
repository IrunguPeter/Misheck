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
  if (header) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;
      if (currentScroll > 20) {
        header.style.boxShadow = '0 1px 8px rgba(0,0,0,0.04)';
      } else {
        header.style.boxShadow = 'none';
      }
      lastScroll = currentScroll;
    }, { passive: true });
  }
});