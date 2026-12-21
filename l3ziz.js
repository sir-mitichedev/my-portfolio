const CONFIG = {
  name: "Sir Mitiche",
  fullName: "Abderrahmane Mitiche",
  email: "sir.mitichedev@example.com",
  whatsapp: "https://wa.me/0670454333",
  github: "https://github.com/sir-mitichedev",
  telegram: "https://t.me/sir_Mitiche",
};

document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;
  const header = document.querySelector('.site-header');
  const themeToggle = document.querySelector('.theme-toggle');
  const menuToggle = document.querySelector('.hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  /* Footer year */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* Contact links — CONFIG is the single source of truth */
  const displayLink = (url) => (url ? url.replace(/^https?:\/\//i, '').replace(/\/+$/, '') : '');

  const fillLink = (id, href, label) => {
    const link = document.getElementById(id);
    if (!link || !href) return;
    link.href = href;
    if (label) {
      const labelEl = link.querySelector('.contact-link-label');
      if (labelEl) labelEl.textContent = label;
    }
  };

  fillLink('contact-whatsapp', CONFIG.whatsapp);
  fillLink('contact-email', `mailto:${CONFIG.email}`, CONFIG.email);
  fillLink('contact-github', CONFIG.github, displayLink(CONFIG.github));
  fillLink('contact-telegram', CONFIG.telegram, displayLink(CONFIG.telegram));

  /* Theme toggle */
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    htmlEl.dataset.theme = savedTheme;
  }

  const syncThemeLabel = () => {
    const isDark = htmlEl.dataset.theme === 'dark';
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  };

  if (themeToggle) {
    syncThemeLabel();

    themeToggle.addEventListener('click', () => {
      const nextTheme = htmlEl.dataset.theme === 'dark' ? 'light' : 'dark';
      htmlEl.dataset.theme = nextTheme;
      localStorage.setItem('theme', nextTheme);
      syncThemeLabel();
    });
  }

  /* Navbar scrolled state */
  if (header) {
    const syncHeaderState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };

    syncHeaderState();
    window.addEventListener('scroll', syncHeaderState, { passive: true });
  }

  /* Mobile menu */
  const isMenuOpen = () => navMenu.classList.contains('is-open');

  const setMenu = (open) => {
    navMenu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => setMenu(!isMenuOpen()));

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    const logo = document.querySelector('.logo');
    if (logo) {
      logo.addEventListener('click', () => setMenu(false));
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isMenuOpen()) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!isMenuOpen()) return;
      if (navMenu.contains(event.target) || menuToggle.contains(event.target)) return;
      setMenu(false);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900 && isMenuOpen()) {
        setMenu(false);
      }
    });
  }

  /* Active nav link highlighting */
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  }, {
    rootMargin: '-40% 0px -55% 0px',
    threshold: 0
  });

  sections.forEach((section) => spy.observe(section));

  /* Keep the last link active when the page is scrolled to the bottom */
  const lastSection = sections[sections.length - 1];

  window.addEventListener('scroll', () => {
    if (!lastSection) return;
    const pageIsScrollable = document.documentElement.scrollHeight > window.innerHeight + 4;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (pageIsScrollable && atBottom) {
      setActiveLink(lastSection.id);
    }
  }, { passive: true });

  /* Reusable scroll reveal */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));

  if (revealEls.length) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      htmlEl.classList.add('reveal-ready');

      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, {
        threshold: 0.12,
        rootMargin: '0px 0px -48px 0px'
      });

      revealEls.forEach((el) => revealObserver.observe(el));
    }
  }
});