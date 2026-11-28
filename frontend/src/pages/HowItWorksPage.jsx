import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Mic, ShieldCheck } from 'lucide-react';
import { HowItWorksSteps } from '../components/HowItWorksSteps';
import { SafetyNoticeBanner } from '../components/SafetyNoticeBanner';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HowItWorksPage() {
  const { t } = useLanguage();
  useDocumentTitle(t.how.pageTitle);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold text-derash-navy">{t.how.eyebrow}</p>
        <h1 className="mt-2 text-3xl font-bold text-derash-navy sm:text-4xl">{t.how.title}</h1>
        <p className="mt-3 text-base leading-relaxed text-derash-muted">{t.how.description}</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/voice"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-derash-navy px-5 py-3 text-sm font-semibold text-white hover:bg-derash-navy-deep"
          >
            <Mic className="h-4 w-4" aria-hidden="true" />
            {t.home.startVoice}
          </Link>
          <Link
            to="/guides"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-derash-border bg-white px-5 py-3 text-sm font-semibold text-derash-navy hover:bg-derash-navy-soft"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {t.home.browseGuides}
          </Link>
        </div>
      </header>

      <HowItWorksSteps />

      <section className="rounded-2xl border border-derash-border bg-white p-5 shadow-card sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-derash-navy-soft text-derash-navy">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="text-xl font-bold text-derash-navy">{t.how.safetyTitle}</h2>
        </div>
        <ul className="space-y-3">
          {t.how.limits.map((item) => (
            <li key={item} className="rounded-xl bg-derash-bg px-4 py-3 text-sm leading-relaxed text-derash-ink sm:text-base">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <SafetyNoticeBanner />
    </div>
  );
}
