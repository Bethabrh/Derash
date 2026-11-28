import React from 'react';
import { AlertTriangle, Phone } from 'lucide-react';
import { getTranslations } from '../data/translations';

export function SafetyNoticeBanner({ compact = false }) {
  const t = getTranslations('am');

  return (
    <aside
      role="note"
      aria-label={t.safetyBanner.title}
      className={`rounded-2xl border border-derash-emergency-border bg-derash-emergency-soft ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-derash-emergency shadow-sm">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="flex-1 space-y-1.5">
          <h2 className="text-base font-bold text-derash-emergency">
            {t.safetyBanner.title}
          </h2>
          <p className="text-sm leading-relaxed text-derash-charcoal">
            {t.safetyBanner.body}
          </p>
        </div>
        {!compact && (
          <a
            href="tel:907"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-derash-emergency px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-800"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>907 ይደውሉ</span>
          </a>
        )}
      </div>
    </aside>
  );
}
