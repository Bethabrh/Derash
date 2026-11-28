import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mic, Search } from 'lucide-react';
import { CategoryCard } from '../components/CategoryCard';
import { SafetyNoticeBanner } from '../components/SafetyNoticeBanner';
import { useLanguage } from '../context/LanguageContext';
import { EMERGENCY_CATEGORIES } from '../data/emergencyCategories';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatMessage, pickLocale } from '../utils/localeText';

const FILTERS = ['all', 'critical', 'urgent'];

export function GuidesPage() {
  const { t } = useLanguage();
  useDocumentTitle(t.guides.pageTitle);
  const [searchQuery, setSearchQuery] = useState('');
  const [urgency, setUrgency] = useState('all');

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return EMERGENCY_CATEGORIES.filter((category) => {
      if (urgency !== 'all' && category.urgencyLevel !== urgency) {
        return false;
      }
      if (!query) {
        return true;
      }
      const haystack = [
        pickLocale(category.title, 'en'),
        pickLocale(category.title, 'am'),
        pickLocale(category.shortDescription, 'en'),
        pickLocale(category.shortDescription, 'am'),
        category.searchText,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [searchQuery, urgency]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      <header className="flex flex-col justify-between gap-4 rounded-2xl border border-derash-border bg-white p-5 shadow-card sm:p-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold text-derash-navy">{t.guides.title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-derash-muted sm:text-base">
            {t.guides.description}
          </p>
        </div>
        <Link
          to="/voice"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-derash-navy px-4 py-3 text-sm font-semibold text-white hover:bg-derash-navy-deep"
        >
          <Mic className="h-4 w-4" aria-hidden="true" />
          {t.guides.searchWithVoice}
        </Link>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-derash-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={t.guides.searchPlaceholder}
            aria-label={t.guides.searchLabel}
            className="w-full rounded-xl border border-derash-border bg-white py-3 pl-10 pr-3 text-base text-derash-ink placeholder:text-derash-muted focus:border-derash-navy"
          />
        </div>
        <div role="group" aria-label={t.guides.filterLabel} className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const selected = urgency === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={selected}
                onClick={() => setUrgency(filter)}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
                  selected
                    ? 'bg-derash-navy text-white'
                    : 'border border-derash-border bg-white text-derash-navy hover:bg-derash-navy-soft'
                }`}
              >
                {t.guides[filter]}
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-sm text-derash-muted">
        {formatMessage(t.guides.resultCount, { count: filteredCategories.length })}
      </p>

      {filteredCategories.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-derash-border bg-white p-8 text-center">
          <h2 className="text-lg font-bold text-derash-navy">{t.guides.noResultsTitle}</h2>
          <p className="mt-2 text-sm text-derash-muted">{t.guides.noResultsBody}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setUrgency('all');
            }}
            className="mt-4 rounded-xl bg-derash-navy px-4 py-2 text-sm font-semibold text-white hover:bg-derash-navy-deep"
          >
            {t.guides.clearSearch}
          </button>
        </div>
      )}

      <SafetyNoticeBanner />
    </div>
  );
}
