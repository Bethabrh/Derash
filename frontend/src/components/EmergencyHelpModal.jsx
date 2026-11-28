import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, BookOpen, Mic, Phone, X } from 'lucide-react';

export function EmergencyHelpModal({ isOpen, onClose }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleNavigate = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-derash-border bg-derash-surface p-6 shadow-xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-derash-emergency-soft text-derash-emergency">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="emergency-modal-title"
                className="text-lg font-bold text-derash-ink"
              >
                የድንገተኛ ጊዜ እርዳታ
              </h2>
              <p className="text-xs text-derash-muted">
                አስጊ ሁኔታ ሲኖር መጀመሪያ የባለሙያ እርዳታ ይጥሩ
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-derash-muted transition-colors hover:bg-derash-bg hover:text-derash-ink"
            aria-label="መስኮቱን ዝጋ"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-5 rounded-2xl border border-derash-emergency-border bg-derash-emergency-soft p-4">
          <p className="mb-3 text-sm leading-relaxed text-derash-charcoal">
            ሰውየው ራሱን ከሳተ፣ መተንፈስ ካልቻለ ወይም ከባድ አደጋ ከደረሰ ወዲያውኑ ወደ ድንገተኛ የህክምና አገልግሎት ይደውሉ።
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a
              href="tel:907"
              className="inline-flex items-center gap-2 rounded-xl bg-derash-emergency px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-800"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>907 (ቀይ መስቀል / አምቡላንስ)</span>
            </a>
            <a
              href="tel:911"
              className="inline-flex items-center gap-2 rounded-xl border border-derash-emergency-border bg-white px-4 py-2.5 text-sm font-semibold text-derash-emergency transition-colors hover:bg-red-50"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>911 (አስቸኳይ ጥሪ)</span>
            </a>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => handleNavigate('/voice')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-derash-green px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-derash-green-dark"
          >
            <Mic className="h-4 w-4" aria-hidden="true" />
            <span>በድምጽ እርዳታ ፈልግ</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('/guides')}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-derash-border bg-derash-bg px-4 py-3 text-sm font-semibold text-derash-ink transition-colors hover:border-derash-green/40 hover:bg-derash-green-soft/50"
          >
            <BookOpen className="h-4 w-4 text-derash-green" aria-hidden="true" />
            <span>መመሪያዎችን በእጅ ምረጥ</span>
          </button>
        </div>
      </div>
    </div>
  );
}
