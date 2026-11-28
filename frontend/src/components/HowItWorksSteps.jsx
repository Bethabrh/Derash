import React from 'react';
import { Check, ListChecks, Mic, TextSearch } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ICONS = [Mic, TextSearch, Check, ListChecks];

export function HowItWorksSteps() {
  const { t } = useLanguage();

  return (
    <ol className="grid gap-4 sm:grid-cols-2">
      {t.home.steps.map((step, index) => {
        const Icon = ICONS[index] || Mic;
        return (
          <li
            key={step.title}
            className="flex gap-4 rounded-2xl border border-derash-border bg-white p-5 shadow-card"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-derash-navy text-white">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-derash-muted">
                {index + 1}
              </p>
              <h3 className="mt-1 text-base font-bold text-derash-navy">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-derash-muted">{step.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
