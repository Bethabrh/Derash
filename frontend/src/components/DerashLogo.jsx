import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export function DerashLogo({ size = 'md', showTagline = false, tone = 'default' }) {
  const { t, language } = useLanguage();
  const iconDimensions = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const titleClass = size === 'sm' ? 'text-lg' : 'text-xl';
  const primary = tone === 'inverse' ? 'text-white' : 'text-derash-navy';
  const secondary = tone === 'inverse' ? 'text-white/70' : 'text-derash-muted';

  return (
    <div className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 64 64"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill={tone === 'inverse' ? '#F4F7FB' : '#0B2545'} />
        <path
          d="M30 14H34V28H48V32H34V46H30V32H16V28H30V14Z"
          fill={tone === 'inverse' ? '#0B2545' : '#F4F7FB'}
        />
      </svg>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className={`${titleClass} font-bold tracking-tight ${primary}`}>
          {language === 'am' ? t.brand.name : 'Derash'}
        </span>
        {showTagline ? (
          <span className={`max-w-[16rem] text-xs ${secondary}`}>{t.brand.tagline}</span>
        ) : (
          <span className={`text-[11px] font-semibold uppercase tracking-wide ${secondary}`}>
            {language === 'am' ? 'Derash' : 'ደራሽ'}
          </span>
        )}
      </span>
    </div>
  );
}
