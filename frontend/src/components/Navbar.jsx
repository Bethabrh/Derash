import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DerashLogo } from './DerashLogo';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar({ onOpenEmergencyHelp }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/guides', label: t.nav.guides },
    { to: '/how-it-works', label: t.nav.howItWorks },
    { to: '/about', label: t.nav.about },
  ];

  useEffect(() => {
    if (!mobileMenuOpen) {
      return undefined;
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const linkClass = ({ isActive }) =>
    `rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-derash-navy-soft text-derash-navy'
        : 'text-derash-ink hover:bg-derash-bg hover:text-derash-navy'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-derash-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="min-w-0 rounded-xl" onClick={() => setMobileMenuOpen(false)}>
          <DerashLogo size="sm" />
        </Link>

        <nav aria-label={t.nav.mainMenu} className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={onOpenEmergencyHelp}
            className="inline-flex items-center gap-2 rounded-xl bg-derash-emergency px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-derash-emergency-hover"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{t.nav.emergencyHelp}</span>
            <span className="sm:hidden">{t.nav.emergencyShort}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-derash-border bg-white text-derash-navy lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-navigation" className="border-t border-derash-border bg-white px-4 py-4 lg:hidden">
          <nav aria-label={t.nav.mobileMenu} className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={linkClass}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
