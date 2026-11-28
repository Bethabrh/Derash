import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle,
  Mic,
  Phone,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { CategoryIcon } from '../components/CategoryIcon';
import { EMERGENCY_CATEGORY_MAP } from '../data/emergencyCategories';
import { FIRST_AID_GUIDES } from '../data/firstAidGuides';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function GuideDetailPage() {
  const { categoryId } = useParams();
  const category = EMERGENCY_CATEGORY_MAP[categoryId];
  const guide = FIRST_AID_GUIDES[categoryId];

  useDocumentTitle(category ? category.titleAm : 'መመሪያው አልተገኘም');

  if (!category || !guide) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-3xl border border-derash-border bg-white p-8 shadow-card">
          <h1 className="mb-3 text-2xl font-bold text-derash-ink">
            የተጠየቀው መመሪያ አልተገኘም
          </h1>
          <p className="mb-6 text-sm text-derash-muted">
            እባክዎ ወደ መጀመሪያ እርዳታ መመሪያዎች ገጽ ተመልሰው ትክክለኛውን ምድብ ይምረጡ።
          </p>
          <Link
            to="/guides"
            className="inline-flex items-center gap-2 rounded-2xl bg-derash-green px-5 py-3 text-sm font-bold text-white hover:bg-derash-green-dark"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>ወደ ሁሉም መመሪያዎች ተመለስ</span>
          </Link>
        </div>
      </div>
    );
  }

  const isCritical = category.urgencyLevel === 'critical';

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
      <div>
        <Link
          to="/guides"
          className="inline-flex items-center gap-2 rounded-xl border border-derash-border bg-white px-4 py-2 text-sm font-semibold text-derash-charcoal transition-colors hover:border-derash-green/40 hover:text-derash-green"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>ወደ ሁሉም መመሪያዎች ተመለስ</span>
        </Link>
      </div>

      {/* Category Header */}
      <header className="rounded-3xl border border-derash-border bg-white p-6 shadow-card sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                isCritical
                  ? 'bg-derash-emergency-soft text-derash-emergency'
                  : 'bg-derash-green-soft text-derash-green'
              }`}
            >
              <CategoryIcon iconName={category.iconName} className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-derash-muted">
                የመጀመሪያ እርዳታ መመሪያ
              </span>
              <h1 className="text-2xl font-extrabold text-derash-ink sm:text-3xl">
                {category.titleAm}
              </h1>
            </div>
          </div>

          <span
            className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold ${
              isCritical
                ? 'border border-derash-emergency-border bg-derash-emergency-soft text-derash-emergency'
                : 'border border-amber-200 bg-derash-amber-soft text-derash-amber'
            }`}
          >
            {category.urgencyLabelAm}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-derash-charcoal sm:text-base">
          {guide.summaryAm}
        </p>
      </header>

      {/* Clinical Placeholder Verification Notice */}
      <aside
        role="note"
        className="rounded-2xl border border-amber-300 bg-derash-amber-soft p-5"
      >
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-derash-amber"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="text-sm font-bold text-derash-amber">
              {guide.verificationBadgeAm}
            </p>
            <p className="text-xs leading-relaxed text-derash-charcoal sm:text-sm">
              {guide.verificationNoticeAm}
            </p>
          </div>
        </div>
      </aside>

      {/* Visible Emergency Warning */}
      <section
        aria-label="አስቸኳይ የህክምና ማስጠንቀቂያ"
        className="rounded-2xl border border-derash-emergency-border bg-derash-emergency-soft p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 h-6 w-6 shrink-0 text-derash-emergency"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <h2 className="text-base font-bold text-derash-emergency">
                አስቸኳይ የድንገተኛ ጊዜ ማስጠንቀቂያ
              </h2>
              <p className="text-sm leading-relaxed text-derash-charcoal">
                {guide.emergencyWarningAm}
              </p>
            </div>
          </div>
          <a
            href="tel:907"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-derash-emergency px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-800"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>907 ይደውሉ</span>
          </a>
        </div>
      </section>

      {/* When to Seek Emergency Help */}
      <section className="rounded-3xl border border-derash-border bg-white p-6 shadow-card sm:p-7">
        <h2 className="mb-4 text-lg font-bold text-derash-ink">
          መቼ ወዲያውኑ የድንገተኛ ህክምና እርዳታ መጠየቅ አለብዎት?
        </h2>
        <ul className="space-y-3">
          {guide.whenToSeekHelpAm.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-3 rounded-xl bg-derash-bg p-3.5 text-sm leading-relaxed text-derash-charcoal"
            >
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-derash-emergency"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Step-by-Step First-Aid Guidance */}
      <section className="rounded-3xl border border-derash-border bg-white p-6 shadow-card sm:p-7">
        <h2 className="mb-4 text-lg font-bold text-derash-ink">
          ደረጃ በደረጃ የመጀመሪያ እርዳታ መመሪያ
        </h2>
        <ol className="space-y-4">
          {guide.stepsAm.map((step) => (
            <li
              key={step.stepNumber}
              className="flex items-start gap-4 rounded-2xl border border-derash-border bg-derash-bg p-4 sm:p-5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-derash-green text-sm font-bold text-white">
                {step.stepNumber}
              </span>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-derash-ink">
                  {step.titleAm}
                </h3>
                <p className="text-sm leading-relaxed text-derash-charcoal">
                  {step.descriptionAm}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Things to Avoid */}
      <section className="rounded-3xl border border-derash-border bg-white p-6 shadow-card sm:p-7">
        <h2 className="mb-4 text-lg font-bold text-derash-ink">
          መወገድ ያለባቸው ነገሮች
        </h2>
        <ul className="space-y-3">
          {guide.thingsToAvoidAm.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-3 rounded-xl border border-derash-emergency-border/70 bg-derash-emergency-soft/50 p-3.5 text-sm leading-relaxed text-derash-charcoal"
            >
              <XCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-derash-emergency"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Bottom Actions */}
      <div className="flex flex-col gap-3 rounded-2xl border border-derash-border bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs text-derash-muted sm:text-sm">
          <CheckCircle className="h-4 w-4 text-derash-green" aria-hidden="true" />
          <span>መመሪያዎቹ በባለሙያ ከተረጋገጡ በኋላ ይዘምናሉ።</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/guides"
            className="inline-flex items-center gap-2 rounded-xl border border-derash-border bg-derash-bg px-4 py-2.5 text-sm font-semibold text-derash-ink hover:bg-derash-green-soft/50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>ሁሉም መመሪያዎች</span>
          </Link>
          <Link
            to="/voice"
            className="inline-flex items-center gap-2 rounded-xl bg-derash-green px-4 py-2.5 text-sm font-bold text-white hover:bg-derash-green-dark"
          >
            <Mic className="h-4 w-4" aria-hidden="true" />
            <span>የድምጽ ረዳት</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
