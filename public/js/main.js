(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  /* ========================================================================
     1. Two-State Color Scheme Toggle (Modern <meta name="color-scheme"> model)
     ======================================================================== */
  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggleBtn = document.getElementById('theme-toggle');

  const getStoredScheme = () => {
    try {
      const val = localStorage.getItem('color-scheme');
      return val === 'light' || val === 'dark' ? val : null;
    } catch (_) {
      return null;
    }
  };

  const getSystemScheme = () => (prefersDarkQuery.matches ? 'dark' : 'light');

  const applyScheme = (scheme) => {
    if (!metaColorScheme) return;
    metaColorScheme.content = scheme || 'light dark';
  };

  themeToggleBtn?.addEventListener('click', () => {
    const currentRendered = getStoredScheme() ?? getSystemScheme();
    const target = currentRendered === 'dark' ? 'light' : 'dark';
    const system = getSystemScheme();

    try {
      if (target === system) {
        localStorage.removeItem('color-scheme');
        applyScheme(null);
      } else {
        localStorage.setItem('color-scheme', target);
        applyScheme(target);
      }
    } catch (_) {
      applyScheme(target);
    }
  });

  window.addEventListener('storage', (event) => {
    if (event.key === 'color-scheme') {
      applyScheme(event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null);
    }
  });

  /* ========================================================================
     2. Mobile Navigation Drawer
     ======================================================================== */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  const setMobileMenuOpen = (open) => {
    if (!mobileMenuBtn || !mobileNav) return;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
  };

  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    setMobileMenuOpen(!isOpen);
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMobileMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenuBtn?.getAttribute('aria-expanded') === 'true') {
      setMobileMenuOpen(false);
      mobileMenuBtn.focus();
    }
  });

  /* ========================================================================
     3. Scroll Progress Bar Fallback (only when native scroll() unsupported)
     ======================================================================== */
  const progressBar = document.getElementById('scroll-progress');
  if (
    progressBar &&
    !CSS.supports('animation-timeline', 'scroll()') &&
    !prefersReducedMotion.matches
  ) {
    let ticking = false;
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  /* ========================================================================
     4. Scroll Reveal Fallback (only when native view() timeline unsupported)
     ======================================================================== */
  const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  if (!supportsViewTimeline && !prefersReducedMotion.matches) {
    document.documentElement.classList.add('io-reveal-ready');
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     5. Ambient Hero Aurora & Cursor-Tracking Spotlight Cards
     ======================================================================== */
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (canHover && !prefersReducedMotion.matches) {
    const heroSection = document.querySelector('.hero');
    const heroAurora = document.getElementById('hero-aurora');

    if (heroSection && heroAurora) {
      let heroRaf = 0;
      heroSection.addEventListener(
        'pointermove',
        (event) => {
          if (heroRaf) return;
          const { clientX, clientY } = event;
          heroRaf = requestAnimationFrame(() => {
            const rect = heroSection.getBoundingClientRect();
            const x = ((clientX - rect.left) / rect.width) * 100;
            const y = ((clientY - rect.top) / rect.height) * 100;
            heroAurora.style.setProperty('--mx', `${x.toFixed(1)}%`);
            heroAurora.style.setProperty('--my', `${y.toFixed(1)}%`);
            heroRaf = 0;
          });
        },
        { passive: true }
      );
    }

    document.querySelectorAll('.spotlight-card').forEach((card) => {
      let cardRaf = 0;
      card.addEventListener(
        'pointermove',
        (event) => {
          if (cardRaf) return;
          const { clientX, clientY } = event;
          cardRaf = requestAnimationFrame(() => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--card-x', `${(clientX - rect.left).toFixed(1)}px`);
            card.style.setProperty('--card-y', `${(clientY - rect.top).toFixed(1)}px`);
            cardRaf = 0;
          });
        },
        { passive: true }
      );
    });
  }

  /* ========================================================================
     6. Animated Executive Impact Counters
     ======================================================================== */
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length > 0 && !prefersReducedMotion.matches) {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          const target = Number(el.dataset.target || 0);
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
          const duration = 900;
          const start = performance.now();

          const tick = (now) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * eased);
            el.textContent = `${prefix}${current}${suffix}`;
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              el.textContent = `${prefix}${target}${suffix}`;
            }
          };

          requestAnimationFrame(tick);
          obs.unobserve(el);
        }
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  }

  /* ========================================================================
     7. Dynamic Speaking Additions (from data.js) & Category Filter Pills
     ======================================================================== */
  const speakingGrid = document.getElementById('speaking-grid');
  const extraTalks = window.SITE_DATA?.extraSpeakingEngagements || [];

  if (speakingGrid && extraTalks.length > 0) {
    for (const talk of extraTalks) {
      const article = document.createElement('article');
      article.className = 'card spotlight-card talk-card';
      article.dataset.category = talk.category || 'all';
      article.innerHTML = `
        <div class="card-meta-row">
          <span class="tag"></span>
          <span class="card-location"></span>
        </div>
        <h3 class="card-title"></h3>
        <p class="card-body"></p>
        <div class="card-footer">
          <span class="card-topics-label"></span>
          <a class="btn btn-ghost btn-sm"></a>
        </div>
      `;
      article.querySelector('.tag').textContent = talk.badge || 'Speaking';
      article.querySelector('.card-location').textContent = talk.location || '';
      article.querySelector('.card-title').textContent = talk.title || '';
      article.querySelector('.card-body').textContent = talk.summary || '';
      article.querySelector('.card-topics-label').textContent = talk.topics || '';
      const linkEl = article.querySelector('.card-footer a');
      if (talk.link) {
        linkEl.href = talk.link;
        linkEl.target = '_blank';
        linkEl.rel = 'noopener noreferrer';
        linkEl.textContent = 'View ↗';
      } else {
        linkEl.href = '#inquiry-form';
        linkEl.dataset.preselectTopic = 'Speaking / Keynote Invitation';
        linkEl.textContent = 'Inquire →';
      }
      speakingGrid.appendChild(article);
    }
  }

  const filterPills = document.querySelectorAll('.filter-pill');
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const selected = pill.dataset.filter;
      filterPills.forEach((p) => p.setAttribute('aria-pressed', String(p === pill)));
      document.querySelectorAll('.talk-card').forEach((card) => {
        const match = selected === 'all' || card.dataset.category === selected;
        card.hidden = !match;
      });
    });
  });

  /* ========================================================================
     8. Native Top-Layer Modal Dialogs (Speaker Kit) + Cross-Browser Fallbacks
     ======================================================================== */
  let supportsDisplayTransition;
  const canTransitionDisplay = () => {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  };

  const supportsTopLayerExit = () =>
    Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());

  const closeTopLayer = async (dialog) => {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 600))
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  };

  const wireDialog = (dialog) => {
    if (!dialog) return;

    // Route Esc / native cancel through exit animation fallback
    dialog.addEventListener('cancel', (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeTopLayer(dialog);
      }
    });

    // Mandatory Safari fallback for closedby="any" light dismiss
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) closeTopLayer(dialog);
      });
    }

    dialog.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => closeTopLayer(dialog));
    });
  };

  const speakerKitDialog = document.getElementById('speaker-kit-dialog');
  wireDialog(speakerKitDialog);

  document.getElementById('open-speaker-kit')?.addEventListener('click', () => {
    speakerKitDialog?.showModal();
  });

  // Copy bio buttons inside Speaker Kit
  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        btn.textContent = 'Copied ✓';
      } catch (_) {
        btn.textContent = 'Select & Copy';
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 2000);
    });
  });

  /* ========================================================================
     9. Inquiry Topic Pre-Selection & Accessible Form Validation + Netlify AJAX
     ======================================================================== */
  const contactForm = document.getElementById('contact-form');
  const topicSelect = document.getElementById('topic');
  const topicChips = document.querySelectorAll('.topic-chip');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  const selectInquiryTopic = (topicValue) => {
    if (!topicSelect) return;
    topicSelect.value = topicValue;
    topicChips.forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.topic === topicValue));
    });
  };

  topicChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      selectInquiryTopic(chip.dataset.topic);
    });
  });

  topicSelect?.addEventListener('change', () => {
    selectInquiryTopic(topicSelect.value);
  });

  document.querySelectorAll('[data-preselect-topic]').forEach((el) => {
    el.addEventListener('click', () => {
      selectInquiryTopic(el.dataset.preselectTopic);
      if (el.hasAttribute('data-focus-form')) {
        document.getElementById('name')?.focus();
      }
    });
  });

  document.getElementById('speaker-kit-inquire')?.addEventListener('click', async () => {
    await closeTopLayer(speakerKitDialog);
    selectInquiryTopic('Speaking / Keynote Invitation');
    document.getElementById('inquiry-form')?.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
    document.getElementById('name')?.focus({ preventScroll: true });
  });

  // Modern ARIA sync for :user-invalid (with fallback for older browsers)
  if (contactForm) {
    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.classList.add('visually-hidden');
    document.body.append(announcer);
    let announceTimer;
    let announcedField;

    const spokenText = (node) => {
      const copy = node.cloneNode(true);
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy.querySelectorAll('[role="img"][aria-label]').forEach((n) =>
        n.replaceWith(`${n.getAttribute('aria-label')}: `)
      );
      return copy.textContent.replace(/\s+/g, ' ').trim();
    };

    const announceError = (el) => {
      const error = document.getElementById(el.dataset.error);
      if (!error) return;
      const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
      clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = label + spokenText(error);
      }, 450);
    };

    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const flagged = new WeakSet();
    const announced = new WeakSet();

    const syncAria = (el, announce = false, forceCheck = false) => {
      if (!el.matches?.('input, select, textarea') || el.type === 'hidden') return;
      let invalid = false;
      if (supportsUserInvalid && !forceCheck) {
        invalid = el.matches(':user-invalid');
      } else {
        invalid = !el.validity.valid;
        el.classList.toggle('user-invalid-fallback', invalid);
        el.classList.toggle('user-valid-fallback', !invalid);
      }

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    contactForm.querySelectorAll('input:not([type="hidden"]), select, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    contactForm.addEventListener('blur', (e) => syncAria(e.target, true), true);
    contactForm.addEventListener('input', (e) => {
      if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
    });
    contactForm.addEventListener('change', (e) => syncAria(e.target, true), true);

    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const fields = [...contactForm.querySelectorAll('input:not([type="hidden"]):not([name="bot-field"]), select, textarea')];
      let firstInvalid = null;

      for (const field of fields) {
        if (!field.checkValidity()) {
          announced.add(field);
          syncAria(field, false, true);
          if (!firstInvalid) firstInvalid = field;
        } else {
          syncAria(field, false, false);
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
      if (formStatus) {
        formStatus.hidden = true;
        formStatus.className = 'form-status';
      }

      try {
        const formData = new FormData(contactForm);
        const body = new URLSearchParams(formData).toString();
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        contactForm.reset();
        selectInquiryTopic('Speaking / Keynote Invitation');
        fields.forEach((f) => {
          f.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          f.setAttribute('aria-invalid', 'false');
          linkError(f, false);
        });

        if (formStatus) {
          formStatus.textContent =
            'Thank you — your inquiry has been received. Daniele will respond personally.';
          formStatus.className = 'form-status is-success';
          formStatus.hidden = false;
        }
      } catch (_) {
        if (formStatus) {
          formStatus.innerHTML =
            'Unable to submit directly right now (Netlify Forms requires a live Netlify deployment). You can connect directly via <a href="https://www.linkedin.com/in/danielegalluccio" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">LinkedIn</a>.';
          formStatus.className = 'form-status is-error';
          formStatus.hidden = false;
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    });
  }

  /* ========================================================================
     11. Active Nav Link Highlighting & Dynamic Year
     ======================================================================== */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = `#${entry.target.id}`;
          navLinks.forEach((a) => {
            if (a.getAttribute('href') === id) {
              a.setAttribute('aria-current', 'true');
            } else {
              a.removeAttribute('aria-current');
            }
          });
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
})();
