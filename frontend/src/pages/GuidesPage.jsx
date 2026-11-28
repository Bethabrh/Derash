import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mic, Search } from 'lucide-react';
import { CategoryCard } from '../components/CategoryCard';
import { SafetyNoticeBanner } from '../components/SafetyNoticeBanner';
import { EMERGENCY_CATEGORIES } from '../data/emergencyCategories';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function GuidesPage() {
  useDocumentTitle('የመጀመሪያ እርዳታ መመሪያዎች');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return EMERGENCY_CATEGORIES;
    }
    return EMERGENCY_CATEGORIES.filter(
      (category) =>
        category.titleAm.toLowerCase().includes(query) ||
        category.shortDescriptionAm.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex flex-col justify-between gap-6 rounded-3xl border border-derash-border bg-white p-6 shadow-card sm:p-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-2.5">
          <h1 className="text-2xl font-extrabold text-derash-ink sm:text-3xl">
            የመጀመሪያ እርዳታ መመሪያዎች
          </h1>
          <p className="text-sm leading-relaxed text-derash-muted sm:text-base">
            ድምጽ ሳይጠቀሙ በቀጥታ ከታች ካሉት የአደጋ ጊዜ ምድቦች አንዱን በመምረጥ መመሪያውን መመልከት
            ይችላሉ።
          </p>
        </div>

        <Link
          to="/voice"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-derash-green px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-derash-green-dark"
        >
          <Mic className="h-4 w-4" aria-hidden="true" />
          <span>በድምጽ ረዳት ፈልግ</span>
        </Link>
      </header>

      {/* Search bar */}
      <div className="relative max-w-md">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-derash-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="መመሪያ ይፈልጉ (ለምሳሌ፡ ቃጠሎ፣ ደም)..."
          aria-label="የመጀመሪያ እርዳታ መመሪያ ፈልግ"
          className="w-full rounded-2xl border border-derash-border bg-white py-3 pl-11 pr-4 text-sm text-derash-ink placeholder:text-derash-muted focus:border-derash-green focus:outline-none"
        />
      </div>

      {/* Category Cards Grid */}
      {filteredCategories.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-derash-border bg-white p-8 text-center">
          <p className="text-base font-semibold text-derash-ink">
            «{searchQuery}» የሚል መመሪያ አልተገኘም።
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-3 rounded-xl bg-derash-green-soft px-4 py-2 text-sm font-semibold text-derash-green hover:bg-derash-green hover:text-white"
          >
            ሁሉንም መመሪያዎች አሳይ
          </button>
        </div>
      )}

      <SafetyNoticeBanner />
    </div>
  );
}
