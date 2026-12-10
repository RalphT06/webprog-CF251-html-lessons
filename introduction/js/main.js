/* ==========================================================================
   main.js — Pre-Entry Welcome Gate, 3-Mode Theme Switcher,
             Scroll Progress & Spy, 8-Book Bookshelf, Water Ripples
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. USER CUSTOMIZATION AREA
     - To swap in your own open-book PNG template later, set BOOK_TEMPLATE_PNG
       to its path (example: 'images/book-template.png').
     - Edit BOOKS_DATA below to customize each of the 8 bookshelf volumes.
     ======================================================================== */
  const BOOK_TEMPLATE_PNG = '';

  const BOOKS_DATA = [
    {
      id: 1,
      volume: 'Vol. 01',
      spineTitle: 'Binge-Watching Movies',
      spreadTitle: 'Binge-Watching Movies',
      paragraphs: [
        'One of my favorite ways to unwind is getting lost in a good movie marathon—whether it is revisiting comfort classics, catching up on new releases, or watching late-night thrillers.',
        'There is nothing quite like dimming the lights, grabbing snacks, and letting a great story carry the rest of the evening.'
      ],
      image: '',
      imageAlt: 'Binge-watching movies photo placeholder',
      imageCaption: 'Movie nights — add photo in js/main.js'
    },
    {
      id: 2,
      volume: 'Vol. 02',
      spineTitle: 'Favorite Artists',
      spreadTitle: 'Listening to Songs from My Favorite Artists',
      paragraphs: [
        'Music is always playing in the background while I code, study, or relax. Putting on tracks from my favorite artists instantly sets the mood for the day.',
        'Check out the playlist I keep on repeat:'
      ],
      link: {
        label: 'My Spotify Playlist',
        url: 'https://open.spotify.com/playlist/1WpTah5zLGfZOPT4Ex8eE0?si=135cadfc250840f2'
      },
      image: '',
      imageAlt: 'Music playlist photo placeholder',
      imageCaption: 'Playlists rolling — add photo in js/main.js'
    },
    {
      id: 3,
      volume: 'Vol. 03',
      spineTitle: 'Casually Eating Food',
      spreadTitle: 'Casually Eating Food',
      paragraphs: [
        'Good food makes every side quest better—from casual comfort snacks to trying out new flavors and local spots whenever I get the chance.',
        'Exploring different dishes is also a big part of my dream to travel around the world and taste what each place has to offer.'
      ],
      image: '',
      imageAlt: 'Casually eating food photo placeholder',
      imageCaption: 'Food cravings — add photo in js/main.js'
    },
    {
      id: 4,
      volume: 'Vol. 04',
      spineTitle: 'Side Quest 04',
      spreadTitle: 'Side Quest 04 — Title Placeholder',
      paragraphs: [
        'Placeholder entry for Volume 04. Write a short journal note, fun memory, or mini review here.',
        'Pair it with a candid snapshot or artwork on the left polaroid page.'
      ],
      image: '',
      imageAlt: 'Side Quest 04 photo placeholder',
      imageCaption: 'Photo caption placeholder — swap image in js/main.js'
    },
    {
      id: 5,
      volume: 'Vol. 05',
      spineTitle: 'Side Quest 05',
      spreadTitle: 'Side Quest 05 — Title Placeholder',
      paragraphs: [
        'Placeholder entry for Volume 05. Add notes about food spots, travel memories, or anything else you explore on the side.',
        'Edit paragraphs cleanly as an array of strings inside js/main.js.'
      ],
      image: '',
      imageAlt: 'Side Quest 05 photo placeholder',
      imageCaption: 'Photo caption placeholder — swap image in js/main.js'
    },
    {
      id: 6,
      volume: 'Vol. 06',
      spineTitle: 'Side Quest 06',
      spreadTitle: 'Side Quest 06 — Title Placeholder',
      paragraphs: [
        'Placeholder entry for Volume 06. Keep a list of favorite tracks, creative rabbit holes, or late-night ideas.',
        'When you add a custom PNG book template later, both pages automatically sit inside the spread stage.'
      ],
      image: '',
      imageAlt: 'Side Quest 06 photo placeholder',
      imageCaption: 'Photo caption placeholder — swap image in js/main.js'
    },
    {
      id: 7,
      volume: 'Vol. 07',
      spineTitle: 'Side Quest 07',
      spreadTitle: 'Side Quest 07 — Title Placeholder',
      paragraphs: [
        'Placeholder entry for Volume 07. Reserve this chapter for personal collections, sketches, or side builds.',
        'Use the prev/next arrows or return to the shelf anytime using the Back to Bookshelf button.'
      ],
      image: '',
      imageAlt: 'Side Quest 07 photo placeholder',
      imageCaption: 'Photo caption placeholder — swap image in js/main.js'
    },
    {
      id: 8,
      volume: 'Vol. 08',
      spineTitle: 'Side Quest 08',
      spreadTitle: 'Side Quest 08 — Title Placeholder',
      paragraphs: [
        'Placeholder entry for Volume 08 — the final volume on the shelf.',
        'Fill this with a current obsession, upcoming mini-goal, or anything you want visitors to discover last.'
      ],
      image: '',
      imageAlt: 'Side Quest 08 photo placeholder',
      imageCaption: 'Photo caption placeholder — swap image in js/main.js'
    }
  ];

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
        ? `Hello, ${trimmed}! Welcome to my site (˶˃𐃷˂˶)`
        : 'Hello! Welcome to my site (˶˃𐃷˂˶)';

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
     5. INTERACTIVE 8-BOOK BOOKSHELF & 2-PAGE SPREAD
     ======================================================================== */
  function initBookshelf() {
    const shelfView = document.getElementById('bookshelfView');
    const spreadView = document.getElementById('bookSpreadView');
    const spreadStage = document.getElementById('bookSpreadStage');
    const templateImg = document.getElementById('bookTemplateImg');
    const spineButtons = Array.from(document.querySelectorAll('#bookshelfGrid .book-spine'));

    const backBtn = document.getElementById('backToShelfBtn');
    const prevBtn = document.getElementById('prevBookBtn');
    const nextBtn = document.getElementById('nextBookBtn');
    const counterEl = document.getElementById('spreadCounter');

    const imageSlot = document.getElementById('bookImageSlot');
    const imageCaption = document.getElementById('bookImageCaption');
    const volTag = document.getElementById('bookVolTag');
    const spreadTitle = document.getElementById('bookSpreadTitle');
    const spreadBody = document.getElementById('bookSpreadBody');

    if (!shelfView || !spreadView || spineButtons.length === 0) return;

    let activeBookId = null;

    // Optional custom PNG book template hook
    if (BOOK_TEMPLATE_PNG && spreadStage && templateImg) {
      templateImg.src = BOOK_TEMPLATE_PNG;
      spreadStage.classList.add('has-custom-template');
    }

    // Hydrate bookshelf buttons from BOOKS_DATA
    spineButtons.forEach((btn) => {
      const id = Number(btn.getAttribute('data-book-id'));
      const book = BOOKS_DATA.find((b) => b.id === id);
      if (!book) return;

      const volSpan = btn.querySelector('.spine-vol');
      const titleSpan = btn.querySelector('.spine-title');
      if (volSpan) volSpan.textContent = book.volume.replace('Vol. ', '');
      if (titleSpan) titleSpan.textContent = book.spineTitle;
      btn.setAttribute('aria-label', `Open ${book.spineTitle}`);
    });

    function buildPlaceholderNode() {
      const wrapper = document.createDocumentFragment();
      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 48 48');
      svg.setAttribute('width', '42');
      svg.setAttribute('height', '42');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.6');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');

      const rect = document.createElementNS(svgNS, 'rect');
      rect.setAttribute('x', '6');
      rect.setAttribute('y', '10');
      rect.setAttribute('width', '36');
      rect.setAttribute('height', '28');
      rect.setAttribute('rx', '4');

      const circle = document.createElementNS(svgNS, 'circle');
      circle.setAttribute('cx', '17');
      circle.setAttribute('cy', '20');
      circle.setAttribute('r', '3');

      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', 'm10 34 9-9 7 7 5-5 11 11');

      svg.appendChild(rect);
      svg.appendChild(circle);
      svg.appendChild(path);

      const titleSpan = document.createElement('span');
      titleSpan.className = 'placeholder-title';
      titleSpan.textContent = 'Image Placeholder';

      const subSpan = document.createElement('span');
      subSpan.className = 'placeholder-sub';
      subSpan.textContent = 'Add photo path in js/main.js';

      wrapper.appendChild(svg);
      wrapper.appendChild(titleSpan);
      wrapper.appendChild(subSpan);
      return wrapper;
    }

    function renderBookSpread(book) {
      if (!book) return;
      activeBookId = book.id;

      if (counterEl) {
        counterEl.textContent = `${book.volume} / 0${BOOKS_DATA.length}`;
      }
      if (volTag) volTag.textContent = book.volume;
      if (spreadTitle) spreadTitle.textContent = book.spreadTitle;
      if (imageCaption) imageCaption.textContent = book.imageCaption;

      if (imageSlot) {
        imageSlot.textContent = '';
        if (book.image) {
          const img = document.createElement('img');
          img.src = book.image;
          img.alt = book.imageAlt || book.spreadTitle;
          imageSlot.appendChild(img);
        } else {
          imageSlot.appendChild(buildPlaceholderNode());
        }
      }

      if (spreadBody) {
        spreadBody.textContent = '';
        book.paragraphs.forEach((text) => {
          const p = document.createElement('p');
          p.textContent = text;
          spreadBody.appendChild(p);
        });

        if (book.link && book.link.url) {
          const linkWrap = document.createElement('p');
          linkWrap.className = 'book-spread-link-wrap';
          const anchor = document.createElement('a');
          anchor.href = book.link.url;
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          anchor.className = 'book-spread-link ripple-host';
          anchor.textContent = book.link.label || book.link.url;
          linkWrap.appendChild(anchor);
          spreadBody.appendChild(linkWrap);
        }
      }
    }

    function openBook(bookId) {
      const book = BOOKS_DATA.find((b) => b.id === bookId);
      if (!book) return;

      renderBookSpread(book);
      shelfView.setAttribute('hidden', '');
      spreadView.removeAttribute('hidden');

      if (backBtn) {
        backBtn.focus();
      }
    }

    function closeBook() {
      const lastId = activeBookId;
      activeBookId = null;
      spreadView.setAttribute('hidden', '');
      shelfView.removeAttribute('hidden');

      if (lastId !== null) {
        const lastSpine = spineButtons.find(
          (btn) => Number(btn.getAttribute('data-book-id')) === lastId
        );
        if (lastSpine) lastSpine.focus();
      }
    }

    spineButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-book-id'));
        openBook(id);
      });
    });

    if (backBtn) {
      backBtn.addEventListener('click', closeBook);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (activeBookId === null) return;
        const currentIdx = BOOKS_DATA.findIndex((b) => b.id === activeBookId);
        const prevIdx = (currentIdx - 1 + BOOKS_DATA.length) % BOOKS_DATA.length;
        renderBookSpread(BOOKS_DATA[prevIdx]);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (activeBookId === null) return;
        const currentIdx = BOOKS_DATA.findIndex((b) => b.id === activeBookId);
        const nextIdx = (currentIdx + 1) % BOOKS_DATA.length;
        renderBookSpread(BOOKS_DATA[nextIdx]);
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !spreadView.hasAttribute('hidden')) {
        closeBook();
      }
    });
  }

  /* ========================================================================
     6. SUBTLE WATER-RIPPLE HOVER & INTERACTION EFFECT
     ======================================================================== */
  function initWaterRipples() {
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const cooldownMap = new WeakMap();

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
      spawnRipple(host, event.clientX, event.clientY);
    });

    document.addEventListener('pointerdown', (event) => {
      const host = event.target && event.target.closest ? event.target.closest('.ripple-host') : null;
      if (!host) return;
      cooldownMap.set(host, performance.now());
      spawnRipple(host, event.clientX, event.clientY);
    });
  }

  /* ========================================================================
     Initialize All Modules
     ======================================================================== */
  initWelcomeGate();
  initThemeSwitcher();
  initScrollProgressAndSpy();
  initBookshelf();
  initWaterRipples();
});
