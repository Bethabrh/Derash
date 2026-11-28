import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Globe, HeartHandshake, Lock, Mic, ShieldCheck, Users } from 'lucide-react';
import { SafetyNoticeBanner } from '../components/SafetyNoticeBanner';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const ICONS = [HeartHandshake, Users, Globe, Mic, Lock, ShieldCheck];

export function AboutPage() {
  const { t } = useLanguage();
  useDocumentTitle(t.about.pageTitle);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      <header className="rounded-2xl border border-derash-border bg-white p-6 shadow-card sm:p-8">
        <p className="text-sm font-semibold text-derash-navy">{t.about.eyebrow}</p>
        <h1 className="mt-2 text-3xl font-bold text-derash-navy sm:text-4xl">{t.about.title}</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-derash-muted">
          {t.about.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/voice"
            className="inline-flex items-center gap-2 rounded-xl bg-derash-navy px-4 py-3 text-sm font-semibold text-white hover:bg-derash-navy-deep"
          >
            <Mic className="h-4 w-4" aria-hidden="true" />
            {t.about.tryVoice}
          </Link>
          <Link
            to="/guides"
            className="inline-flex items-center gap-2 rounded-xl border border-derash-border px-4 py-3 text-sm font-semibold text-derash-navy hover:bg-derash-navy-soft"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {t.about.browse}
          </Link>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {t.about.cards.map((card, index) => {
          const Icon = ICONS[index] || HeartHandshake;
          return (
            <article key={card.title} className="rounded-2xl border border-derash-border bg-white p-5 shadow-card">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-derash-navy-soft text-derash-navy">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-3 text-lg font-bold text-derash-navy">{card.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-derash-muted sm:text-base">{card.body}</p>
            </article>
          );
        })}
      </div>

      <SafetyNoticeBanner />
    </div>
  );
}
