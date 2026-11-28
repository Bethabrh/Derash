import React from 'react';
import { Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WarningPanel } from './WarningPanel';

export function SafetyNoticeBanner({ compact = false }) {
  const { t } = useLanguage();

  return (
    <WarningPanel
      tone="emergency"
      title={t.safety.title}
      action={
        compact ? null : (
          <a
            href="tel:907"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-derash-emergency px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-derash-emergency-hover"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t.safety.call907}
          </a>
        )
      }
    >
      <p>{t.safety.body}</p>
    </WarningPanel>
  );
}
