import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Mic, ShieldCheck } from 'lucide-react';
import { CategoryCard } from '../components/CategoryCard';
import { HeroIllustration } from '../components/HeroIllustration';
import { SafetyNoticeBanner } from '../components/SafetyNoticeBanner';
import { WaveformIndicator } from '../components/WaveformIndicator';
import { EMERGENCY_CATEGORIES } from '../data/emergencyCategories';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle('መነሻ');

  return (
    <div className="space-y-16 pb-8 pt-6 sm:space-y-20 sm:pt-10">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-derash-green/20 bg-derash-green-soft px-4 py-1.5 text-xs font-semibold text-derash-green sm:text-sm">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>የአማርኛ የድምጽ የመጀመሪያ እርዳታ መመሪያ</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-derash-ink sm:text-4xl lg:text-5xl">
              በድምጽዎ የመጀመሪያ እርዳታ መመሪያ በቀላሉ ያግኙ
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-derash-muted sm:text-lg">
              በድንገተኛ አደጋ ጊዜ ሁኔታውን በአማርኛ በድምጽዎ ይግለጹ። ደራሽ ተገቢውን የአደጋ ምድብ
              እንዲለዩ እና ግልጽ የመጀመሪያ እርዳታ መመሪያዎችን በፍጥነት እንዲያገኙ ይረዳዎታል።
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Link
                to="/voice"
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-derash-green px-6 py-4 text-base font-bold text-white shadow-card transition-all hover:bg-derash-green-dark hover:shadow-card-hover"
              >
                <Mic className="h-5 w-5" aria-hidden="true" />
                <span>የድምጽ እርዳታ ጀምር</span>
              </Link>

              <Link
                to="/guides"
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-derash-border bg-white px-6 py-4 text-base font-semibold text-derash-ink shadow-sm transition-colors hover:border-derash-green/40 hover:bg-derash-green-soft/50"
              >
                <BookOpen className="h-5 w-5 text-derash-green" aria-hidden="true" />
                <span>መመሪያዎችን ይመልከቱ</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* Voice Assistance Preview Card */}
      <section
        aria-labelledby="voice-preview-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="rounded-3xl border border-derash-green/20 bg-white p-6 shadow-card sm:p-10">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="mb-3 rounded-full bg-derash-green-soft px-3.5 py-1 text-xs font-semibold text-derash-green">
              ፈጣን የድምጽ መግቢያ
            </span>
            <h2
              id="voice-preview-heading"
              className="mb-3 text-2xl font-bold text-derash-ink sm:text-3xl"
            >
              አደጋውን በአማርኛ ይናገሩ
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-derash-muted sm:text-base">
              የተፈጠረውን አደጋ በአጭሩ በአማርኛ ይግለጹ — ለምሳሌ «ከባድ ደም መፍሰስ አለ» ወይም «እጁ በእሳት
              ተቃጥሏል»።
            </p>

            <Link
              to="/voice"
              aria-label="ወደ የድምጽ እርዳታ ገጽ ሂድና መቅረጽ ጀምር"
              className="group relative mb-5 inline-flex h-24 w-24 items-center justify-center rounded-full bg-derash-green text-white shadow-card-hover transition-transform hover:scale-105 hover:bg-derash-green-dark"
            >
              <span
                className="animate-gentle-pulse absolute inset-0 rounded-full bg-derash-green/25"
                aria-hidden="true"
              />
              <Mic className="relative h-10 w-10" aria-hidden="true" />
            </Link>

            <WaveformIndicator active={false} />

            <Link
              to="/voice"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-derash-green hover:underline"
            >
              <span>መቅረጽ ለመጀመር እዚህ ይጫኑ</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency Categories Section */}
      <section
        aria-labelledby="categories-heading"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="categories-heading"
              className="text-2xl font-bold text-derash-ink sm:text-3xl"
            >
              ዋና የአደጋ ጊዜ መመሪያዎች
            </h2>
            <p className="mt-2 text-sm text-derash-muted sm:text-base">
              ድምጽ መጠቀም ካልቻሉ ከታች ያሉትን የአደጋ ምድቦች በቀጥታ መምረጥ ይችላሉ።
            </p>
          </div>
          <Link
            to="/guides"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-derash-green hover:underline"
          >
            <span>ሁሉንም መመሪያዎች ይመልከቱ</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EMERGENCY_CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Safety Disclaimer Section */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <SafetyNoticeBanner />
      </section>
    </div>
  );
}
