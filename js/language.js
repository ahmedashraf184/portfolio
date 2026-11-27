/**
 * ============================================================================
 * LANGUAGE & RTL / LTR CONTROLLER
 * ============================================================================
 * Handles English (LTR) and Arabic (RTL) switching, localStorage persistence,
 * DOM text hydration, and dispatches 'languagechange' for dynamic components.
 * ============================================================================
 */

(function () {
  const STORAGE_KEY = 'ahmed_portfolio_lang';
  const SUPPORTED_LANGS = ['en', 'ar'];

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED_LANGS.includes(saved) ? saved : 'en';
    } catch (_err) {
      return 'en';
    }
  }

  let currentLang = getSavedLanguage();

  function getNestedValue(obj, path) {
    if (!obj || !path) return undefined;
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function t(path, lang = currentLang) {
    const dict = window.TRANSLATIONS || {};
    const primary = getNestedValue(dict[lang], path);
    if (primary !== undefined) return primary;
    return getNestedValue(dict.en, path) ?? path;
  }

  function pick(value, lang = currentLang) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    if (typeof value === 'object') {
      if (value[lang] !== undefined) return value[lang];
      if (value.en !== undefined) return value.en;
    }
    return '';
  }

  function applyTranslations() {
    const html = document.documentElement;
    const isArabic = currentLang === 'ar';

    html.lang = currentLang;
    html.dir = isArabic ? 'rtl' : 'ltr';

    // Update page title & meta description on index page
    const isCaseStudy = document.body.classList.contains('case-study-page');
    if (!isCaseStudy) {
      document.title = t('meta.homeTitle');
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) descMeta.setAttribute('content', t('meta.homeDescription'));
    }

    // Hydrate all [data-i18n] nodes
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const translated = t(key);
      if (typeof translated === 'string') {
        el.textContent = translated;
      }
    });

    // Hydrate [data-i18n-placeholder] inputs
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const translated = t(key);
      if (typeof translated === 'string') {
        el.setAttribute('placeholder', translated);
      }
    });

    // Update language toggle accessibility attribute
    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-label', t('nav.langAria'));
    }
  }

  function setLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang) || lang === currentLang) return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_err) {
      // Ignore storage failures in restricted contexts
    }

    document.body.classList.add('is-lang-switching');
    window.setTimeout(() => {
      applyTranslations();
      document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: currentLang } }));
      window.setTimeout(() => {
        document.body.classList.remove('is-lang-switching');
      }, 60);
    }, 110);
  }

  function toggleLanguage() {
    setLanguage(currentLang === 'en' ? 'ar' : 'en');
  }

  function initLanguageSwitcher() {
    applyTranslations();
    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', toggleLanguage);
    }
  }

  window.I18N = {
    getLang: () => currentLang,
    t,
    pick,
    applyTranslations,
    setLanguage,
    toggleLanguage
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguageSwitcher);
  } else {
    initLanguageSwitcher();
  }
})();
