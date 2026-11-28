import React from 'react';
import { Link } from 'react-router-dom';
import { getTranslations } from '../data/translations';
import { DerashLogo } from './DerashLogo';

export function Footer() {
  const t = getTranslations('am');

  return (
    <footer className="mt-16 border-t border-derash-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <DerashLogo size="sm" showTagline />
            <p className="text-sm leading-relaxed text-derash-muted">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-derash-ink">
              {t.footer.linksTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-derash-muted transition-colors hover:text-derash-green"
                >
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  to="/voice"
                  className="text-derash-muted transition-colors hover:text-derash-green"
                >
                  የድምጽ እርዳታ ረዳት
                </Link>
              </li>
              <li>
                <Link
                  to="/guides"
                  className="text-derash-muted transition-colors hover:text-derash-green"
                >
                  {t.nav.guides}
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-derash-muted transition-colors hover:text-derash-green"
                >
                  {t.nav.about}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-derash-ink">
              {t.footer.feedbackTitle}
            </h3>
            <p className="text-sm leading-relaxed text-derash-muted">
              {t.footer.feedbackPlaceholder}
            </p>
            <p className="rounded-xl border border-derash-border bg-derash-bg p-3 text-xs leading-relaxed text-derash-muted">
              {t.footer.acknowledgement}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-derash-border pt-6 text-xs text-derash-muted sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <p>
            Your voice. Your language. First-aid guidance when it matters.
          </p>
        </div>
      </div>
    </footer>
  );
}
