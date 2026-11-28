import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { getTranslations } from '../data/translations';
import { DerashLogo } from './DerashLogo';

export function Navbar({ onOpenEmergencyHelp }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = getTranslations('am');

  const navLinks = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/guides', label: t.nav.guides },
    { to: '/about', label: t.nav.about },
  ];

  const getLinkClass = ({ isActive }) =>
    `rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-derash-green-soft text-derash-green'
        : 'text-derash-charcoal hover:bg-derash-green-soft/50 hover:text-derash-green'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-derash-border bg-derash-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          to="/"
          className="rounded-xl focus-visible:outline-none"
          onClick={() => setMobileMenuOpen(false)}
        >
          <DerashLogo size="sm" />
        </Link>

        <nav
          aria-label="ዋና የአሰሳ ምናሌ"
          className="hidden items-center gap-1.5 md:flex"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={getLinkClass}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenEmergencyHelp}
            className="inline-flex items-center gap-2 rounded-xl bg-derash-emergency px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-red-800 sm:px-4 sm:text-sm"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.emergencyHelp}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-derash-border bg-white text-derash-ink md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'ምናሌውን ዝጋ' : 'ምናሌውን ክፈት'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-derash-border bg-white px-4 py-4 md:hidden">
          <nav aria-label="የሞባይል ምናሌ" className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={getLinkClass}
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
