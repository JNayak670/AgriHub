import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../constants/translations';

const LanguageContext = createContext();

/**
 * Helper to trigger or completely turn off the browser's Google Translate engine
 */
const triggerBrowserAutoTranslate = (langCode) => {
  try {
    const domain = window.location.hostname;
    if (langCode === 'en') {
      // Forcefully clear all translation cookies to keep the browser auto-translator completely OFF
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${domain};`;
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${domain};`;

      const combo = document.querySelector('.goog-te-combo');
      if (combo) {
        combo.value = '';
        combo.selectedIndex = 0;
        combo.dispatchEvent(new Event('change'));
      }
    } else {
      // Set translation cookie to target language (e.g. /en/bn for Bengali, /en/hi for Hindi)
      document.cookie = `googtrans=/en/${langCode}; path=/;`;
      document.cookie = `googtrans=/en/${langCode}; path=/; domain=${domain};`;
      document.cookie = `googtrans=/en/${langCode}; path=/; domain=.${domain};`;

      const combo = document.querySelector('.goog-te-combo');
      if (combo) {
        combo.value = langCode;
        combo.dispatchEvent(new Event('change'));
      }
    }
  } catch (err) {
    console.error('Error triggering browser auto translator:', err);
  }
};

export const LanguageProvider = ({ children }) => {
  // Read saved language preference or default to English
  const [language, setLanguageState] = useState(() => {
    try {
      return sessionStorage.getItem('agrihub_lang') || 'en';
    } catch (e) {
      return 'en';
    }
  });

  const setLanguage = (lang) => {
    const prevLang = language;
    if (lang === prevLang) return;

    try {
      sessionStorage.setItem('agrihub_lang', lang);
    } catch (e) {}

    setLanguageState(lang);
    document.documentElement.lang = lang;

    const domain = window.location.hostname;

    if (lang === 'en') {
      // 1. Delete all translation cookies
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${domain};`;
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${domain};`;

      // 2. Perform clean reload so all DOM nodes/font tags mutated by Google Translate are 100% restored to English
      window.location.reload();
      return;
    } else {
      // Set translation cookies for target language
      document.cookie = `googtrans=/en/${lang}; path=/;`;
      document.cookie = `googtrans=/en/${lang}; path=/; domain=${domain};`;
      document.cookie = `googtrans=/en/${lang}; path=/; domain=.${domain};`;

      const combo = document.querySelector('.goog-te-combo');
      if (combo) {
        combo.value = lang;
        combo.dispatchEvent(new Event('change'));
      }
      // Reload to ensure full DOM translation without mixed strings
      window.location.reload();
    }
  };

  const toggleLanguage = () => {
    const nextLang = language === 'en' ? 'bn' : 'en';
    setLanguage(nextLang);
  };

  useEffect(() => {
    document.documentElement.lang = language;
    if (language === 'en') {
      triggerBrowserAutoTranslate('en');
    }
  }, [language]);

  /**
   * Helper translation function supporting nested dot notation
   * e.g., t('nav.home'), t('home.heroTitle', 'Welcome')
   */
  const t = (keyPath, fallback = '') => {
    const currentDict = translations[language] || translations.en;
    const fallbackDict = translations.en;

    const keys = keyPath.split('.');
    let value = currentDict;
    for (const key of keys) {
      if (value && typeof value === 'object' && key in value) {
        value = value[key];
      } else {
        value = undefined;
        break;
      }
    }

    if (value !== undefined) {
      return value;
    }

    // Fallback to English dictionary if not found in current language
    let fallbackVal = fallbackDict;
    for (const key of keys) {
      if (fallbackVal && typeof fallbackVal === 'object' && key in fallbackVal) {
        fallbackVal = fallbackVal[key];
      } else {
        fallbackVal = undefined;
        break;
      }
    }

    return fallbackVal !== undefined ? fallbackVal : fallback || keyPath;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, translations }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
