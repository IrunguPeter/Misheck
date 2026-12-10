document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', !isHidden);
      iconOpen.classList.toggle('hidden', isHidden);
      iconClose.classList.toggle('hidden', !isHidden);
      mobileBtn.setAttribute('aria-expanded', String(isHidden));
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        iconOpen.classList.remove('hidden');
        iconClose.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Interactive Focus Cards (Section 02)
  // Keeps Card 01 highlighted by default, updates active card cleanly on click or keyboard selection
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
          watermark.classList.remove('opacity-15');
          watermark.classList.add('opacity-25');
        }
        if (desc) {
          desc.classList.remove('opacity-75');
          desc.classList.add('opacity-90');
        }
        tags.forEach(tag => {
          tag.classList.remove('border-swiss-border-light');
          tag.classList.add('border-white/40');
        });
      } else {
        card.classList.remove('active-card');
        card.classList.add('inactive-card');
        card.setAttribute('aria-pressed', 'false');
        if (watermark) {
          watermark.classList.remove('opacity-25');
          watermark.classList.add('opacity-15');
        }
        if (desc) {
          desc.classList.remove('opacity-90');
          desc.classList.add('opacity-75');
        }
        tags.forEach(tag => {
          tag.classList.remove('border-white/40');
          tag.classList.add('border-swiss-border-light');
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

  // 3. Interactive Technical Tools Rows (Section 03)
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

  // 4. IntersectionObserver for subtle Swiss grid entrance reveals
  const revealItems = document.querySelectorAll('.reveal-item');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // 5. Dynamic year in footer
  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
});