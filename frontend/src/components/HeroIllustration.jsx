import React from 'react';
import { BookOpen, CheckCircle, Mic, ShieldCheck } from 'lucide-react';
import { WaveformIndicator } from './WaveformIndicator';

export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="rounded-3xl border border-derash-border bg-derash-surface p-6 shadow-card sm:p-7">
        <div className="mb-5 flex items-center justify-between border-b border-derash-border pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-derash-green text-white">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-derash-ink">የድምጽ መመሪያ ሂደት</p>
              <p className="text-xs text-derash-muted">ቀላል እና ግልጽ የ3 ደረጃ እገዛ</p>
            </div>
          </div>
          <span className="rounded-full bg-derash-green-soft px-3 py-1 text-xs font-semibold text-derash-green">
            አማርኛ
          </span>
        </div>

        <div className="mb-5 rounded-2xl border border-derash-green/15 bg-derash-green-soft/55 p-4 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-derash-green text-white shadow-sm">
            <Mic className="h-6 w-6" aria-hidden="true" />
          </div>
          <WaveformIndicator active={false} />
          <p className="mt-2 text-xs font-medium text-derash-green-dark">
            «ከባድ ደም መፍሰስ አለ...»
          </p>
        </div>

        <ol className="space-y-3 text-sm">
          <li className="flex items-center gap-3 rounded-xl bg-derash-bg p-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-derash-green text-xs font-bold text-white">
              1
            </span>
            <span className="font-medium text-derash-charcoal">
              ሁኔታውን በአማርኛ በድምጽዎ ይግለጹ
            </span>
          </li>
          <li className="flex items-center gap-3 rounded-xl bg-derash-bg p-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-derash-green text-xs font-bold text-white">
              2
            </span>
            <div className="flex items-center gap-2 font-medium text-derash-charcoal">
              <CheckCircle className="h-4 w-4 shrink-0 text-derash-green" aria-hidden="true" />
              <span>የተጠቆመውን ምድብ ያረጋግጡ</span>
            </div>
          </li>
          <li className="flex items-center gap-3 rounded-xl bg-derash-bg p-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-derash-green text-xs font-bold text-white">
              3
            </span>
            <div className="flex items-center gap-2 font-medium text-derash-charcoal">
              <BookOpen className="h-4 w-4 shrink-0 text-derash-green" aria-hidden="true" />
              <span>ደረጃ በደረጃ መመሪያውን ይመልከቱ</span>
            </div>
          </li>
        </ol>
      </div>
    </div>
  );
}
