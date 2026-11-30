import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export function DerashLogo({ variant = 'mark' }) {
  const { t } = useLanguage();

  if (variant === 'lockup') {
    return (
      <img
        src="/derash-logo.png"
        alt={t.brand.name}
        className="h-auto w-full max-w-sm"
      />
    );
  }

  return (
    <img
      src="/derash-logo.png"
      alt={t.brand.name}
      className="h-12 w-auto"
    />
  );
}
