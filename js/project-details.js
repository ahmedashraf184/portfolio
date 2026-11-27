/**
 * ============================================================================
 * CASE STUDY PAGE CONTROLLER
 * ============================================================================
 * Reads `?id=<project-id>` from the URL, resolves the project from
 * window.PROJECTS_DATA, and dynamically renders only the Case Study sections
 * that contain actual content. Supports full EN / AR switching.
 * ============================================================================
 */

(function () {
  const SECTION_ORDER = [
    'overview',
    'goals',
    'problemStatement',
    'uxResearch',
    'userPersonas',
    'userJourney',
    'userFlow',
    'informationArchitecture',
    'wireframes',
    'uiDesign',
    'interactivePrototype',
    'finalSolution'
  ];

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getProjectIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
  }

  function hasSectionContent(sectionData) {
    if (!sectionData) return false;
    if (typeof sectionData === 'string') return sectionData.trim().length > 0;
    if (typeof sectionData === 'object') {
      const text = window.I18N.pick(sectionData);
      if (typeof text === 'string' && text.trim().length > 0) return true;
      if (sectionData.items) {
        const items = window.I18N.pick(sectionData.items);
        if (Array.isArray(items) && items.length > 0) return true;
      }
      if (Array.isArray(sectionData.images) && sectionData.images.length > 0) return true;
    }
    return false;
  }

  function renderSectionBody(sectionData) {
    let html = '';

    const text = typeof sectionData === 'string'
      ? sectionData
      : (sectionData.en !== undefined || sectionData.ar !== undefined)
        ? window.I18N.pick(sectionData)
        : sectionData.text
          ? window.I18N.pick(sectionData.text)
          : '';

    if (typeof text === 'string' && text.trim()) {
      html += `<p class="case-section-text">${escapeHtml(text)}</p>`;
    }

    if (sectionData && sectionData.items) {
      const items = window.I18N.pick(sectionData.items);
      if (Array.isArray(items) && items.length) {
        html += `<ul class="case-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
      }
    }

    if (sectionData && Array.isArray(sectionData.images) && sectionData.images.length) {
      html += `
        <div class="case-images-grid">
          ${sectionData.images
            .map((src) => `<img src="../${escapeHtml(src)}" alt="" loading="lazy" />`)
            .join('')}
        </div>
      `;
    }

    return html;
  }

  function renderCaseStudy() {
    const root = document.getElementById('case-study-root');
    if (!root) return;

    const projects = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA : [];
    const targetId = getProjectIdFromUrl();
    const projectIndex = projects.findIndex((p) => p.id === targetId);
    const project = projectIndex >= 0 ? projects[projectIndex] : null;

    if (!project) {
      document.title = window.I18N.t('caseStudy.notFoundTitle');
      root.innerHTML = `
        <div class="case-not-found">
          <h1>${escapeHtml(window.I18N.t('caseStudy.notFoundTitle'))}</h1>
          <p>${escapeHtml(window.I18N.t('caseStudy.notFoundDesc'))}</p>
          <a href="../index.html#projects" class="btn btn-primary">${escapeHtml(window.I18N.t('caseStudy.returnHome'))}</a>
        </div>
      `;
      return;
    }

    const title = window.I18N.pick(project.title);
    const summary = window.I18N.pick(project.shortDescription);
    const role = window.I18N.pick(project.role) || 'UI/UX Designer';
    const tag = window.I18N.pick(project.tag) || '';
    const filterLabels = window.I18N.t('projects.filters') || {};
    const categoryLabel = filterLabels[project.category] || project.category;
    const tools = Array.isArray(project.tools) ? project.tools.join(', ') : '';

    document.title = `${title} — ${window.I18N.t('nav.brand')}`;

    const sectionLabels = window.I18N.t('caseStudy.sections') || {};
    const caseData = project.caseStudy || {};

    const activeSections = SECTION_ORDER.filter((key) => hasSectionContent(caseData[key]));

    const tocHtml = activeSections
      .map(
        (key) =>
          `<li><a href="#section-${key}" class="case-toc-link">${escapeHtml(sectionLabels[key] || key)}</a></li>`
      )
      .join('');

    const sectionsHtml = activeSections
      .map(
        (key) => `
          <article id="section-${key}" class="glass-card case-section-card">
            <h2 class="case-section-title">${escapeHtml(sectionLabels[key] || key)}</h2>
            ${renderSectionBody(caseData[key])}
          </article>
        `
      )
      .join('');

    const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
    const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

    const coverSrc = project.thumbnail ? `../${project.thumbnail}` : '';

    root.innerHTML = `
      <header class="case-hero">
        <div class="case-hero-meta">
          <span class="badge-blue">${escapeHtml(categoryLabel)}</span>
          ${tag ? `<span class="pill-tag">${escapeHtml(tag)}</span>` : ''}
        </div>

        <h1 class="case-hero-title">${escapeHtml(title)}</h1>
        <p class="case-hero-summary">${escapeHtml(summary)}</p>

        <dl class="case-meta-grid">
          <div class="case-meta-item">
            <dt>${escapeHtml(window.I18N.t('caseStudy.roleLabel'))}</dt>
            <dd>${escapeHtml(role)}</dd>
          </div>
          <div class="case-meta-item">
            <dt>${escapeHtml(window.I18N.t('caseStudy.categoryLabel'))}</dt>
            <dd>${escapeHtml(categoryLabel)}</dd>
          </div>
          <div class="case-meta-item">
            <dt>${escapeHtml(window.I18N.t('caseStudy.toolsLabel'))}</dt>
            <dd>${escapeHtml(tools || 'Figma')}</dd>
          </div>
          <div class="case-meta-item">
            <dt>${escapeHtml(window.I18N.t('caseStudy.tagLabel'))}</dt>
            <dd>${escapeHtml(tag || categoryLabel)}</dd>
          </div>
        </dl>

        ${
          project.prototypeUrl
            ? `<div style="margin-bottom: 1.75rem;">
                 <a href="${escapeHtml(project.prototypeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                   <span>${escapeHtml(window.I18N.t('caseStudy.prototypeBtn'))}</span>
                 </a>
               </div>`
            : ''
        }

        ${
          coverSrc
            ? `<div class="case-cover-frame">
                 <img id="case-cover-img" src="${escapeHtml(coverSrc)}" alt="${escapeHtml(title)}" />
               </div>`
            : ''
        }
      </header>

      <div class="case-layout">
        <aside class="case-toc" aria-label="${escapeHtml(window.I18N.t('caseStudy.contentsTitle'))}">
          <h2 class="case-toc-title">${escapeHtml(window.I18N.t('caseStudy.contentsTitle'))}</h2>
          <ul class="case-toc-list">${tocHtml}</ul>
        </aside>

        <div class="case-sections">
          ${sectionsHtml}
        </div>
      </div>

      <nav class="case-pager" aria-label="Case study pagination">
        ${
          prevProject
            ? `<a href="project-template.html?id=${encodeURIComponent(prevProject.id)}" class="case-pager-link">
                 <span class="case-pager-label">${escapeHtml(window.I18N.t('caseStudy.prevProject'))}</span>
                 <span class="case-pager-title">${escapeHtml(window.I18N.pick(prevProject.title))}</span>
               </a>`
            : '<div></div>'
        }
        ${
          nextProject
            ? `<a href="project-template.html?id=${encodeURIComponent(nextProject.id)}" class="case-pager-link is-next">
                 <span class="case-pager-label">${escapeHtml(window.I18N.t('caseStudy.nextProject'))}</span>
                 <span class="case-pager-title">${escapeHtml(window.I18N.pick(nextProject.title))}</span>
               </a>`
            : '<div></div>'
        }
      </nav>
    `;

    // Hide cover frame cleanly if image fails to load
    const coverImg = document.getElementById('case-cover-img');
    if (coverImg) {
      coverImg.addEventListener('error', () => {
        coverImg.closest('.case-cover-frame')?.remove();
      });
    }

    // Dynamic Year & Back to Top
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function init() {
    renderCaseStudy();

    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    document.addEventListener('languagechange', renderCaseStudy);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
