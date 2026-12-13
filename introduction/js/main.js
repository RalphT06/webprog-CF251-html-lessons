/* ==========================================================================
   main.js — Pre-Entry Welcome Gate, 3-Mode Theme Switcher,
             Scroll Progress & Spy, 8-Book Bookshelf, Water Ripples
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. THEME DEFINITIONS
     ======================================================================== */

  const THEMES = {
    daytime: {
      badge: 'Currently fueled by daylight & curiosity ☀️'
    },
    cozy: {
      badge: 'Slowing down—tea steeped, playlists rolling 🍵'
    },
    night: {
      badge: 'After-hours mode: quiet brain, loud ideas 🌙'
    }
  };

  /* ========================================================================
     2. PRE-ENTRY WELCOME GATE
     ======================================================================== */
  function initWelcomeGate() {
    const gate = document.getElementById('welcomeGate');
    const formState = document.getElementById('welcomeFormState');
    const greetingState = document.getElementById('welcomeGreetingState');
    const form = document.getElementById('welcomeForm');
    const nameInput = document.getElementById('visitorNameInput');
    const skipBtn = document.getElementById('welcomeSkipBtn');
    const continueBtn = document.getElementById('welcomeContinueBtn');
    const greetingMsg = document.getElementById('welcomeGreetingMessage');
    const heroGreeting = document.getElementById('heroVisitorGreeting');

    if (!gate || !form || !formState || !greetingState || !greetingMsg) {
      document.body.classList.remove('gate-locked');
      return;
    }

    let closeTimer = null;
    let badgeTimer = null;

    if (nameInput) {
      window.setTimeout(() => nameInput.focus(), 60);
    }

    function dismissGate() {
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
      gate.classList.add('is-exiting');
      document.body.classList.remove('gate-locked');

      window.setTimeout(() => {
        gate.setAttribute('hidden', '');
      }, 450);
    }

    function handleEntry(rawName) {
      const trimmed = (rawName || '').trim();
      const message = trimmed
        ? `${trimmed}! Welcome to my site (˶˃𐃷˂˶)`
        : 'Welcome to my site (˶˃𐃷˂˶)';

      greetingMsg.textContent = message;
      if (heroGreeting) {
        heroGreeting.textContent = message;
      }

      formState.setAttribute('hidden', '');
      greetingState.removeAttribute('hidden');

      if (continueBtn) {
        continueBtn.focus();
      }

      if (badgeTimer) window.clearTimeout(badgeTimer);
      closeTimer = window.setTimeout(dismissGate, 1500);
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      handleEntry(nameInput ? nameInput.value : '');
    });

    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        handleEntry('');
      });
    }

    if (continueBtn) {
      continueBtn.addEventListener('click', dismissGate);
    }
  }

  /* ========================================================================
     3. 3-MODE THEME SWITCHER & HEADER STATUS BADGE
     ======================================================================== */
  function initThemeSwitcher() {
    const switcher = document.getElementById('themeSwitcher');
    const buttons = switcher ? Array.from(switcher.querySelectorAll('[data-theme-btn]')) : [];
    const statusBadge = document.getElementById('themeStatusBadge');
    const themeOrder = ['daytime', 'cozy', 'night'];
    let fadeTimeout = null;

    function applyTheme(themeKey, animateBadge) {
      const validKey = THEMES[themeKey] ? themeKey : 'daytime';
      document.documentElement.setAttribute('data-theme', validKey);

      try {
        localStorage.setItem('site-theme', validKey);
      } catch (e) {
        /* Storage may be unavailable in restricted contexts */
      }

      buttons.forEach((btn) => {
        const isSelected = btn.getAttribute('data-theme-btn') === validKey;
        btn.classList.toggle('is-active', isSelected);
        btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
      });

      if (statusBadge) {
        const nextText = THEMES[validKey].badge;
        if (animateBadge) {
          if (fadeTimeout) window.clearTimeout(fadeTimeout);
          statusBadge.classList.add('is-updating');
          fadeTimeout = window.setTimeout(() => {
            statusBadge.textContent = nextText;
            statusBadge.classList.remove('is-updating');
          }, 150);
        } else {
          statusBadge.textContent = nextText;
        }
      }
    }

    const initialTheme = document.documentElement.getAttribute('data-theme') || 'daytime';
    applyTheme(initialTheme, false);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-theme-btn');
        applyTheme(target, true);
      });
    });

    if (switcher) {
      switcher.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        const current = document.documentElement.getAttribute('data-theme') || 'daytime';
        const idx = themeOrder.indexOf(current);
        const step = event.key === 'ArrowRight' ? 1 : -1;
        const nextIdx = (idx + step + themeOrder.length) % themeOrder.length;
        const nextTheme = themeOrder[nextIdx];
        applyTheme(nextTheme, true);
        const targetBtn = buttons.find((b) => b.getAttribute('data-theme-btn') === nextTheme);
        if (targetBtn) targetBtn.focus();
      });
    }
  }

  /* ========================================================================
     4. SCROLL PROGRESS BAR & ACTIVE NAVBAR LINK SPY
     ======================================================================== */
  function initScrollProgressAndSpy() {
    const progressBar = document.getElementById('scrollProgressBar');
    const navLinks = Array.from(document.querySelectorAll('.aquatic-nav-list .nav-link'));
    const navCollapseEl = document.getElementById('navbarNavMenu');
    const sections = navLinks
      .map((link) => {
        const href = link.getAttribute('href');
        return href && href.startsWith('#') ? document.querySelector(href) : null;
      })
      .filter(Boolean);

    let ticking = false;

    function updateScrollProgress() {
      ticking = false;
      if (!progressBar) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }

    function requestProgressUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollProgress);
      }
    }

    window.addEventListener('scroll', requestProgressUpdate, { passive: true });
    window.addEventListener('resize', requestProgressUpdate, { passive: true });
    updateScrollProgress();

    // Collapse mobile navbar smoothly on link tap
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (
          navCollapseEl &&
          navCollapseEl.classList.contains('show') &&
          typeof window.bootstrap !== 'undefined'
        ) {
          const instance = window.bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
          instance.hide();
        }
      });
    });

    if ('IntersectionObserver' in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const activeId = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === activeId);
            });
          });
        },
        {
          rootMargin: '-28% 0px -55% 0px',
          threshold: 0
        }
      );

      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ========================================================================
     5. SUBTLE WATER-RIPPLE HOVER & INTERACTION EFFECT (0.5s delay)
     ======================================================================== */
  function initWaterRipples() {
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const cooldownMap = new WeakMap();
    const RIPPLE_DELAY_MS = 500;

    function spawnRipple(host, clientX, clientY) {
      const rect = host.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const x = typeof clientX === 'number' && clientX > 0 ? clientX - rect.left : rect.width / 2;
      const y = typeof clientY === 'number' && clientY > 0 ? clientY - rect.top : rect.height / 2;

      const ripple = document.createElement('span');
      ripple.className = 'water-ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      const maxDim = Math.max(rect.width, rect.height);
      const size = Math.min(160, Math.max(64, maxDim * 0.55));
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.marginLeft = `${-size / 2}px`;
      ripple.style.marginTop = `${-size / 2}px`;

      host.appendChild(ripple);

      const cleanup = () => {
        if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
      };
      ripple.addEventListener('animationend', cleanup, { once: true });
      window.setTimeout(cleanup, 900);
    }

    document.addEventListener('pointerover', (event) => {
      const host = event.target && event.target.closest ? event.target.closest('.ripple-host') : null;
      if (!host) return;
      if (event.relatedTarget && host.contains(event.relatedTarget)) return;

      const now = performance.now();
      const last = cooldownMap.get(host) || 0;
      if (now - last < 180) return;
      cooldownMap.set(host, now);

      const cx = event.clientX;
      const cy = event.clientY;
      window.setTimeout(() => spawnRipple(host, cx, cy), RIPPLE_DELAY_MS);
    });

    document.addEventListener('pointerdown', (event) => {
      const host = event.target && event.target.closest ? event.target.closest('.ripple-host') : null;
      if (!host) return;
      cooldownMap.set(host, performance.now());

      const cx = event.clientX;
      const cy = event.clientY;
      window.setTimeout(() => spawnRipple(host, cx, cy), RIPPLE_DELAY_MS);
    });
  }

  /* ========================================================================
     Initialize All Modules
     ======================================================================== */
  initWelcomeGate();
  initThemeSwitcher();
  initScrollProgressAndSpy();
  initWaterRipples();
});
