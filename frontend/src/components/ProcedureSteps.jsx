import React from 'react';
import { pickLocale } from '../utils/localeText';

export function ProcedureSteps({ procedures, language }) {
  return (
    <div className="space-y-8">
      {procedures.map((group) => (
        <div key={group.id}>
          <h3 className="text-lg font-bold text-derash-ink">
            {pickLocale(group.title, language)}
          </h3>
          {group.intro && (
            <p className="mt-2 text-sm leading-relaxed text-derash-muted sm:text-base">
              {pickLocale(group.intro, language)}
            </p>
          )}
          <ol className="mt-4 space-y-3">
            {group.steps.map((item, index) => (
              <li
                key={`${group.id}-${index}`}
                className="rounded-2xl border border-derash-border bg-derash-bg p-4 sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-derash-navy text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <div className="min-w-0 space-y-2">
                    <h4 className="text-base font-bold text-derash-ink">
                      {pickLocale(item.title, language)}
                    </h4>
                    <p className="text-base leading-relaxed text-derash-ink">
                      {pickLocale(item.action, language)}
                    </p>
                    <p className="text-sm leading-relaxed text-derash-muted sm:text-base">
                      {pickLocale(item.how, language)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
