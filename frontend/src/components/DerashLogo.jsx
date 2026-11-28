import React from 'react';

export function DerashLogo({ size = 'md', showTagline = false }) {
  const iconDimensions = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const titleClass = size === 'sm' ? 'text-xl' : 'text-2xl';

  return (
    <div className="inline-flex items-center gap-3">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill="#0F5132" />
        <path
          d="M15 21C15 16.5817 18.5817 13 23 13H39C43.4183 13 47 16.5817 47 21V35C47 39.4183 43.4183 43 39 43H28L19 51V43H23C18.5817 43 15 39.4183 15 35V21Z"
          fill="#FAF9F6"
        />
        <path
          d="M29 21H33V26.5H38.5V30.5H33V36H29V30.5H23.5V26.5H29V21Z"
          fill="#0F5132"
        />
        <path
          d="M51 22C53.2 25 53.2 31 51 34"
          stroke="#A7F3D0"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-tight">
        <div className="flex items-baseline gap-2">
          <span className={`${titleClass} font-bold tracking-tight text-derash-ink`}>
            ደራሽ
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-derash-green">
            DERASH
          </span>
        </div>
        {showTagline && (
          <span className="text-xs text-derash-muted">
            የአማርኛ የድምጽ የመጀመሪያ እርዳታ መመሪያ
          </span>
        )}
      </div>
    </div>
  );
}
