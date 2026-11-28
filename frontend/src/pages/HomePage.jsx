import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Mic } from 'lucide-react';
import { CategoryCard } from '../components/CategoryCard';
import { HeroIllustration } from '../components/HeroIllustration';
import { HowItWorksSteps } from '../components/HowItWorksSteps';
import { SafetyNoticeBanner } from '../components/SafetyNoticeBanner';
import { useLanguage } from '../context/LanguageContext';
import { EMERGENCY_CATEGORIES } from '../data/emergencyCategories';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  const { t } = useLanguage();
  useDocumentTitle(t.home.pageTitle);

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:py-14">
        <div>
          <p className="text-sm font-semibold text-derash-navy">{t.home.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-derash-navy sm:text-5xl">
            {t.home.headline}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-derash-muted sm:text-lg">
            {t.home.description}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/voice"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-derash-navy px-5 py-3.5 text-base font-semibold text-white hover:bg-derash-navy-deep"
            >
              <Mic className="h-5 w-5" aria-hidden="true" />
              {t.home.startVoice}
            </Link>
            <Link
              to="/guides"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-derash-border bg-white px-5 py-3.5 text-base font-semibold text-derash-navy hover:bg-derash-navy-soft"
            >
              <BookOpen className="h-5 w-5" aria-hidden="true" />
              {t.home.browseGuides}
            </Link>
          </div>
        </div>
        <HeroIllustration />
      </section>

      <section aria-labelledby="categories-heading" className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 id="categories-heading" className="text-2xl font-bold text-derash-navy">
              {t.home.categoriesTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-derash-muted sm:text-base">
              {t.home.categoriesBody}
            </p>
          </div>
          <Link
            to="/guides"
            className="inline-flex items-center gap-1 text-sm font-semibold text-derash-navy hover:underline"
          >
            {t.home.viewAll}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EMERGENCY_CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      <section aria-labelledby="how-heading" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 id="how-heading" className="text-2xl font-bold text-derash-navy">
              {t.home.howTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-derash-muted sm:text-base">
              {t.home.howBody}
            </p>
          </div>
          <Link
            to="/how-it-works"
            className="inline-flex items-center gap-1 text-sm font-semibold text-derash-navy hover:underline"
          >
            {t.home.howLink}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <HowItWorksSteps />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <SafetyNoticeBanner />
      </section>
    </div>
  );
}
