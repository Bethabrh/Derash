import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { DerashLogo } from './DerashLogo';

export function Footer() {
  const { t } = useLanguage();

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/guides', label: t.nav.guides },
    { to: '/voice', label: t.footer.voice },
    { to: '/how-it-works', label: t.nav.howItWorks },
    { to: '/about', label: t.nav.about },
  ];

  return (
    <footer className="mt-16 bg-derash-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="space-y-4">
          <div className="max-w-[220px] rounded-2xl bg-white p-3">
            <DerashLogo variant="lockup" />
          </div>
          <p className="text-sm leading-relaxed text-white/80">{t.footer.description}</p>
        </div>

        <div>
          <h2 className="text-sm font-bold">{t.footer.linksTitle}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-white/80 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold">{t.footer.safetyTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80">{t.safety.body}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-6 sm:px-6">
          <p className="text-xs leading-relaxed text-white/70">{t.footer.acknowledgement}</p>
          <p className="text-xs text-white/60">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
