import React from 'react';

const BAR_HEIGHTS = ['h-4', 'h-7', 'h-10', 'h-6', 'h-11', 'h-8', 'h-5', 'h-9', 'h-6', 'h-4'];

export function WaveformIndicator({ active = false }) {
  return (
    <div
      className="flex h-12 items-center justify-center gap-1.5"
      aria-hidden="true"
    >
      {BAR_HEIGHTS.map((heightClass, index) => (
        <span
          key={index}
          style={
            active
              ? { animationDelay: `${(index % 5) * 120}ms` }
              : undefined
          }
          className={`w-1.5 rounded-full transition-colors duration-200 ${heightClass} ${
            active
              ? 'animate-wave-bar bg-derash-emergency'
              : 'bg-derash-green/35'
          }`}
        />
      ))}
    </div>
  );
}
