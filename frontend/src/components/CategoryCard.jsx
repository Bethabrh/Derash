import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CategoryIcon } from './CategoryIcon';

export function CategoryCard({ category }) {
  const isCritical = category.urgencyLevel === 'critical';

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-derash-border bg-derash-surface p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-derash-green/40 hover:shadow-card-hover">
      <div>
        <div className="mb-4 flex items-start justify-between gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
              isCritical
                ? 'bg-derash-emergency-soft text-derash-emergency'
                : 'bg-derash-green-soft text-derash-green'
            }`}
          >
            <CategoryIcon iconName={category.iconName} className="h-6 w-6" />
          </div>

          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
              isCritical
                ? 'border border-derash-emergency-border bg-derash-emergency-soft text-derash-emergency'
                : 'border border-amber-200 bg-derash-amber-soft text-derash-amber'
            }`}
          >
            {category.urgencyLabelAm}
          </span>
        </div>

        <h3 className="mb-2 text-lg font-bold text-derash-ink">
          {category.titleAm}
        </h3>
        <p className="text-sm leading-relaxed text-derash-muted">
          {category.shortDescriptionAm}
        </p>
      </div>

      <div className="mt-6 pt-2">
        <Link
          to={`/guides/${category.id}`}
          className="inline-flex w-full items-center justify-between rounded-xl border border-derash-green/20 bg-derash-green-soft/70 px-4 py-2.5 text-sm font-semibold text-derash-green transition-colors hover:bg-derash-green hover:text-white"
        >
          <span>መመሪያውን ክፈት</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
