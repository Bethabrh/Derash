import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { pickLocale } from '../utils/localeText';
import { CategoryIcon } from './CategoryIcon';

export function CategoryCard({ category }) {
  const { language, t } = useLanguage();
  const isCritical = category.urgencyLevel === 'critical';

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-derash-border bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-derash-navy/30 hover:shadow-card-hover">
      <div className="mb-4 flex items-start justify-between gap-3">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            isCritical
              ? 'bg-derash-emergency-soft text-derash-emergency'
              : 'bg-derash-navy-soft text-derash-navy'
          }`}
        >
          <CategoryIcon iconName={category.iconName} className="h-6 w-6" />
        </span>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
            isCritical
              ? 'bg-derash-emergency-soft text-derash-emergency'
              : 'bg-derash-amber-soft text-derash-amber'
          }`}
        >
          {pickLocale(category.urgencyLabel, language)}
        </span>
      </div>
      <h3 className="text-lg font-bold text-derash-navy">
        {pickLocale(category.title, language)}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-derash-muted">
        {pickLocale(category.shortDescription, language)}
      </p>
      <Link
        to={`/guides/${category.id}`}
        className="mt-5 inline-flex items-center justify-between rounded-xl bg-derash-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-derash-navy-deep"
      >
        <span>{t.guides.openGuide}</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
    </article>
  );
}
