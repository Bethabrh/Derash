import React from 'react';
import { Mic, ShieldPlus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WaveformIndicator } from './WaveformIndicator';

export function HeroIllustration() {
  const { t, language } = useLanguage();
  const sample =
    language === 'am' ? '«ከባድ ደም መፍሰስ አለ»' : '“There is heavy bleeding.”';

  return (
    <div className="rounded-3xl bg-derash-navy p-6 text-white shadow-card sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
            <ShieldPlus className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold">{t.home.voiceCardTitle}</p>
            <p className="text-xs text-white/70">{t.brand.tagline}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-white/10 p-5 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-derash-navy">
          <Mic className="h-7 w-7" aria-hidden="true" />
        </span>
        <WaveformIndicator active tone="emergency" />
        <p className="text-sm font-medium text-white/90">{sample}</p>
      </div>

      <ol className="mt-5 space-y-2">
        {t.home.steps.map((step, index) => (
          <li key={step.title} className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2 text-sm">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-derash-navy">
              {index + 1}
            </span>
            <span className="font-medium text-white/90">{step.title}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
