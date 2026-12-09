// i18n loader — fetches translations from i18n/{lang}.json and applies them to [data-i18n] elements
(function () {
  'use strict';

  var I18N_CACHE = {};

  function getLang() {
    try {
      var prefs = JSON.parse(localStorage.getItem('evora_prefs') || '{}');
      if (prefs.language === 'ur') return 'ur';
    } catch (e) {}
    return document.documentElement.getAttribute('lang') || 'en';
  }

  // Helper: get value from nested object using dot-notation key
  function getNested(obj, key) {
    var parts = key.split('.');
    var current = obj;
    for (var i = 0; i < parts.length; i++) {
      if (current === undefined || typeof current !== 'object' || !(parts[i] in current)) return undefined;
      current = current[parts[i]];
    }
    return current;
  }

  function loadLanguage(lang) {
    if (I18N_CACHE[lang]) return Promise.resolve(I18N_CACHE[lang]);
    return fetch('i18n/' + lang + '.json')
      .then(function (res) {
        if (!res.ok) throw new Error('Failed to load ' + lang);
        return res.json();
      })
      .then(function (data) {
        I18N_CACHE[lang] = data;
        return data;
      });
  }

  function t(key, lang) {
    lang = lang || getLang();
    var dict = I18N_CACHE[lang] || {};

    // Try direct lookup first
    if (dict[key] !== undefined) return dict[key];

    // Try nested lookup (e.g., "account.language" -> dict.account.language)
    var nestedValue = getNested(dict, key);
    if (nestedValue !== undefined) return nestedValue;

    // Try fallback to English
    var enDict = I18N_CACHE['en'] || {};
    if (enDict[key] !== undefined) return enDict[key];

    // Try English nested lookup
    var enNested = getNested(enDict, key);
    if (enNested !== undefined) return enNested;

    return key;
  }

  function applyTranslations(lang) {
    lang = lang || getLang();
    loadLanguage(lang).then(function () {
      loadLanguage('en').then(function () {
        var elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(function (el) {
          var key = el.getAttribute('data-i18n');
          var translated = t(key, lang);
          if (translated !== key) {
            if (/[֐-ࣿ]/.test(translated)) {
              el.style.direction = 'rtl';
              el.style.unicodeBidi = 'plaintext';
            } else {
              el.style.direction = '';
              el.style.unicodeBidi = '';
            }
            el.textContent = translated;
          }
        });

        // Handle data-i18n-placeholder
        var placeholders = document.querySelectorAll('[data-i18n-placeholder]');
        placeholders.forEach(function (el) {
          var key = el.getAttribute('data-i18n-placeholder');
          var translated = t(key, lang);
          if (translated !== key) el.setAttribute('placeholder', translated);
        });

        // Handle data-i18n-aria
        var arias = document.querySelectorAll('[data-i18n-aria]');
        arias.forEach(function (el) {
          var key = el.getAttribute('data-i18n-aria');
          var translated = t(key, lang);
          if (translated !== key) el.setAttribute('aria-label', translated);
        });

        // Handle data-i18n-alt
        var alts = document.querySelectorAll('[data-i18n-alt]');
        alts.forEach(function (el) {
          var key = el.getAttribute('data-i18n-alt');
          var translated = t(key, lang);
          if (translated !== key) el.setAttribute('alt', translated);
        });
      });
    });
  }

  // Expose globally
  window.I18N_LOADER = {
    loadLanguage: loadLanguage,
    t: t,
    applyTranslations: applyTranslations,
    getLang: getLang
  };

  // Auto-apply on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      applyTranslations();
    });
  } else {
    applyTranslations();
  }
})();
