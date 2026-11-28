import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const OPTIONS = [
  { id: 'en', short: 'EN', nameKey: 'english' },
  { id: 'am', short: 'አማ', nameKey: 'amharic' },
];

export function LanguageSwitcher({ className = '' }) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.language.label}
      className={`inline-flex rounded-xl border border-derash-border bg-derash-bg p-1 ${className}`}
    >
      {OPTIONS.map((option) => {
        const selected = language === option.id;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            aria-label={t.language[option.nameKey]}
            onClick={() => setLanguage(option.id)}
            className={`min-w-11 rounded-lg px-2.5 py-1.5 text-sm font-semibold transition-colors ${
              selected
                ? 'bg-derash-navy text-white'
                : 'text-derash-navy hover:bg-white'
            }`}
          >
            {option.short}
          </button>
        );
      })}
    </div>
  );
}
