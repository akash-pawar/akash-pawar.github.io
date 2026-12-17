/* ==========================================================================
   Akash Pawar (@0xVeera) — Portfolio Interactions
   ========================================================================== */

(function () {
  const root = document.documentElement;

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme toggle (Apple Light / Pro Dark)
  const themeBtn = document.getElementById('theme-toggle');
  const iconSun = document.getElementById('icon-sun');
  const iconMoon = document.getElementById('icon-moon');

  function syncThemeIcons() {
    const isLight = root.getAttribute('data-theme') === 'light';
    if (iconSun) iconSun.style.display = isLight ? 'block' : 'none';
    if (iconMoon) iconMoon.style.display = isLight ? 'none' : 'block';
  }

  syncThemeIcons();
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isLight = root.getAttribute('data-theme') === 'light';
      if (isLight) {
        root.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
      } else {
        root.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
      }
      syncThemeIcons();
    });
  }

  // Mobile navigation
  const menuBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Copy email buttons (Hero + Contact)
  const copyButtons = [
    document.getElementById('copy-email-hero'),
    document.getElementById('copy-email-btn'),
  ].filter(Boolean);

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email') || 'mailakashpawar@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        // Fallback ignored if clipboard access is blocked
      }
      btn.textContent = 'Copied ✓';
      setTimeout(() => {
        btn.textContent = 'Copy Email';
      }, 2000);
    });
  });

  // Active nav highlight on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  if ('IntersectionObserver' in window && sections.length && navAnchors.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navAnchors.forEach((anchor) => {
            anchor.classList.toggle('active', anchor.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
