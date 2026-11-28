import React from 'react';

export function GuideSection({ id, icon: Icon, title, children }) {
  return (
    <section
      id={id}
      className="guide-section rounded-2xl border border-derash-border bg-white p-5 shadow-card sm:p-6"
    >
      <div className="mb-4 flex items-center gap-3">
        {Icon && (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-derash-navy-soft text-derash-navy">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
        <h2 className="text-xl font-bold text-derash-navy">{title}</h2>
      </div>
      {children}
    </section>
  );
}
