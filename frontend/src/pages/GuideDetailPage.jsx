import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Clock,
  ExternalLink,
  ListChecks,
  Mic,
  Phone,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { CategoryIcon } from '../components/CategoryIcon';
import { GuideSection } from '../components/GuideSection';
import { ProcedureSteps } from '../components/ProcedureSteps';
import { WarningPanel } from '../components/WarningPanel';
import { useLanguage } from '../context/LanguageContext';
import { EMERGENCY_CATEGORIES, EMERGENCY_CATEGORY_MAP } from '../data/emergencyCategories';
import { FIRST_AID_GUIDES, GUIDE_SECTION_IDS } from '../data/firstAidGuides';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { pickLocale } from '../utils/localeText';

function BulletList({ items, language, icon: Icon, iconClass }) {
  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3 rounded-xl bg-derash-bg px-4 py-3 text-base leading-relaxed text-derash-ink">
          <Icon className={`mt-1 h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" />
          <span>{pickLocale(item, language)}</span>
        </li>
      ))}
    </ul>
  );
}

export function GuideDetailPage() {
  const { categoryId } = useParams();
  const { t, language } = useLanguage();
  const category = EMERGENCY_CATEGORY_MAP[categoryId];
  const guide = FIRST_AID_GUIDES[categoryId];
  useDocumentTitle(category ? pickLocale(category.title, language) : t.guide.pageTitleFallback);

  if (!category || !guide) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-derash-navy">{t.guide.notFoundTitle}</h1>
        <p className="mt-2 text-sm text-derash-muted">{t.guide.notFoundBody}</p>
        <Link
          to="/guides"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-derash-navy px-4 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.guide.back}
        </Link>
      </div>
    );
  }

  const isCritical = category.urgencyLevel === 'critical';
  const title = pickLocale(category.title, language);
  const related = EMERGENCY_CATEGORIES.filter((item) => item.id !== category.id);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        to="/guides"
        className="inline-flex items-center gap-2 text-sm font-semibold text-derash-navy hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t.guide.back}
      </Link>

      <header className="mt-4 rounded-2xl border border-derash-border bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                isCritical
                  ? 'bg-derash-emergency-soft text-derash-emergency'
                  : 'bg-derash-navy-soft text-derash-navy'
              }`}
            >
              <CategoryIcon iconName={category.iconName} className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-derash-muted">
                {t.guide.kicker}
              </p>
              <h1 className="text-3xl font-bold text-derash-navy">{title}</h1>
            </div>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              isCritical
                ? 'bg-derash-emergency-soft text-derash-emergency'
                : 'bg-derash-amber-soft text-derash-amber'
            }`}
          >
            {pickLocale(category.urgencyLabel, language)}
          </span>
        </div>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-derash-ink">
          {pickLocale(guide.summary, language)}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => scrollTo('actions')}
            className="rounded-xl bg-derash-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-derash-navy-deep"
          >
            {t.guide.jumpToSteps}
          </button>
          <a
            href="tel:907"
            className="inline-flex items-center gap-2 rounded-xl bg-derash-emergency px-4 py-2.5 text-sm font-semibold text-white hover:bg-derash-emergency-hover"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t.safety.call907}
          </a>
        </div>
      </header>

      <div className="mt-4">
        <WarningPanel tone="caution" title={t.guide.reviewTitle}>
          <p>
            <span className="mr-2 inline-flex rounded-full bg-white px-2 py-0.5 text-xs font-bold text-derash-amber">
              {t.guide.pendingBadge}
            </span>
            {t.guide.reviewBody}
          </p>
        </WarningPanel>
      </div>

      <div className="mt-4">
        <WarningPanel tone="emergency" title={t.safety.callLocal}>
          <p>{pickLocale(guide.immediateWarning, language)}</p>
        </WarningPanel>
      </div>

      <div className="mt-6 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start lg:gap-6">
        <nav
          aria-label={t.guide.tocLabel}
          className="mb-4 flex gap-2 overflow-x-auto lg:sticky lg:top-20 lg:mb-0 lg:flex-col lg:overflow-visible"
        >
          <p className="hidden px-1 text-xs font-semibold uppercase tracking-wide text-derash-muted lg:block">
            {t.guide.tocLabel}
          </p>
          {GUIDE_SECTION_IDS.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollTo(section.id)}
              className="shrink-0 rounded-xl border border-derash-border bg-white px-3 py-2 text-left text-sm font-semibold text-derash-navy hover:bg-derash-navy-soft lg:w-full"
            >
              {t.guide[section.labelKey]}
            </button>
          ))}
        </nav>

        <div className="space-y-4">
          <GuideSection id="actions" icon={ListChecks} title={t.guide.actions}>
            <ProcedureSteps procedures={guide.procedures} language={language} />
          </GuideSection>

          <GuideSection id="do-not" icon={XCircle} title={t.guide.doNot}>
            <BulletList
              items={guide.doNot}
              language={language}
              icon={XCircle}
              iconClass="text-derash-emergency"
            />
          </GuideSection>

          <GuideSection id="seek-help" icon={Phone} title={t.guide.seekHelp}>
            <BulletList
              items={guide.whenToSeekHelp}
              language={language}
              icon={AlertTriangle}
              iconClass="text-derash-emergency"
            />
          </GuideSection>

          <GuideSection id="overview" icon={BookOpen} title={t.guide.overview}>
            <dl className="grid gap-3 sm:grid-cols-2">
              {[
                ['what', guide.overview.what],
                ['causes', guide.overview.causes],
                ['whyDangerous', guide.overview.whyDangerous],
                ['whyImmediate', guide.overview.whyImmediate],
              ].map(([key, value]) => (
                <div key={key} className="rounded-xl bg-derash-bg p-4">
                  <dt className="text-sm font-bold text-derash-navy">{t.guide[key]}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-derash-ink sm:text-base">
                    {pickLocale(value, language)}
                  </dd>
                </div>
              ))}
            </dl>
          </GuideSection>

          <GuideSection id="recognize" icon={AlertTriangle} title={t.guide.recognize}>
            <p className="text-base leading-relaxed text-derash-ink">
              {pickLocale(guide.recognition.intro, language)}
            </p>
            <p className="mt-2 text-sm text-derash-muted">{t.guide.symptomNote}</p>
            <div className="mt-4">
              <BulletList
                items={guide.recognition.signs}
                language={language}
                icon={AlertTriangle}
                iconClass="text-derash-navy"
              />
            </div>
            <div className="mt-4 rounded-xl border border-derash-border bg-derash-navy-soft p-4">
              <h3 className="text-sm font-bold text-derash-navy">{t.guide.distinguish}</h3>
              <p className="mt-1 text-sm leading-relaxed text-derash-ink sm:text-base">
                {pickLocale(guide.recognition.distinguish, language)}
              </p>
            </div>
          </GuideSection>

          <GuideSection id="aftercare" icon={Clock} title={t.guide.aftercare}>
            <BulletList
              items={guide.aftercare}
              language={language}
              icon={Clock}
              iconClass="text-derash-navy"
            />
          </GuideSection>

          <GuideSection id="warnings" icon={ShieldCheck} title={t.guide.warnings}>
            <BulletList
              items={guide.safetyWarnings}
              language={language}
              icon={ShieldCheck}
              iconClass="text-derash-amber"
            />
          </GuideSection>

          <GuideSection id="sources" icon={ExternalLink} title={t.guide.sources}>
            <p className="text-sm leading-relaxed text-derash-muted sm:text-base">
              {t.guide.sourceIntro}
            </p>
            <ul className="mt-4 space-y-3">
              {guide.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start justify-between gap-3 rounded-xl border border-derash-border px-4 py-3 hover:bg-derash-navy-soft"
                  >
                    <span>
                      <span className="block text-sm font-bold text-derash-navy">{source.name}</span>
                      <span className="mt-0.5 block text-sm text-derash-ink">{source.title}</span>
                    </span>
                    <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-derash-navy" aria-hidden="true" />
                    <span className="sr-only">{t.guide.opensNew}</span>
                  </a>
                </li>
              ))}
            </ul>
          </GuideSection>

          <section className="rounded-2xl border border-derash-border bg-white p-5 shadow-card sm:p-6">
            <h2 className="text-xl font-bold text-derash-navy">{t.guide.related}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/guides/${item.id}`}
                  className="rounded-xl border border-derash-border px-4 py-3 text-sm font-semibold text-derash-navy hover:bg-derash-navy-soft"
                >
                  {pickLocale(item.title, language)}
                </Link>
              ))}
            </div>
            <Link
              to="/voice"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-derash-navy hover:underline"
            >
              <Mic className="h-4 w-4" aria-hidden="true" />
              {t.guide.voice}
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
