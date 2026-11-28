import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  const { t } = useLanguage();
  useDocumentTitle(t.notFound.pageTitle);

  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold text-derash-navy">{t.notFound.title}</h1>
      <p className="mt-3 text-base text-derash-muted">{t.notFound.body}</p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          to="/"
          className="rounded-xl bg-derash-navy px-5 py-3 text-sm font-semibold text-white hover:bg-derash-navy-deep"
        >
          {t.notFound.home}
        </Link>
        <Link
          to="/guides"
          className="rounded-xl border border-derash-border bg-white px-5 py-3 text-sm font-semibold text-derash-navy"
        >
          {t.nav.guides}
        </Link>
      </div>
    </div>
  );
}
