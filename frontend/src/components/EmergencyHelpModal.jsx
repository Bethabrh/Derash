import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Mic, Phone, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WarningPanel } from './WarningPanel';

export function EmergencyHelpModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const go = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-derash-navy-deep/60 p-4 sm:items-center"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="emergency-modal-title"
        className="w-full max-w-lg rounded-2xl border border-derash-border bg-white p-5 shadow-card-hover sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 id="emergency-modal-title" className="text-xl font-bold text-derash-navy">
              {t.emergencyModal.title}
            </h2>
            <p className="mt-1 text-sm text-derash-muted">{t.emergencyModal.subtitle}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-derash-muted hover:bg-derash-bg hover:text-derash-navy"
            aria-label={t.emergencyModal.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <WarningPanel tone="emergency" title={t.safety.callLocal}>
          <p>{t.emergencyModal.body}</p>
        </WarningPanel>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="tel:907"
            className="inline-flex items-center gap-2 rounded-xl bg-derash-emergency px-4 py-2.5 text-sm font-semibold text-white hover:bg-derash-emergency-hover"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t.safety.call907}
          </a>
          <a
            href="tel:911"
            className="inline-flex items-center gap-2 rounded-xl border border-derash-emergency-border bg-white px-4 py-2.5 text-sm font-semibold text-derash-emergency hover:bg-derash-emergency-soft"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t.safety.call911}
          </a>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => go('/voice')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-derash-navy px-4 py-3 text-sm font-semibold text-white hover:bg-derash-navy-deep"
          >
            <Mic className="h-4 w-4" aria-hidden="true" />
            {t.emergencyModal.voice}
          </button>
          <button
            type="button"
            onClick={() => go('/guides')}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-derash-border bg-white px-4 py-3 text-sm font-semibold text-derash-navy hover:bg-derash-bg"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {t.emergencyModal.guides}
          </button>
        </div>
      </div>
    </div>
  );
}
