import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_LOCALE, getTranslations } from '../data/translations';

const STORAGE_KEY = 'derash-language';
const LanguageContext = createContext(null);

function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'am') {
      return stored;
    }
  } catch {
    // Storage can be unavailable in private browsing.
  }
  return DEFAULT_LOCALE;
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(readStoredLanguage);
  const t = useMemo(() => getTranslations(language), [language]);

  const setLanguage = (nextLanguage) => {
    if (nextLanguage === 'en' || nextLanguage === 'am') {
      setLanguageState(nextLanguage);
    }
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage failures; the in-memory choice still applies.
    }
    document.documentElement.lang = language === 'am' ? 'am' : 'en';
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', t.meta.description);
    }
  }, [language, t]);

  const value = useMemo(
    () => ({ language, setLanguage, t }),
    [language, t]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
