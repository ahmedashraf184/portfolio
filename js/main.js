/**
 * ============================================================================
 * MAIN PORTFOLIO CONTROLLER
 * ============================================================================
 * Handles dynamic rendering (Certificates, Experience, Skills, Projects,
 * Testimonials, Services), navigation state, animations, contact mailto form,
 * and interactive visual polish.
 * ============================================================================
 */

(function () {
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isFinePointer = () =>
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let activeExpFilter = 'all';
  let activeProjectFilter = 'all';
  let revealObserver = null;

  /* --------------------------------------------------------------------------
     Utility: Safe HTML Escaping
     -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* --------------------------------------------------------------------------
     Preloader
     -------------------------------------------------------------------------- */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const hide = () => {
      preloader.classList.add('is-hidden');
      document.body.classList.remove('is-loading');
    };

    if (prefersReducedMotion()) {
      hide();
      return;
    }

    if (document.readyState === 'complete') {
      window.setTimeout(hide, 220);
    } else {
      window.addEventListener('load', () => window.setTimeout(hide, 240), { once: true });
      // Fallback safeguard
      window.setTimeout(hide, 1500);
    }
  }

  /* --------------------------------------------------------------------------
     Navigation & Active Section Indicator
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const capsule = document.querySelector('.navbar-capsule');
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');

    const updateScrolled = () => {
      if (!capsule) return;
      capsule.classList.toggle('is-scrolled', window.scrollY > 24);
    };

    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });

    const closeDrawer = () => {
      if (!mobileToggle || !mobileDrawer) return;
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.setAttribute('aria-label', window.I18N.t('nav.menuOpen'));
      mobileDrawer.hidden = true;
    };

    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', () => {
        const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
        mobileToggle.setAttribute('aria-expanded', String(!isOpen));
        mobileToggle.setAttribute(
          'aria-label',
          window.I18N.t(!isOpen ? 'nav.menuClose' : 'nav.menuOpen')
        );
        mobileDrawer.hidden = isOpen;
      });

      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileDrawer.hidden) {
          closeDrawer();
          mobileToggle.focus();
        }
      });

      document.addEventListener('click', (e) => {
        if (!mobileDrawer.hidden && !e.target.closest('.navbar-wrapper')) {
          closeDrawer();
        }
      });
    }

    // Active section indicator via IntersectionObserver
    const sections = document.querySelectorAll('main section[id]');
    const setActiveNav = (id) => {
      document.querySelectorAll('[data-nav]').forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
      });
    };

    if ('IntersectionObserver' in window && sections.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !entry.target.hidden) {
              setActiveNav(entry.target.id);
            }
          });
        },
        {
          rootMargin: '-38% 0px -52% 0px',
          threshold: 0
        }
      );

      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  /* --------------------------------------------------------------------------
     Hydrate Profile, Portrait Placeholder, CV & Contact Links
     -------------------------------------------------------------------------- */
  function hydrateConfigBindings() {
    const cfg = window.SITE_CONFIG || {};
    const profile = cfg.profile || {};
    const contact = cfg.contact || {};

    // Portrait image + graceful placeholder
    const img = document.getElementById('hero-portrait-img');
    const placeholder = document.getElementById('hero-portrait-placeholder');
    if (img && placeholder) {
      const showPlaceholder = () => {
        img.hidden = true;
        placeholder.hidden = false;
      };
      const showImage = () => {
        if (img.naturalWidth > 0) {
          img.hidden = false;
          placeholder.hidden = true;
        } else {
          showPlaceholder();
        }
      };

      img.addEventListener('load', showImage);
      img.addEventListener('error', showPlaceholder);

      if (profile.imagePath) {
        img.src = profile.imagePath;
      }

      if (img.complete) {
        if (img.naturalWidth > 0) {
          showImage();
        } else {
          showPlaceholder();
        }
      } else {
        // Default to placeholder until image loads cleanly
        showPlaceholder();
      }
    }

    // Availability text
    const availEl = document.getElementById('hero-availability-text');
    if (availEl && profile.availability) {
      availEl.textContent = window.I18N.pick(profile.availability);
    }

    // CV link
    const cvBtn = document.getElementById('hero-cv-btn');
    if (cvBtn && profile.cvPath) {
      cvBtn.href = profile.cvPath;
      cvBtn.setAttribute('download', profile.cvFileName || 'Ahmed-Ashraf-CV.pdf');
    }

    // Contact links
    const email = contact.email || 'ahmed.ashraf.uiux@example.com';
    const whatsappHref = contact.whatsappNumber
      ? `https://wa.me/${String(contact.whatsappNumber).replace(/[^\d]/g, '')}`
      : '#contact';

    const bindings = [
      ['contact-email-link', `mailto:${email}`, email],
      ['footer-email-link', `mailto:${email}`, null],
      ['contact-whatsapp-link', whatsappHref, null],
      ['footer-whatsapp-link', whatsappHref, null],
      ['contact-linkedin-link', contact.linkedin || '#', null],
      ['footer-linkedin-link', contact.linkedin || '#', null],
      ['contact-behance-link', contact.behance || '#', null],
      ['footer-behance-link', contact.behance || '#', null],
      ['contact-dribbble-link', contact.dribbble || '#', null],
      ['footer-dribbble-link', contact.dribbble || '#', null]
    ];

    bindings.forEach(([id, href, text]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.href = href;
      if (text !== null) el.textContent = text;
    });

    const whatsappTextEl = document.getElementById('contact-whatsapp-text');
    if (whatsappTextEl && contact.whatsappDisplay) {
      whatsappTextEl.textContent = contact.whatsappDisplay;
    }

    // Dynamic Year
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* --------------------------------------------------------------------------
     Factual Portfolio Metrics (No fabricated stats)
     -------------------------------------------------------------------------- */
  function renderStats() {
    const projectsCount = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA.length : 0;
    const certsCount = Array.isArray(window.SITE_CONFIG?.certificates)
      ? window.SITE_CONFIG.certificates.length
      : 0;
    const skillsList = window.I18N.t('skills.items');
    const servicesList = window.I18N.t('services.items');

    const map = {
      'stat-projects-count': projectsCount,
      'stat-skills-count': Array.isArray(skillsList) ? skillsList.length : 10,
      'stat-certs-count': certsCount,
      'stat-services-count': Array.isArray(servicesList) ? servicesList.length : 6
    };

    Object.entries(map).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    });
  }

  /* --------------------------------------------------------------------------
     Certificates Renderer & Lightbox
     -------------------------------------------------------------------------- */
  function renderCertificates() {
    const container = document.getElementById('certificates-grid');
    if (!container) return;

    const certs = window.SITE_CONFIG?.certificates || [];
    container.innerHTML = '';

    certs.forEach((cert, idx) => {
      const card = document.createElement('article');
      card.className = 'glass-card spotlight-card cert-card reveal';
      card.style.setProperty('--reveal-delay', `${idx * 0.08}s`);

      const issuer = window.I18N.pick(cert.issuer);
      const title = window.I18N.pick(cert.title);
      const desc = window.I18N.pick(cert.description);
      const imgPath = cert.image || '';

      card.innerHTML = `
        <div class="cert-info">
          <div class="cert-issuer">${escapeHtml(issuer)}</div>
          <h4 class="cert-title">${escapeHtml(title)}</h4>
          <p class="cert-desc">${escapeHtml(desc)}</p>
        </div>
        <div class="cert-media">
          <button type="button" class="cert-media-btn" aria-label="${escapeHtml(window.I18N.t('education.viewCert'))}" hidden>
            <img src="${escapeHtml(imgPath)}" alt="${escapeHtml(title)} — ${escapeHtml(issuer)}" loading="lazy" />
            <span class="cert-media-overlay">${escapeHtml(window.I18N.t('education.viewCert'))}</span>
          </button>
          <div class="cert-placeholder">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            <span>${escapeHtml(window.I18N.t('education.certPlaceholder'))}</span>
            <code>${escapeHtml(imgPath)}</code>
          </div>
        </div>
      `;

      const mediaBtn = card.querySelector('.cert-media-btn');
      const img = card.querySelector('img');
      const placeholder = card.querySelector('.cert-placeholder');

      if (img && mediaBtn && placeholder) {
        img.addEventListener('load', () => {
          if (img.naturalWidth > 0) {
            mediaBtn.hidden = false;
            placeholder.hidden = true;
          }
        });
        img.addEventListener('error', () => {
          mediaBtn.hidden = true;
          placeholder.hidden = false;
        });
        mediaBtn.addEventListener('click', () => openImageModal(imgPath, `${title} — ${issuer}`));
      }

      container.appendChild(card);
    });

    observeReveals(container);
    bindSpotlightCards(container);
  }

  function initImageModal() {
    const modal = document.getElementById('image-modal');
    if (!modal) return;

    const closeModal = () => {
      modal.hidden = true;
      document.body.style.overflow = '';
    };

    modal.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  function openImageModal(src, title) {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('image-modal-img');
    const modalTitle = document.getElementById('image-modal-title');
    if (!modal || !modalImg || !modalTitle) return;

    modalImg.src = src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  /* --------------------------------------------------------------------------
     Experience Timeline Renderer & Filters
     -------------------------------------------------------------------------- */
  function renderExperience() {
    const timeline = document.getElementById('experience-timeline');
    if (!timeline) return;

    const entries = window.SITE_CONFIG?.experience || [];
    const filtered = activeExpFilter === 'all'
      ? entries
      : entries.filter((item) => item.type === activeExpFilter);

    timeline.innerHTML = '';

    if (!filtered.length) {
      timeline.innerHTML = `
        <div class="empty-state-card reveal is-visible">
          <h3>${escapeHtml(window.I18N.t('experience.emptyTitle'))}</h3>
          <p>${escapeHtml(window.I18N.t('experience.emptyText'))}</p>
        </div>
      `;
      return;
    }

    const typeLabels = window.I18N.t('experience.typeLabels') || {};

    filtered.forEach((item, idx) => {
      const el = document.createElement('article');
      el.className = 'glass-card spotlight-card timeline-item reveal';
      el.style.setProperty('--reveal-delay', `${idx * 0.08}s`);

      const typeLabel = typeLabels[item.type] || item.type;
      const role = window.I18N.pick(item.role);
      const org = window.I18N.pick(item.organization);
      const period = window.I18N.pick(item.period);
      const summary = window.I18N.pick(item.summary);
      const highlights = window.I18N.pick(item.highlights) || [];

      const tagsHtml = Array.isArray(highlights)
        ? highlights.map((tag) => `<span class="exp-tag">${escapeHtml(tag)}</span>`).join('')
        : '';

      el.innerHTML = `
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-top">
          <span class="exp-type-badge" data-type="${escapeHtml(item.type)}">${escapeHtml(typeLabel)}</span>
          ${period ? `<span class="exp-period">${escapeHtml(period)}</span>` : ''}
        </div>
        <h3 class="exp-role">${escapeHtml(role)}</h3>
        <div class="exp-org">${escapeHtml(org)}</div>
        <p class="exp-summary">${escapeHtml(summary)}</p>
        ${tagsHtml ? `<div class="exp-tags">${tagsHtml}</div>` : ''}
      `;

      timeline.appendChild(el);
    });

    observeReveals(timeline);
    bindSpotlightCards(timeline);
  }

  function initExperienceFilters() {
    const buttons = document.querySelectorAll('[data-exp-filter]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeExpFilter = btn.getAttribute('data-exp-filter') || 'all';
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderExperience();
      });
    });
  }

  /* --------------------------------------------------------------------------
     Skills Grid Renderer (No fake percentage bars)
     -------------------------------------------------------------------------- */
  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    const items = window.I18N.t('skills.items');
    if (!Array.isArray(items)) return;

    grid.innerHTML = '';
    items.forEach((skill, idx) => {
      const card = document.createElement('article');
      card.className = 'glass-card spotlight-card skill-card reveal';
      card.style.setProperty('--reveal-delay', `${Math.min(idx * 0.04, 0.35)}s`);

      const indexStr = String(idx + 1).padStart(2, '0');
      card.innerHTML = `
        <span class="skill-card-index">${indexStr}</span>
        <h4 class="skill-card-title">${escapeHtml(skill.name)}</h4>
        <p class="skill-card-desc">${escapeHtml(skill.desc)}</p>
      `;

      grid.appendChild(card);
    });

    observeReveals(grid);
    bindSpotlightCards(grid);
  }

  /* --------------------------------------------------------------------------
     Projects Bento Grid Renderer (Dynamic from js/projects.js)
     -------------------------------------------------------------------------- */
  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const projects = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA : [];
    const filtered = activeProjectFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeProjectFilter);

    grid.innerHTML = '';

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state-card reveal is-visible">
          <h3>${escapeHtml(window.I18N.t('projects.emptyTitle'))}</h3>
          <p>${escapeHtml(window.I18N.t('projects.emptyText'))}</p>
        </div>
      `;
      return;
    }

    const filterLabels = window.I18N.t('projects.filters') || {};
    const viewLabel = window.I18N.t('projects.viewCaseStudy');

    filtered.forEach((project, idx) => {
      const card = document.createElement('article');
      card.className = 'glass-card spotlight-card project-card reveal';
      card.setAttribute('data-bento', project.bentoSize || 'standard');
      card.style.setProperty('--reveal-delay', `${Math.min(idx * 0.07, 0.3)}s`);

      const title = window.I18N.pick(project.title);
      const desc = window.I18N.pick(project.shortDescription);
      const tag = window.I18N.pick(project.tag);
      const catLabel = filterLabels[project.category] || project.category;
      const caseStudyUrl = `projects/project-template.html?id=${encodeURIComponent(project.id)}`;
      const tools = Array.isArray(project.tools) ? project.tools.slice(0, 3) : [];

      card.innerHTML = `
        <div class="project-thumb-wrap">
          <img
            src="${escapeHtml(project.thumbnail || '')}"
            alt="${escapeHtml(title)}"
            class="project-thumb"
            loading="lazy"
          />
          <div class="project-thumb-fallback" hidden>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            <span>${escapeHtml(window.I18N.t('projects.thumbPlaceholder'))}</span>
          </div>
          <span class="project-category-badge">${escapeHtml(catLabel)}</span>
        </div>
        <div class="project-body">
          ${tag ? `<span class="project-tag">${escapeHtml(tag)}</span>` : ''}
          <h3 class="project-title">${escapeHtml(title)}</h3>
          <p class="project-desc">${escapeHtml(desc)}</p>
          <div class="project-footer">
            <div class="project-tools">
              ${tools.map((tool) => `<span class="project-tool-chip">${escapeHtml(tool)}</span>`).join('')}
            </div>
            <a href="${caseStudyUrl}" class="project-cta">
              <span>${escapeHtml(viewLabel)}</span>
              <svg class="icon-directional" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
          </div>
        </div>
      `;

      // Graceful missing thumbnail handling
      const thumbImg = card.querySelector('.project-thumb');
      const fallback = card.querySelector('.project-thumb-fallback');
      if (thumbImg && fallback) {
        if (!project.thumbnail) {
          thumbImg.hidden = true;
          fallback.hidden = false;
        } else {
          thumbImg.addEventListener('error', () => {
            thumbImg.hidden = true;
            fallback.hidden = false;
          });
        }
      }

      grid.appendChild(card);
    });

    observeReveals(grid);
    bindSpotlightCards(grid);
  }

  function initProjectFilters() {
    const buttons = document.querySelectorAll('[data-project-filter]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeProjectFilter = btn.getAttribute('data-project-filter') || 'all';
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderProjects();
      });
    });
  }

  /* --------------------------------------------------------------------------
     Testimonials Renderer (Auto-hidden when TESTIMONIALS_DATA is empty)
     -------------------------------------------------------------------------- */
  function renderTestimonials() {
    const section = document.getElementById('testimonials');
    const grid = document.getElementById('testimonials-grid');
    const navItem = document.getElementById('nav-testimonials-item');
    const mobileNavItem = document.getElementById('mobile-nav-testimonials-item');
    if (!section || !grid) return;

    const list = Array.isArray(window.TESTIMONIALS_DATA) ? window.TESTIMONIALS_DATA : [];
    const hasItems = list.length > 0;

    section.hidden = !hasItems;
    if (navItem) navItem.hidden = !hasItems;
    if (mobileNavItem) mobileNavItem.hidden = !hasItems;

    if (!hasItems) {
      grid.innerHTML = '';
      return;
    }

    grid.innerHTML = '';
    list.forEach((item, idx) => {
      const name = window.I18N.pick(item.name);
      const role = window.I18N.pick(item.role);
      const quote = window.I18N.pick(item.quote);
      const initials = name
        .split(/\s+/)
        .slice(0, 2)
        .map((n) => n.charAt(0).toUpperCase())
        .join('');

      const card = document.createElement('article');
      card.className = 'glass-card spotlight-card testimonial-card reveal';
      card.style.setProperty('--reveal-delay', `${idx * 0.08}s`);

      card.innerHTML = `
        <p class="testimonial-quote">"${escapeHtml(quote)}"</p>
        <div class="testimonial-author">
          ${
            item.image
              ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(name)}" class="testimonial-avatar" loading="lazy" />`
              : `<div class="testimonial-avatar" aria-hidden="true">${escapeHtml(initials)}</div>`
          }
          <div>
            <div class="testimonial-name">${escapeHtml(name)}</div>
            <div class="testimonial-role">${escapeHtml(role)}</div>
          </div>
        </div>
      `;

      const avatarImg = card.querySelector('img.testimonial-avatar');
      if (avatarImg) {
        avatarImg.addEventListener('error', () => {
          const fallback = document.createElement('div');
          fallback.className = 'testimonial-avatar';
          fallback.setAttribute('aria-hidden', 'true');
          fallback.textContent = initials;
          avatarImg.replaceWith(fallback);
        });
      }

      grid.appendChild(card);
    });

    observeReveals(grid);
    bindSpotlightCards(grid);
  }

  /* --------------------------------------------------------------------------
     Services Grid Renderer (6 Services with Crisp Inline SVG Icons)
     -------------------------------------------------------------------------- */
  const SERVICE_ICONS = [
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="3"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><rect x="4" y="13" width="6" height="7" rx="1"/><rect x="14" y="13" width="6" height="7" rx="1"/></svg>'
  ];

  function renderServices() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;

    const items = window.I18N.t('services.items');
    if (!Array.isArray(items)) return;

    grid.innerHTML = '';
    items.forEach((service, idx) => {
      const card = document.createElement('article');
      card.className = 'glass-card spotlight-card service-card reveal';
      card.style.setProperty('--reveal-delay', `${idx * 0.06}s`);

      card.innerHTML = `
        <div class="card-icon-badge" aria-hidden="true">${SERVICE_ICONS[idx % SERVICE_ICONS.length]}</div>
        <h3 class="card-title">${escapeHtml(service.title)}</h3>
        <p class="card-text">${escapeHtml(service.desc)}</p>
      `;

      grid.appendChild(card);
    });

    observeReveals(grid);
    bindSpotlightCards(grid);
  }

  /* --------------------------------------------------------------------------
     Contact Form (Frontend Validation + Honest Mailto Fallback) & Copy Email
     -------------------------------------------------------------------------- */
  function initContact() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const email = window.SITE_CONFIG?.contact?.email || '';
        if (!email) return;
        try {
          await navigator.clipboard.writeText(email);
          copyBtn.textContent = window.I18N.t('contact.copiedEmail');
          window.setTimeout(() => {
            copyBtn.textContent = window.I18N.t('contact.copyEmail');
          }, 2000);
        } catch (_err) {
          // Fallback selection if clipboard API is unavailable
          window.location.href = `mailto:${email}`;
        }
      });
    }

    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');
    const statusBox = document.getElementById('form-status');

    const setError = (input, errorId, message) => {
      const errEl = document.getElementById(errorId);
      if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (errEl) errEl.textContent = message || '';
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (statusBox) statusBox.hidden = true;

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      let isValid = true;

      if (name.length < 2) {
        setError(nameInput, 'error-name', window.I18N.t('contact.errors.nameRequired'));
        isValid = false;
      } else {
        setError(nameInput, 'error-name', '');
      }

      if (!emailRegex.test(email)) {
        setError(emailInput, 'error-email', window.I18N.t('contact.errors.emailInvalid'));
        isValid = false;
      } else {
        setError(emailInput, 'error-email', '');
      }

      if (!subject) {
        setError(subjectInput, 'error-subject', window.I18N.t('contact.errors.subjectRequired'));
        isValid = false;
      } else {
        setError(subjectInput, 'error-subject', '');
      }

      if (message.length < 10) {
        setError(messageInput, 'error-message', window.I18N.t('contact.errors.messageRequired'));
        isValid = false;
      } else {
        setError(messageInput, 'error-message', '');
      }

      if (!isValid) return;

      const targetEmail = window.SITE_CONFIG?.contact?.email || 'ahmed.ashraf.uiux@example.com';
      const bodyText = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

      if (statusBox) {
        statusBox.textContent = window.I18N.t('contact.successMailto');
        statusBox.hidden = false;
      }

      window.location.href = mailtoUrl;
    });
  }

  /* --------------------------------------------------------------------------
     Back To Top
     -------------------------------------------------------------------------- */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal (IntersectionObserver)
     -------------------------------------------------------------------------- */
  function observeReveals(scope = document) {
    const nodes = scope.querySelectorAll('.reveal:not(.is-visible)');
    if (!nodes.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );
    }

    nodes.forEach((n) => revealObserver.observe(n));
  }

  /* --------------------------------------------------------------------------
     Card Spotlight Glow & Magnetic Buttons & Custom Cursor
     -------------------------------------------------------------------------- */
  function bindSpotlightCards(scope = document) {
    if (!isFinePointer() || prefersReducedMotion()) return;
    scope.querySelectorAll('.spotlight-card').forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = 'true';
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });
  }

  function initMagneticButtons() {
    if (!isFinePointer() || prefersReducedMotion()) return;
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  function initCustomCursor() {
    if (!isFinePointer() || prefersReducedMotion()) return;
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let active = false;

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      if (active) requestAnimationFrame(animate);
    };

    document.addEventListener('pointermove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;

      if (!active) {
        active = true;
        ringX = mouseX;
        ringY = mouseY;
        document.body.classList.add('has-custom-cursor');
        requestAnimationFrame(animate);
      }

      const interactive = e.target.closest('a, button, input, textarea, [role="tab"]');
      document.body.classList.toggle('cursor-hover', Boolean(interactive));
    });

    document.addEventListener('mouseleave', () => {
      active = false;
      document.body.classList.remove('has-custom-cursor', 'cursor-hover');
    });
  }

  /* --------------------------------------------------------------------------
     Subtle Floating Blue Particles (Hero Canvas)
     -------------------------------------------------------------------------- */
  function initParticles() {
    const canvas = document.getElementById('hero-particles');
    const hero = document.getElementById('home');
    if (!canvas || !hero || prefersReducedMotion()) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    let isHeroVisible = true;

    const createParticles = () => {
      const count = Math.min(36, Math.max(16, Math.floor(width / 42)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.8,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        alpha: Math.random() * 0.45 + 0.15
      }));
    };

    const resize = () => {
      width = canvas.width = hero.clientWidth;
      height = canvas.height = hero.clientHeight;
      createParticles();
    };

    const draw = () => {
      if (!isHeroVisible) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(77, 159, 255, ${p.alpha})`;
        ctx.fill();
      });
      rafId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if ('IntersectionObserver' in window) {
      const heroObs = new IntersectionObserver((entries) => {
        isHeroVisible = entries[0].isIntersecting;
        if (isHeroVisible && !rafId) {
          draw();
        }
      });
      heroObs.observe(hero);
    }

    draw();
  }

  /* --------------------------------------------------------------------------
     Render All Dynamic Sections & Re-render on Language Change
     -------------------------------------------------------------------------- */
  function renderDynamicSections() {
    hydrateConfigBindings();
    renderStats();
    renderCertificates();
    renderExperience();
    renderSkills();
    renderProjects();
    renderTestimonials();
    renderServices();
  }

  function init() {
    initPreloader();
    initNavigation();
    initImageModal();
    initExperienceFilters();
    initProjectFilters();
    initContact();
    initBackToTop();
    renderDynamicSections();
    observeReveals(document);
    bindSpotlightCards(document);
    initMagneticButtons();
    initCustomCursor();
    initParticles();

    document.addEventListener('languagechange', () => {
      renderDynamicSections();
      observeReveals(document);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
